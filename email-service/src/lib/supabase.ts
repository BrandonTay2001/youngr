import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Lazy-initialized Supabase client
let supabaseClient: SupabaseClient | null = null;

function getSupabase(): SupabaseClient | null {
    if (supabaseClient) return supabaseClient;

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
        return null;
    }

    supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
    return supabaseClient;
}

// Types based on the database schema

export interface User {
    id: string;
    email: string;
    first_name: string | null;
    current_age: number | null;
    perceived_age: number | null;
    potential_perceived_age: number | null;
    subscription_status: "trial" | "active" | "cancelled" | "expired";
    segment: string;
    created_at: string;
}

export interface Meal {
    id: string;
    name: string;
    ingredients: string[];
    preparation_steps: string[] | null;
    image_url: string | null;
    benefit: string | null;
    meal_type: "breakfast" | "lunch" | "dinner";
    segment: string;
    created_at: string;
}

export type ExerciseCategory = "morning_stretch" | "core_strength" | "evening_relaxation" | "face_yoga";

export interface Exercise {
    id: string;
    name: string;
    description: string | null;
    duration: string | null;
    category: ExerciseCategory;
    image_url: string | null;
    steps: string[] | null;
    segment: string;
    created_at: string;
}

export interface Article {
    id: string;
    title: string;
    summary: string | null;
    content: string | null;
    segment: string;
    published_at: string;
}

export interface BrainTeaser {
    id: string;
    name: string;
    description: string | null;
    url: string | null;
    created_at: string;
}

export interface DailyPlan {
    id: string;
    date: string;
    segment: string;
    breakfast_id: string | null;
    lunch_id: string | null;
    dinner_id: string | null;
    article_id: string | null;
    skincare_tip: string | null;
    supplement_tip: string | null;
    created_at: string;
}

/** DailyPlan with resolved meal, exercise, and article objects (for email rendering) */
export interface DailyPlanWithContent extends DailyPlan {
    breakfast: Meal | null;
    lunch: Meal | null;
    dinner: Meal | null;
    exercises: Exercise[];
    article: Article | null;
}

/**
 * Get all active subscribers who should receive daily emails
 */
export async function getActiveSubscribers(): Promise<User[]> {
    const client = getSupabase();

    if (!client) {
        console.log("[DRY RUN] Supabase not configured, returning mock data");
        return getMockSubscribers();
    }

    const { data, error } = await client
        .from("users")
        .select("*")
        .in("subscription_status", ["trial", "active"]);

    if (error) {
        console.error("Error fetching subscribers:", error);
        return [];
    }

    return data || [];
}

/**
 * Get today's daily plan content with resolved references, optionally filtered by segment
 */
export async function getTodaysDailyPlan(
    segment: string = "General"
): Promise<DailyPlanWithContent | null> {
    const client = getSupabase();

    if (!client) {
        console.log("[DRY RUN] Supabase not configured, returning mock data");
        return getMockDailyPlan();
    }

    const today = new Date().toISOString().split("T")[0];

    const { data, error } = await client
        .from("daily_plans")
        .select("*")
        .eq("date", today)
        .eq("segment", segment)
        .single();

    if (error) {
        console.error("Error fetching daily plan:", error);
        return null;
    }

    // Resolve all references in parallel
    const [breakfast, lunch, dinner, article, exercises] = await Promise.all([
        data.breakfast_id ? getMealById(data.breakfast_id) : null,
        data.lunch_id ? getMealById(data.lunch_id) : null,
        data.dinner_id ? getMealById(data.dinner_id) : null,
        data.article_id ? getArticleById(data.article_id) : null,
        getExercisesForDailyPlan(data.id),
    ]);

    return { ...data, breakfast, lunch, dinner, article, exercises };
}

/**
 * Get a meal by its ID
 */
export async function getMealById(id: string): Promise<Meal | null> {
    const client = getSupabase();
    if (!client) return null;

    const { data, error } = await client
        .from("meals")
        .select("*")
        .eq("id", id)
        .single();

    if (error) {
        console.error("Error fetching meal:", error);
        return null;
    }

    return data;
}

/**
 * Save a meal and return the created record
 */
