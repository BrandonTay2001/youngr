import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import { z } from "zod";
import type { ContentHistory } from "./supabase";

// Lazy-initialized OpenAI client (pointing at OpenRouter)
let openrouterClient: OpenAI | null = null;

function getOpenRouter(): OpenAI | null {
    if (openrouterClient) return openrouterClient;

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
        return null;
    }

    openrouterClient = new OpenAI({
        baseURL: "https://openrouter.ai/api/v1",
        apiKey,
    });
    return openrouterClient;
}

/**
 * Generate a food photo for a meal using Seedream 4.5 via OpenRouter.
 * Returns a base64 data URL, or null on failure / dry-run.
 */
export async function generateMealImage(
    mealName: string,
    ingredients: string[]
): Promise<string | null> {
    const client = getOpenRouter();

    if (!client) {
        console.log("[DRY RUN] OpenRouter not configured, skipping meal image generation");
        return null;
    }

    try {
        const ingredientList = ingredients.slice(0, 5).join(", ");
        const prompt = `Professional overhead food photography of "${mealName}" made with ${ingredientList}. Beautifully plated on a ceramic dish, natural daylight, shallow depth of field, clean white marble background, editorial food magazine style. No text or watermarks.`;

        const response = await client.chat.completions.create({
            model: "bytedance-seed/seedream-4.5",
            messages: [{ role: "user", content: prompt }],
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            modalities: ["image"] as any,
        });

        const message = response.choices[0]?.message;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const images = (message as any)?.images;
        if (images && images.length > 0) {
            const imageUrl: string = images[0].image_url.url;
            console.log(`[Image] Generated meal image for "${mealName}" (${imageUrl.substring(0, 60)}...)`);
            return imageUrl;
        }

        console.warn(`[Image] No image returned for "${mealName}"`);
        return null;
    } catch (error) {
        console.error(`[Image] Error generating image for "${mealName}":`, error);
        return null;
    }
}

// Zod schemas for structured responses
const MealSchema = z.object({
    name: z.string(),
    ingredients: z.array(z.string()),
    preparation_steps: z.array(z.string()),
    benefit: z.string(),
});

const ExerciseSchema = z.object({
    name: z.string(),
    description: z.string(),
    duration: z.string(),
});

const ArticleSchema = z.object({
    title: z.string(),
    summary: z.string(),
    content: z.string(),
});

// Content generation types (inferred from Zod schemas)
export type GeneratedMeal = z.infer<typeof MealSchema>;
export type GeneratedExercise = z.infer<typeof ExerciseSchema>;
export type GeneratedArticle = z.infer<typeof ArticleSchema>;

export interface GeneratedDailyContent {
    breakfast: GeneratedMeal;
    lunch: GeneratedMeal;
    dinner: GeneratedMeal;
    exercises: GeneratedExercise[];
    skincare_tip: string;
    supplement_tip: string;
    article: GeneratedArticle;
}

/**
 * Generate a single meal idea using OpenRouter
 */
export async function generateMeal(
    type: "breakfast" | "lunch" | "dinner",
    recentHistory?: ContentHistory
): Promise<GeneratedMeal | null> {
    const client = getOpenRouter();

    if (!client) {
        console.log("[DRY RUN] OpenRouter not configured, returning mock meal");
        return getMockMeal(type);
    }

    try {
        const response = await client.responses.parse({
            model: "deepseek/deepseek-v3.2",
            input: [
                {
                    role: "system",
                    content: `You are a nutrition expert for middle-aged women focused on anti-aging and wellness.
Generate healthy, anti-aging meal ideas that are delicious and easy to prepare.
Include clear, concise preparation steps.`,
                },
                {
                    role: "user",
                    content: `Generate a ${type} idea for a middle-aged woman focused on anti-aging and wellness.
The meal should be:
- Rich in antioxidants, omega-3s, or collagen-boosting nutrients
- Easy to prepare (under 30 minutes)
- Delicious and satisfying

Include 3-5 brief preparation steps (each step should be one short sentence). Do not provide numbering and simply return the strings for the steps in order.
${recentHistory?.mealNames[type]?.length ? `\nIMPORTANT: Do NOT suggest any of these recent ${type} meals (pick something different):\n- ${recentHistory.mealNames[type].join("\n- ")}` : ""}`,
                },
            ],
            text: {
                format: zodTextFormat(MealSchema, "meal_response"),
            },
        });

        return response.output_parsed;
    } catch (error) {
        console.error(`Error generating ${type} meal:`, error);
        return getMockMeal(type);
    }
}

