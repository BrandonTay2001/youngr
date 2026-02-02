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

// Types based on the database schema from CLAUDE.md
export interface User {
    id: string;
    email: string;
    current_age: number | null;
    perceived_age: number | null;
    potential_perceived_age: number | null;
    subscription_status: "trial" | "active" | "cancelled" | "expired";
    created_at: string;
}

export interface DailyPlan {
    id: string;
    date: string;
    breakfast: {
        name: string;
        ingredients: string[];
        benefit: string;
    } | null;
    lunch: {
        name: string;
        ingredients: string[];
        benefit: string;
    } | null;
    dinner: {
        name: string;
        ingredients: string[];
        benefit: string;
    } | null;
    exercises: Array<{
        name: string;
        description: string;
        duration: string;
    }> | null;
    skincare_tip: string | null;
    supplement_tip: string | null;
    article: {
        title: string;
        summary: string;
        read_more_url: string;
    } | null;
    created_at: string;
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
 * Get today's daily plan content
 */
export async function getTodaysDailyPlan(): Promise<DailyPlan | null> {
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
        .single();

    if (error) {
        console.error("Error fetching daily plan:", error);
        return null;
    }

    return data;
}

/**
 * Save a new daily plan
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
        .upsert(plan, { onConflict: "date" })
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

// Mock data for development/testing
function getMockSubscribers(): User[] {
    return [
        {
            id: "mock-user-1",
            email: "test@example.com",
            current_age: 52,
            perceived_age: 45,
            potential_perceived_age: 42,
            subscription_status: "active",
            created_at: new Date().toISOString(),
        },
    ];
}

function getMockDailyPlan(): DailyPlan {
    const today = new Date().toISOString().split("T")[0];
    return {
        id: "mock-plan-1",
        date: today,
        breakfast: {
            name: "Antioxidant Berry Smoothie Bowl",
            ingredients: ["Mixed berries", "Greek yogurt", "Chia seeds", "Almonds", "Honey"],
            benefit: "Packed with antioxidants to fight free radicals",
        },
        lunch: {
            name: "Mediterranean Salmon Bowl",
            ingredients: ["Wild salmon", "Quinoa", "Avocado", "Cherry tomatoes", "Olive oil", "Lemon"],
            benefit: "Rich in omega-3s for glowing skin and brain health",
        },
        dinner: {
            name: "Grilled Chicken with Roasted Vegetables",
            ingredients: ["Chicken breast", "Sweet potato", "Broccoli", "Bell peppers", "Garlic"],
            benefit: "Lean protein and vitamin-rich vegetables for cell repair",
        },
        exercises: [
            {
                name: "Gentle Morning Flow",
                description: "A 10-minute yoga sequence focusing on spine flexibility and posture.",
                duration: "10 minutes",
            },
            {
                name: "Face Yoga",
                description: "Simple facial exercises to tone muscles and reduce fine lines.",
                duration: "5 minutes",
            },
        ],
        skincare_tip: "Apply your vitamin C serum before sunscreen in the morning for maximum antioxidant protection.",
        supplement_tip: "Take your collagen supplement with vitamin C to enhance absorption.",
        article: {
            title: "The Science of Collagen: Why It Matters After 40",
            summary: "Collagen production naturally decreases as we age, but the right nutrition can help boost synthesis by up to 25%.",
            read_more_url: "https://youngr.com/articles/collagen-science",
        },
        created_at: new Date().toISOString(),
    };
}