export async function saveMeal(
    meal: Omit<Meal, "id" | "created_at">
): Promise<Meal | null> {
    const client = getSupabase();

    if (!client) {
        console.log("[DRY RUN] Would save meal:", meal.name);
        return { ...meal, id: `mock-meal-${meal.meal_type}`, created_at: new Date().toISOString() };
    }

    const { data, error } = await client
        .from("meals")
        .insert(meal)
        .select()
        .single();

    if (error) {
        console.error("Error saving meal:", error);
        return null;
    }

    return data;
}

/**
 * Upload a base64-encoded meal image to Supabase Storage and return its public URL.
 * Expects a data URL like "data:image/png;base64,...".
 */
export async function uploadMealImage(
    base64DataUrl: string,
    fileName: string
): Promise<string | null> {
    const client = getSupabase();

    if (!client) {
        console.log("[DRY RUN] Would upload meal image:", fileName);
        return null;
    }

    try {
        // Parse the data URL
        const matches = base64DataUrl.match(/^data:(.+);base64,(.+)$/);
        if (!matches) {
            console.error("Invalid base64 data URL format");
            return null;
        }

        const contentType = matches[1];
        const base64Data = matches[2];
        const buffer = Buffer.from(base64Data, "base64");

        const filePath = `${fileName}`;

        const { error: uploadError } = await client.storage
            .from("meal-images")
            .upload(filePath, buffer, {
                contentType,
                upsert: true,
            });

        if (uploadError) {
            console.error("Error uploading meal image:", uploadError);
            return null;
        }

        const { data: urlData } = client.storage
            .from("meal-images")
            .getPublicUrl(filePath);

        console.log(`[Storage] Uploaded meal image: ${urlData.publicUrl}`);
        return urlData.publicUrl;
    } catch (error) {
        console.error("Error uploading meal image:", error);
        return null;
    }
}

/**
 * Save an exercise and return the created record
 */
export async function saveExercise(
    exercise: Omit<Exercise, "id" | "created_at">
): Promise<Exercise | null> {
    const client = getSupabase();

    if (!client) {
        console.log("[DRY RUN] Would save exercise:", exercise.name);
        return { ...exercise, id: `mock-exercise-${exercise.category}`, created_at: new Date().toISOString() };
    }

    const { data, error } = await client
        .from("exercises")
        .insert(exercise)
        .select()
        .single();

    if (error) {
        console.error("Error saving exercise:", error);
        return null;
    }

    return data;
}

/**
 * Save an article and return the created record
 */
export async function saveArticle(
    article: Omit<Article, "id" | "published_at">
): Promise<Article | null> {
    const client = getSupabase();

    if (!client) {
        console.log("[DRY RUN] Would save article:", article.title);
        return { ...article, id: "mock-article-id", published_at: new Date().toISOString() };
    }

    const { data, error } = await client
        .from("articles")
        .insert(article)
        .select()
        .single();

    if (error) {
        console.error("Error saving article:", error);
        return null;
    }

    return data;
}

/**
 * Get an article by its ID
 */
export async function getArticleById(id: string): Promise<Article | null> {
    const client = getSupabase();
    if (!client) return null;

    const { data, error } = await client
        .from("articles")
        .select("*")
        .eq("id", id)
        .single();

    if (error) {
        console.error("Error fetching article:", error);
        return null;
    }

    return data;
}

/**
 * Get a random brain teaser from the table
 */
export async function getRandomBrainTeaser(): Promise<BrainTeaser | null> {
    const client = getSupabase();

    if (!client) {
        console.log("[DRY RUN] Supabase not configured, returning mock brain teaser");
        return {
            id: "mock-brain-teaser",
            name: "Word Scramble",
            description: "Unscramble these wellness-related words to keep your mind sharp!",
            url: "https://youngr.com/brain-games",
            created_at: new Date().toISOString(),
        };
    }

    // Get total count, then pick a random offset
    const { count, error: countError } = await client
        .from("brain_teasers")
        .select("*", { count: "exact", head: true });

    if (countError || !count || count === 0) {
        console.error("Error fetching brain teaser count:", countError);
        return null;
    }

    const randomOffset = Math.floor(Math.random() * count);

    const { data, error } = await client
        .from("brain_teasers")
        .select("*")
        .range(randomOffset, randomOffset)
        .single();

    if (error) {
        console.error("Error fetching random brain teaser:", error);
        return null;
    }

    return data;
}