export type ExerciseCategory =
    | "morning_stretch"
    | "core_strength"
    | "evening_relaxation"
    | "face_yoga";

export interface ExerciseWithCategory extends GeneratedExercise {
    category: ExerciseCategory;
}

/**
 * Generate a single exercise using OpenRouter
 */
export async function generateExercise(
    category: ExerciseCategory,
    recentHistory?: ContentHistory
): Promise<GeneratedExercise | null> {
    const client = getOpenRouter();

    if (!client) {
        console.log("[DRY RUN] OpenRouter not configured, returning mock exercise");
        return getMockExercise(category);
    }

    const categoryInstructions: Record<ExerciseCategory, string> = {
        morning_stretch:
            "gentle morning stretches and yoga poses to improve flexibility, wake up the body, and improve posture",
        core_strength:
            "low-impact core strengthening exercises focusing on balance, stability, and functional strength",
        evening_relaxation:
            "relaxing evening wind-down exercises including gentle yoga and breathing exercises for stress relief",
        face_yoga:
            "facial exercises and massages to tone facial muscles, reduce fine lines, and improve circulation",
    };

    try {
        const response = await client.responses.parse({
            model: "deepseek/deepseek-v3.2",
            input: [
                {
                    role: "system",
                    content: `You are a fitness expert for middle-aged women. Create gentle, effective exercises that are low-impact and suitable for all fitness levels.`,
                },
                {
                    role: "user",
                    content: `Generate one ${category} exercise for a middle-aged woman's daily wellness routine.

Focus on: ${categoryInstructions[category]}
${recentHistory?.exerciseNames[category]?.length ? `\nIMPORTANT: Do NOT repeat any of these recent exercises (pick something different):\n- ${recentHistory.exerciseNames[category].join("\n- ")}` : ""}`,
                },
            ],
            text: {
                format: zodTextFormat(ExerciseSchema, "exercise_response"),
            },
        });

        return response.output_parsed;
    } catch (error) {
        console.error(`Error generating ${category} exercise:`, error);
        return getMockExercise(category);
    }
}

/**
 * Generate skincare tip using OpenRouter
 */
export async function generateSkincareTip(recentHistory?: ContentHistory): Promise<string | null> {
    const client = getOpenRouter();

    if (!client) {
        console.log("[DRY RUN] OpenRouter not configured, returning mock skincare tip");
        return getMockSkincareTip();
    }

    try {
        const completion = await client.chat.completions.create({
            model: "deepseek/deepseek-v3.2",
            messages: [
                {
                    role: "system",
                    content: `You are a skincare expert for middle-aged women. Provide practical, science-backed skincare tips.
Focus on anti-aging, prevention, and maintaining healthy, glowing skin.`,
                },
                {
                    role: "user",
                    content: `Generate one skincare tip for a middle-aged woman. Keep it:
- Practical and actionable
- One sentence only
- Science-backed
- Focused on anti-aging or prevention
${recentHistory?.skincareTips?.length ? `\nIMPORTANT: Do NOT repeat any of these recent skincare tips (cover a different topic):\n- ${recentHistory.skincareTips.join("\n- ")}` : ""}`,
                },
            ],
        });

        return completion.choices[0].message.content || getMockSkincareTip();
    } catch (error) {
        console.error("Error generating skincare tip:", error);
        return getMockSkincareTip();
    }
}

/**
 * Generate supplement tip using OpenRouter
 */
