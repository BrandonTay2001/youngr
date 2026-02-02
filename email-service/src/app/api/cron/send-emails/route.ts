import { NextRequest, NextResponse } from "next/server";
import { getTodaysDailyPlan } from "@/lib/supabase";
import { sendDailyBroadcast } from "@/lib/resend";

// This endpoint sends daily emails to all active subscribers via broadcast
// Should be triggered at 12:30am GMT via Vercel Cron or external scheduler

export async function POST(request: NextRequest) {
    // Verify cron secret
    const authHeader = request.headers.get("authorization");
    const cronSecret = process.env.CRON_SECRET;

    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        // Get today's content
        const dailyPlan = await getTodaysDailyPlan();

        if (!dailyPlan) {
            return NextResponse.json(
                { error: "No daily plan found for today. Run generate-content first." },
                { status: 400 }
            );
        }

        const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://youngr.com";

        // Get segment ID - currently just 'General', but can be extended for multiple segments
        const segmentId = process.env.RESEND_SEGMENT_ID_GENERAL;

        if (!segmentId) {
            return NextResponse.json(
                { error: "RESEND_SEGMENT_ID_GENERAL is not configured" },
                { status: 500 }
            );
        }

        // Prepare broadcast data
        const broadcastData = {
            article: {
                title: dailyPlan.article?.title || "Today's Wellness Insight",
                summary: dailyPlan.article?.summary || "",
                readMoreUrl: dailyPlan.article?.read_more_url || `${baseUrl}/articles`,
            },
            lunch: {
                name: dailyPlan.lunch?.name || "Healthy Lunch",
                ingredients: dailyPlan.lunch?.ingredients || [],
                benefit: dailyPlan.lunch?.benefit || "",
            },
            exercise: {
                name: dailyPlan.exercises?.[0]?.name || "Daily Movement",
                description: dailyPlan.exercises?.[0]?.description || "",
                duration: dailyPlan.exercises?.[0]?.duration || "10 minutes",
            },
            skincareTip: dailyPlan.skincare_tip || "",
            supplementTip: dailyPlan.supplement_tip || "",
            brainTeaserUrl: `${baseUrl}/brain-games`,
            dashboardUrl: `${baseUrl}/dashboard`,
        };

        // Send broadcast to the segment
        const result = await sendDailyBroadcast(segmentId, broadcastData);

        if (!result.success) {
            return NextResponse.json(
                { error: result.error || "Failed to send broadcast" },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            message: `Daily broadcast sent for ${dailyPlan.date}`,
            broadcastId: result.broadcastId,
            segmentId,
        });
    } catch (error) {
        console.error("Error sending daily broadcast:", error);
        return NextResponse.json(
            { error: "Failed to send daily broadcast" },
            { status: 500 }
        );
    }
}

// For Vercel Cron - configure in vercel.json
export const dynamic = "force-dynamic";