/**
 * Get a random exercise from the exercises table for a given category
 */
export async function getRandomExerciseByCategory(
    category: ExerciseCategory,
    segment: string = "General"
): Promise<Exercise | null> {
    const client = getSupabase();

    if (!client) {
        console.log(`[DRY RUN] Supabase not configured, returning mock exercise for ${category}`);
        return {
            id: `mock-exercise-${category}`,
            name: "Gentle Morning Flow",
            description: "A 10-minute yoga sequence focusing on spine flexibility and posture.",
            duration: "10 minutes",
            category,
            image_url: null,
            steps: ["Stand tall with feet hip-width apart.", "Raise arms overhead.", "Fold forward slowly.", "Hold for 5 breaths.", "Rise back up."],
            segment,
            created_at: new Date().toISOString(),
        };
    }

    // Get total count for this category, then pick a random offset
    const { count, error: countError } = await client
        .from("exercises")
        .select("*", { count: "exact", head: true })
        .eq("category", category)
        .eq("segment", segment);

    if (countError || !count || count === 0) {
        console.error(`Error fetching exercise count for ${category}:`, countError);
        return null;
    }

    const randomOffset = Math.floor(Math.random() * count);

    const { data, error } = await client
        .from("exercises")
        .select("*")
        .eq("category", category)
        .eq("segment", segment)
        .range(randomOffset, randomOffset)
        .single();

    if (error) {
        console.error(`Error fetching random exercise for ${category}:`, error);
        return null;
    }

    return data;
}

/**
 * Get exercises linked to a daily plan (via join table), ordered by sort_order
 */
export async function getExercisesForDailyPlan(dailyPlanId: string): Promise<Exercise[]> {
    const client = getSupabase();
    if (!client) return [];

    const { data, error } = await client
        .from("daily_plan_exercises")
        .select("exercise_id, sort_order")
        .eq("daily_plan_id", dailyPlanId)
        .order("sort_order");

    if (error) {
        console.error("Error fetching daily plan exercises:", error);
        return [];
    }

    if (!data || data.length === 0) return [];

    // Fetch the actual exercise records
    const exerciseIds = data.map((row) => row.exercise_id);
    const { data: exercises, error: exError } = await client
        .from("exercises")
        .select("*")
        .in("id", exerciseIds);

    if (exError) {
        console.error("Error fetching exercises:", exError);
        return [];
    }

    // Return in sort_order
    const exerciseMap = new Map((exercises || []).map((e) => [e.id, e]));
    return data
        .map((row) => exerciseMap.get(row.exercise_id))
        .filter((e): e is Exercise => e !== undefined);
}

/**
 * Link exercises to a daily plan via the join table
 */
export async function linkExercisesToDailyPlan(
    dailyPlanId: string,
    exerciseIds: string[]
): Promise<boolean> {
    const client = getSupabase();

    if (!client) {
        console.log("[DRY RUN] Would link exercises to daily plan:", dailyPlanId);
        return true;
    }

    const rows = exerciseIds.map((exerciseId, index) => ({
        daily_plan_id: dailyPlanId,
        exercise_id: exerciseId,
        sort_order: index,
    }));

    const { error } = await client
        .from("daily_plan_exercises")
        .insert(rows);

    if (error) {
        console.error("Error linking exercises to daily plan:", error);
        return false;
    }

    return true;
}

/**
 * Save a new daily plan (with meal and article IDs already resolved)
 */
export async function saveDailyPlan(
    plan: Omit<DailyPlan, "id" | "created_at">
): Promise<DailyPlan | null> {
    const client = getSupabase();

    if (!client) {
        console.log("[DRY RUN] Would save daily plan for date:", plan.date);
        return { ...plan, id: "mock-id", created_at: new Date().toISOString() };
    }

    const { data, error } = await client
        .from("daily_plans")
        .upsert(plan, { onConflict: "date,segment" })
        .select()
        .single();

    if (error) {
        console.error("Error saving daily plan:", error);
        return null;
    }

    return data;
}