export async function generateSupplementTip(recentHistory?: ContentHistory): Promise<string | null> {
    const client = getOpenRouter();

    if (!client) {
        console.log("[DRY RUN] OpenRouter not configured, returning mock supplement tip");
        return getMockSupplementTip();
    }

    try {
        const completion = await client.chat.completions.create({
            model: "deepseek/deepseek-v3.2",
            messages: [
                {
                    role: "system",
                    content: `You are a wellness expert for middle-aged women. Provide practical advice on supplements and nutrition.
Focus on safety, efficacy, and anti-aging benefits. Always suggest consulting healthcare providers.`,
                },
                {
                    role: "user",
                    content: `Generate one supplement or nutrition tip for a middle-aged woman. Keep it:
- Practical and actionable
- One sentence only
- Science-backed
- Include timing advice (e.g., "take with breakfast")
${recentHistory?.supplementTips?.length ? `\nIMPORTANT: Do NOT repeat any of these recent supplement tips (cover a different topic):\n- ${recentHistory.supplementTips.join("\n- ")}` : ""}`,
                },
            ],
        });

        return completion.choices[0].message.content || getMockSupplementTip();
    } catch (error) {
        console.error("Error generating supplement tip:", error);
        return getMockSupplementTip();
    }
}

/**
 * Generate daily article using OpenRouter
 */
export async function generateArticle(recentHistory?: ContentHistory): Promise<GeneratedArticle | null> {
    const client = getOpenRouter();

    if (!client) {
        console.log("[DRY RUN] OpenRouter not configured, returning mock article");
        return getMockArticle();
    }

    try {
        const response = await client.responses.parse({
            model: "deepseek/deepseek-v3.2",
            input: [
                {
                    role: "system",
                    content: `You are a wellness writer for middle-aged women. Create engaging, informative full articles about anti-aging, health, and wellness.
Topics include: skincare, nutrition, exercise, sleep, stress management, hormones, and longevity science.`,
                },
                {
                    role: "user",
                    content: `Generate a full daily article for a middle-aged woman's wellness journey.

The summary should be approximately 100 words, informative and engaging, including one science-backed fact or statistic.
The content should be approximately 500-700 words, written in an engaging, warm tone with practical tips and actionable advice.

Choose from these topics or similar:
- Sleep and cellular repair
- Collagen-boosting foods
- Hormone balance
- Stress and aging
- Exercise for longevity
- Skincare ingredients that work
- Brain health and cognitive function
- Gut health
${recentHistory?.articleTitles?.length ? `\nIMPORTANT: Do NOT write about any of these recently covered topics (pick a completely different theme):\n- ${recentHistory.articleTitles.join("\n- ")}` : ""}`,
                },
            ],
            text: {
                format: zodTextFormat(ArticleSchema, "article_response"),
            },
        });

        return response.output_parsed;
    } catch (error) {
        console.error("Error generating article:", error);
        return getMockArticle();
    }
}

/**
 * Generate complete daily content using OpenRouter
 */
export async function generateDailyContent(recentHistory?: ContentHistory): Promise<GeneratedDailyContent | null> {
    const [breakfast, lunch, dinner, exercises, skincareTip, supplementTip, article] =
        await Promise.all([
            generateMeal("breakfast", recentHistory),
            generateMeal("lunch", recentHistory),
            generateMeal("dinner", recentHistory),
            Promise.all([
                generateExercise("morning_stretch", recentHistory),
                generateExercise("core_strength", recentHistory),
                generateExercise("evening_relaxation", recentHistory),
                generateExercise("face_yoga", recentHistory),
            ]),
            generateSkincareTip(recentHistory),
            generateSupplementTip(recentHistory),
            generateArticle(recentHistory),
        ]);

    if (!breakfast || !lunch || !dinner || !article) {
        console.error("Failed to generate essential daily content");
        return null;
    }

    return {
        breakfast,
        lunch,
        dinner,
        exercises: exercises.filter((e): e is GeneratedExercise => e !== null),
        skincare_tip: skincareTip || "Apply sunscreen daily, even on cloudy days—UV damage is the #1 cause of premature aging.",
        supplement_tip: supplementTip || "Take your omega-3 supplement with a meal containing healthy fats for better absorption.",
        article,
    };
}

