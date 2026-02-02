import { NextRequest, NextResponse } from "next/server";
import { saveDailyPlan } from "@/lib/supabase";

// This endpoint generates daily content and stores it in Supabase
// Should be triggered at 12:00am GMT via Vercel Cron or external scheduler

export async function POST(request: NextRequest) {
    // Verify cron secret
    const authHeader = request.headers.get("authorization");
    const cronSecret = process.env.CRON_SECRET;

    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const today = new Date().toISOString().split("T")[0];

        // In production, this would call an AI service or content API
        // For now, we use curated sample content
        const dailyPlan = {
            date: today,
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
            exercises: [
                {
                    name: "Morning Stretch Routine",
                    description: "Gentle stretches to improve flexibility and wake up your body.",
                    duration: "10 minutes",
                },
                {
                    name: "Balance and Core Work",
                    description: "Simple exercises to strengthen your core and improve stability.",
                    duration: "15 minutes",
                },
                {
                    name: "Evening Wind-Down Yoga",
                    description: "Relaxing poses to release tension and prepare for restful sleep.",
                    duration: "10 minutes",
                },
                {
                    name: "Face Yoga",
                    description: "Facial exercises to tone muscles and reduce fine lines naturally.",
                    duration: "5 minutes",
                },
            ],
            skincare_tip: "Double cleanse at night: start with an oil-based cleanser to remove makeup, then follow with a gentle water-based cleanser for thoroughly clean skin.",
            supplement_tip: "Take vitamin D with a meal containing healthy fats for better absorption—your morning avocado toast is perfect!",
            article: {
                title: "Sleep and Aging: Why Quality Rest Is Your Secret Weapon",
                summary: "Research shows that consistent, quality sleep is one of the most powerful anti-aging tools. During deep sleep, your body produces growth hormone, repairs cells, and consolidates memory. Learn how to optimize your sleep for maximum rejuvenation.",
                read_more_url: "https://youngr.com/articles/sleep-and-aging",
            },
        };

        const saved = await saveDailyPlan(dailyPlan);

        return NextResponse.json({
            success: true,
            message: `Daily content generated for ${today}`,
            plan: saved,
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