/**
 * Get user by email
 */
export async function getUserByEmail(email: string): Promise<User | null> {
    const client = getSupabase();

    if (!client) {
        console.log("[DRY RUN] Supabase not configured");
        return null;
    }

    const { data, error } = await client
        .from("users")
        .select("*")
        .eq("email", email)
        .single();

    if (error) {
        console.error("Error fetching user:", error);
        return null;
    }

    return data;
}

/** Recent content history used to prevent repetitive AI-generated content */
export interface ContentHistory {
    articleTitles: string[];
    skincareTips: string[];
    supplementTips: string[];
    mealNames: { breakfast: string[]; lunch: string[]; dinner: string[] };
    exerciseNames: {
        morning_stretch: string[];
        core_strength: string[];
        evening_relaxation: string[];
        face_yoga: string[];
    };
}

/**
 * Fetch recent content history from Supabase to avoid repeating themes.
 * Queries the last `days` days of daily plans, articles, meals, and exercises.
 */
export async function getRecentContentHistory(
    days: number = 7,
    segment: string = "General"
): Promise<ContentHistory> {
    const empty: ContentHistory = {
        articleTitles: [],
        skincareTips: [],
        supplementTips: [],
        mealNames: { breakfast: [], lunch: [], dinner: [] },
        exerciseNames: {
            morning_stretch: [],
            core_strength: [],
            evening_relaxation: [],
            face_yoga: [],
        },
    };

    const client = getSupabase();
    if (!client) {
        console.log("[DRY RUN] Supabase not configured, returning empty content history");
        return empty;
    }

    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const cutoffDate = cutoff.toISOString().split("T")[0];

    try {
        // Fetch recent daily plans (for skincare/supplement tips and article IDs)
        const [plansResult, articlesResult, mealsResult, exercisesResult] = await Promise.all([
            client
                .from("daily_plans")
                .select("skincare_tip, supplement_tip")
                .eq("segment", segment)
                .gte("date", cutoffDate)
                .order("date", { ascending: false }),
            client
                .from("articles")
                .select("title")
                .eq("segment", segment)
                .gte("published_at", cutoff.toISOString())
                .order("published_at", { ascending: false }),
            client
                .from("meals")
                .select("name, meal_type")
                .eq("segment", segment)
                .gte("created_at", cutoff.toISOString())
                .order("created_at", { ascending: false }),
            client
                .from("exercises")
                .select("name, category")
                .eq("segment", segment)
                .gte("created_at", cutoff.toISOString())
                .order("created_at", { ascending: false }),
        ]);

        const history: ContentHistory = { ...empty };

        if (plansResult.data) {
            history.skincareTips = plansResult.data
                .map((p) => p.skincare_tip)
                .filter((t): t is string => !!t);
            history.supplementTips = plansResult.data
                .map((p) => p.supplement_tip)
                .filter((t): t is string => !!t);
        }

        if (articlesResult.data) {
            history.articleTitles = articlesResult.data.map((a) => a.title);
        }

        if (mealsResult.data) {
            for (const m of mealsResult.data) {
                const type = m.meal_type as "breakfast" | "lunch" | "dinner";
                if (history.mealNames[type]) {
                    history.mealNames[type].push(m.name);
                }
            }
        }

        if (exercisesResult.data) {
            for (const e of exercisesResult.data) {
                const cat = e.category as keyof ContentHistory["exerciseNames"];
                if (history.exerciseNames[cat]) {
                    history.exerciseNames[cat].push(e.name);
                }
            }
        }

        console.log(
            `[Content History] Fetched ${history.articleTitles.length} articles, ` +
            `${history.skincareTips.length} skincare tips, ` +
            `${history.supplementTips.length} supplement tips from last ${days} days`
        );

        return history;
    } catch (error) {
        console.error("Error fetching content history:", error);
        return empty;
    }
}

// Mock data for development/testing
function getMockSubscribers(): User[] {
    return [
        {
            id: "mock-user-1",
            email: "test@example.com",
            first_name: "Jane",
            current_age: 52,
            perceived_age: 45,
            potential_perceived_age: 42,
            subscription_status: "active",
            segment: "General",
            created_at: new Date().toISOString(),
        },
    ];
}

