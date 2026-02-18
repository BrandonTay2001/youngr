import { NextRequest, NextResponse } from "next/server";
import { saveDailyPlan, saveMeal, saveExercise, saveArticle, linkExercisesToDailyPlan, getRecentContentHistory } from "@/lib/supabase";
import { generateDailyContent, ExerciseCategory } from "@/lib/openrouter";

// This endpoint generates daily content and stores it in Supabase
// Should be triggered at 12:00am GMT via Vercel Cron or external scheduler

const EXERCISE_CATEGORIES: ExerciseCategory[] = [
    "morning_stretch",
    "core_strength",
    "evening_relaxation",
    "face_yoga",
];

export async function POST(request: NextRequest) {
    try {
        const today = new Date().toISOString().split("T")[0];
        const segment = "General"; // TODO: loop over segments when multi-segment is ready

        // Fetch recent content history to avoid repetition
        const recentHistory = await getRecentContentHistory(7, segment);

        // Generate daily content using OpenRouter (with deduplication)
        const content = await generateDailyContent(recentHistory);

        if (!content) {
            return NextResponse.json(
                { error: "Failed to generate daily content" },
                { status: 500 }
            );
        }

        // Save meals, exercises, and article in parallel
        const [breakfast, lunch, dinner, savedExercises, article] = await Promise.all([
            saveMeal({
                name: content.breakfast.name,
                ingredients: content.breakfast.ingredients,
                benefit: content.breakfast.benefit,
                meal_type: "breakfast",
                segment,
            }),
            saveMeal({
                name: content.lunch.name,
                ingredients: content.lunch.ingredients,
                benefit: content.lunch.benefit,
                meal_type: "lunch",
                segment,
            }),
            saveMeal({
                name: content.dinner.name,
                ingredients: content.dinner.ingredients,
                benefit: content.dinner.benefit,
                meal_type: "dinner",
                segment,
            }),
            // Save each exercise with its category
            Promise.all(
                content.exercises.map((exercise, index) =>
                    saveExercise({
                        name: exercise.name,
                        description: exercise.description,
                        duration: exercise.duration,
                        category: EXERCISE_CATEGORIES[index] || "morning_stretch",
                        segment,
                    })
                )
            ),
            saveArticle({
                title: content.article.title,
                summary: content.article.summary,
                content: content.article.content,
                segment,
            }),
        ]);

        if (!breakfast || !lunch || !dinner || !article) {
            return NextResponse.json(
                { error: "Failed to save meals or article" },
                { status: 500 }
            );
        }

        // Save the daily plan referencing meal and article IDs
        const dailyPlan = {
            date: today,
            segment,
            breakfast_id: breakfast.id,
            lunch_id: lunch.id,
            dinner_id: dinner.id,
            article_id: article.id,
            skincare_tip: content.skincare_tip,
            supplement_tip: content.supplement_tip,
        };

        const saved = await saveDailyPlan(dailyPlan);

        if (!saved) {
            return NextResponse.json(
                { error: "Failed to save daily plan" },
                { status: 500 }
            );
        }

        // Link exercises to the daily plan via join table
        const exerciseIds = savedExercises
            .filter((e): e is NonNullable<typeof e> => e !== null)
            .map((e) => e.id);

        if (exerciseIds.length > 0) {
            await linkExercisesToDailyPlan(saved.id, exerciseIds);
        }

        return NextResponse.json({
            success: true,
            message: `Daily content generated for ${today} (segment: ${segment})`,
            plan: saved,
            exerciseCount: exerciseIds.length,
        });
    } catch (error) {
        console.error("Error generating daily content:", error);
        return NextResponse.json(
            { error: "Failed to generate daily content" },
            { status: 500 }
        );
    }
}

// For Vercel Cron - configure in vercel.json
export const dynamic = "force-dynamic";