// Mock data fallbacks
function getMockMeal(type: string): GeneratedMeal {
    const meals = {
        breakfast: {
            name: "Antioxidant Berry Smoothie Bowl",
            ingredients: ["Mixed berries", "Greek yogurt", "Chia seeds", "Almonds", "Honey"],
            preparation_steps: [
                "Blend mixed berries with Greek yogurt until smooth.",
                "Pour into a bowl and top with chia seeds and sliced almonds.",
                "Drizzle with honey and serve immediately.",
            ],
            benefit: "Packed with antioxidants to fight free radicals and promote cellular health",
        },
        lunch: {
            name: "Mediterranean Quinoa Salad",
            ingredients: ["Quinoa", "Cucumber", "Cherry tomatoes", "Feta cheese", "Olive oil", "Lemon"],
            preparation_steps: [
                "Cook quinoa according to package directions and let cool.",
                "Dice cucumber and halve cherry tomatoes.",
                "Toss quinoa with vegetables and crumbled feta.",
                "Dress with olive oil and fresh lemon juice.",
            ],
            benefit: "Heart-healthy fats and plant-based protein for sustained energy",
        },
        dinner: {
            name: "Baked Salmon with Roasted Vegetables",
            ingredients: ["Wild salmon", "Asparagus", "Sweet potato", "Garlic", "Herbs"],
            preparation_steps: [
                "Preheat oven to 400°F (200°C).",
                "Cube sweet potato and trim asparagus; toss with olive oil and minced garlic.",
                "Place salmon fillet on a lined baking sheet with the vegetables.",
                "Season with herbs and bake for 20 minutes until salmon flakes easily.",
            ],
            benefit: "Omega-3 fatty acids for brain health and glowing skin",
        },
    };
    return meals[type as keyof typeof meals] || meals.lunch;
}

function getMockExercise(category: ExerciseCategory): GeneratedExercise {
    const mockExercises: Record<ExerciseCategory, GeneratedExercise> = {
        morning_stretch: {
            name: "Morning Stretch Routine",
            description: "Gentle stretches to improve flexibility and wake up your body.",
            duration: "10 minutes",
        },
        core_strength: {
            name: "Balance and Core Work",
            description: "Simple exercises to strengthen your core and improve stability.",
            duration: "15 minutes",
        },
        evening_relaxation: {
            name: "Evening Wind-Down Yoga",
            description: "Relaxing poses to release tension and prepare for restful sleep.",
            duration: "10 minutes",
        },
        face_yoga: {
            name: "Face Yoga",
            description: "Facial exercises to tone muscles and reduce fine lines naturally.",
            duration: "5 minutes",
        },
    };
    return mockExercises[category];
}

function getMockSkincareTip(): string {
    return "Apply your vitamin C serum before sunscreen in the morning for maximum antioxidant protection.";
}

function getMockSupplementTip(): string {
    return "Take your collagen supplement with vitamin C to enhance absorption.";
}

function getMockArticle(): GeneratedArticle {
    return {
        title: "Sleep and Aging: Why Quality Rest Is Your Secret Weapon",
        summary: "Research shows that consistent, quality sleep is one of the most powerful anti-aging tools. During deep sleep, your body produces growth hormone, repairs cells, and consolidates memory. Learn how to optimize your sleep for maximum rejuvenation.",
        content: `Research shows that consistent, quality sleep is one of the most powerful anti-aging tools available to us. During deep sleep, your body produces growth hormone, repairs damaged cells, and consolidates memories—all essential for maintaining a youthful body and mind.

The Science of Sleep and Aging

During deep sleep phases, your brain flushes out toxins through the glymphatic system. This process is crucial for cognitive health and may help prevent age-related decline. Additionally, collagen production peaks during sleep, making rest essential for skin health.

How to Optimize Your Sleep

1. **Maintain Consistency**: Go to bed and wake up at the same time daily, even on weekends. This regulates your circadian rhythm.

2. **Create a Sleep Sanctuary**: Keep your bedroom cool (65-68°F), dark, and quiet. Consider blackout curtains or a white noise machine.

3. **Limit Blue Light**: Avoid screens for at least one hour before bed. Blue light suppresses melatonin production.

4. **Watch Your Intake**: Avoid caffeine after 2 PM and limit alcohol before bed—both disrupt sleep quality.

5. **Wind Down Mindfully**: Try gentle stretching, deep breathing, or reading instead of scrolling social media.

The Benefits Add Up

Consistent quality sleep improves skin elasticity, supports cognitive function, boosts mood, and even helps maintain a healthy weight. Make sleep a non-negotiable part of your anti-aging routine, and you'll see results within weeks.`,
    };
}

export { getOpenRouter };