function getMockDailyPlan(): DailyPlanWithContent {
    const today = new Date().toISOString().split("T")[0];
    return {
        id: "mock-plan-1",
        date: today,
        segment: "General",
        breakfast_id: "mock-meal-breakfast",
        lunch_id: "mock-meal-lunch",
        dinner_id: "mock-meal-dinner",
        article_id: "mock-article-id",
        breakfast: {
            id: "mock-meal-breakfast",
            name: "Antioxidant Berry Smoothie Bowl",
            ingredients: ["Mixed berries", "Greek yogurt", "Chia seeds", "Almonds", "Honey"],
            preparation_steps: [
                "Blend mixed berries with Greek yogurt until smooth.",
                "Pour into a bowl and top with chia seeds and sliced almonds.",
                "Drizzle with honey and serve immediately.",
            ],
            image_url: null,
            benefit: "Packed with antioxidants to fight free radicals",
            meal_type: "breakfast",
            segment: "General",
            created_at: new Date().toISOString(),
        },
        lunch: {
            id: "mock-meal-lunch",
            name: "Mediterranean Salmon Bowl",
            ingredients: ["Wild salmon", "Quinoa", "Avocado", "Cherry tomatoes", "Olive oil", "Lemon"],
            preparation_steps: [
                "Cook quinoa according to package directions and let cool.",
                "Dice avocado and halve cherry tomatoes.",
                "Sear salmon fillet for 3-4 minutes per side.",
                "Assemble bowl with quinoa, salmon, and vegetables; drizzle with olive oil.",
            ],
            image_url: null,
            benefit: "Rich in omega-3s for glowing skin and brain health",
            meal_type: "lunch",
            segment: "General",
            created_at: new Date().toISOString(),
        },
        dinner: {
            id: "mock-meal-dinner",
            name: "Grilled Chicken with Roasted Vegetables",
            ingredients: ["Chicken breast", "Sweet potato", "Broccoli", "Bell peppers", "Garlic"],
            preparation_steps: [
                "Preheat oven to 400°F (200°C).",
                "Cube sweet potato and chop broccoli and bell peppers.",
                "Toss vegetables with olive oil and minced garlic; spread on a baking sheet.",
                "Season chicken breast and grill for 6-7 minutes per side.",
                "Roast vegetables for 20 minutes and serve alongside chicken.",
            ],
            image_url: null,
            benefit: "Lean protein and vitamin-rich vegetables for cell repair",
            meal_type: "dinner",
            segment: "General",
            created_at: new Date().toISOString(),
        },
        exercises: [
            {
                id: "mock-exercise-1",
                name: "Gentle Morning Flow",
                description: "A 10-minute yoga sequence focusing on spine flexibility and posture.",
                duration: "10 minutes",
                category: "morning_stretch",
                image_url: null,
                steps: ["Stand tall.", "Raise arms.", "Fold forward.", "Hold.", "Rise up."],
                segment: "General",
                created_at: new Date().toISOString(),
            },
            {
                id: "mock-exercise-2",
                name: "Face Yoga",
                description: "Simple facial exercises to tone muscles and reduce fine lines.",
                duration: "5 minutes",
                category: "face_yoga",
                image_url: null,
                steps: ["Sit comfortably.", "Open mouth wide.", "Stick out tongue.", "Hold 5 seconds.", "Relax."],
                segment: "General",
                created_at: new Date().toISOString(),
            },
        ],
        skincare_tip: "Apply your vitamin C serum before sunscreen in the morning for maximum antioxidant protection.",
        supplement_tip: "Take your collagen supplement with vitamin C to enhance absorption.",
        article: {
            id: "mock-article-id",
            title: "The Science of Collagen: Why It Matters After 40",
            summary: "Collagen production naturally decreases as we age, but the right nutrition can help boost synthesis by up to 25%.",
            content: "Collagen production naturally decreases as we age...",
            segment: "General",
            published_at: new Date().toISOString(),
        },
        created_at: new Date().toISOString(),
    };
}
