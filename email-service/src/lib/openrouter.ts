import OpenAI from "openai";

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

// Content generation types
export interface GeneratedMeal {
    name: string;
    ingredients: string[];
    benefit: string;
}

export interface GeneratedExercise {
    name: string;
    description: string;
    duration: string;
}

export interface GeneratedArticle {
    title: string;
    summary: string;
    content: string;
}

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
    type: "breakfast" | "lunch" | "dinner"
): Promise<GeneratedMeal | null> {
    const client = getOpenRouter();

    if (!client) {
        console.log("[DRY RUN] OpenRouter not configured, returning mock meal");
        return getMockMeal(type);
    }

    try {
        const completion = await client.chat.completions.create({
            model: "deepseek/deepseek-v3.2",
            messages: [
                {
                    role: "system",
                    content: `You are a nutrition expert for middle-aged women focused on anti-aging and wellness.
Generate healthy, anti-aging meal ideas that are delicious and easy to prepare.`,
                },
                {
                    role: "user",
                    content: `Generate a ${type} idea for a middle-aged woman focused on anti-aging and wellness.
The meal should be:
- Rich in antioxidants, omega-3s, or collagen-boosting nutrients
- Easy to prepare (under 30 minutes)
- Delicious and satisfying`,
                },
            ],
            response_format: {
                type: "json_schema",
                json_schema: {
                    name: "meal_response",
                    strict: true,
                    schema: {
                        type: "object",
                        properties: {
                            name: { type: "string" },
                            ingredients: {
                                type: "array",
                                items: { type: "string" },
                            },
                            benefit: { type: "string" },
                        },
                        required: ["name", "ingredients", "benefit"],
                        additionalProperties: false,
                    },
                },
            },
        });

        const text = completion.choices[0].message.content || "";
        const parsed = JSON.parse(text);
        return parsed;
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
    category: ExerciseCategory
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
        const completion = await client.chat.completions.create({
            model: "deepseek/deepseek-v3.2",
            messages: [
                {
                    role: "system",
                    content: `You are a fitness expert for middle-aged women. Create gentle, effective exercises that are low-impact and suitable for all fitness levels.`,
                },
                {
                    role: "user",
                    content: `Generate one ${category} exercise for a middle-aged woman's daily wellness routine.

Focus on: ${categoryInstructions[category]}`,
                },
            ],
            response_format: {
                type: "json_schema",
                json_schema: {
                    name: "exercise_response",
                    strict: true,
                    schema: {
                        type: "object",
                        properties: {
                            name: { type: "string" },
                            description: { type: "string" },
                            duration: { type: "string" },
                        },
                        required: ["name", "description", "duration"],
                        additionalProperties: false,
                    },
                },
            },
        });

        const text = completion.choices[0].message.content || "";
        const parsed = JSON.parse(text);
        return parsed;
    } catch (error) {
        console.error(`Error generating ${category} exercise:`, error);
        return getMockExercise(category);
    }
}

/**
 * Generate skincare tip using OpenRouter
 */
export async function generateSkincareTip(): Promise<string | null> {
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
- Focused on anti-aging or prevention`,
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
export async function generateSupplementTip(): Promise<string | null> {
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
- Include timing advice (e.g., "take with breakfast")`,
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
export async function generateArticle(): Promise<GeneratedArticle | null> {
    const client = getOpenRouter();

    if (!client) {
        console.log("[DRY RUN] OpenRouter not configured, returning mock article");
        return getMockArticle();
    }

    try {
        const completion = await client.chat.completions.create({
            model: "deepseek/deepseek-v3.2",
            messages: [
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
- Gut health and skin`,
                },
            ],
            response_format: {
                type: "json_schema",
                json_schema: {
                    name: "article_response",
                    strict: true,
                    schema: {
                        type: "object",
                        properties: {
                            title: { type: "string" },
                            summary: { type: "string" },
                            content: { type: "string" },
                        },
                        required: ["title", "summary", "content"],
                        additionalProperties: false,
                    },
                },
            },
        });

        const text = completion.choices[0].message.content || "";
        const parsed = JSON.parse(text);
        return parsed;
    } catch (error) {
        console.error("Error generating article:", error);
        return getMockArticle();
    }
}

/**
 * Generate complete daily content using OpenRouter
 */
export async function generateDailyContent(): Promise<GeneratedDailyContent | null> {
    const [breakfast, lunch, dinner, exercises, skincareTip, supplementTip, article] =
        await Promise.all([
            generateMeal("breakfast"),
            generateMeal("lunch"),
            generateMeal("dinner"),
            Promise.all([
                generateExercise("morning_stretch"),
                generateExercise("core_strength"),
                generateExercise("evening_relaxation"),
                generateExercise("face_yoga"),
            ]),
            generateSkincareTip(),
            generateSupplementTip(),
            generateArticle(),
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
            benefit: "Packed with antioxidants to fight free radicals and promote cellular health",
        },
        lunch: {
            name: "Mediterranean Quinoa Salad",
            ingredients: ["Quinoa", "Cucumber", "Cherry tomatoes", "Feta cheese", "Olive oil", "Lemon"],
            benefit: "Heart-healthy fats and plant-based protein for sustained energy",
        },
        dinner: {
            name: "Baked Salmon with Roasted Vegetables",
            ingredients: ["Wild salmon", "Asparagus", "Sweet potato", "Garlic", "Herbs"],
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
