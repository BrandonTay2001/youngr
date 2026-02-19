import { NextRequest, NextResponse } from "next/server";
import { getTodaysDailyPlan, getRandomBrainTeaser } from "@/lib/supabase";
import { sendDailyBroadcast } from "@/lib/resend";

// This endpoint sends daily emails to all active subscribers via broadcast
// Should be triggered at 12:30am GMT via Vercel Cron or external scheduler

export async function POST(request: NextRequest) {
    try {
        const segment = "General"; // TODO: loop over segments when multi-segment is ready

        // Get today's content (with resolved meals, exercises, and article)
        const dailyPlan = await getTodaysDailyPlan(segment);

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

        // Get a random brain teaser for today's email
        const brainTeaser = await getRandomBrainTeaser();

        // Prepare broadcast data using resolved objects
        const broadcastData = {
            article: {
                title: dailyPlan.article?.title || "Today's Wellness Insight",
                summary: dailyPlan.article?.summary || "",
                readMoreUrl: `${baseUrl}/articles`,
            },
            lunch: {
                name: dailyPlan.lunch?.name || "Healthy Lunch",
                ingredients: dailyPlan.lunch?.ingredients || [],
                preparation_steps: dailyPlan.lunch?.preparation_steps || [],
                image_url: dailyPlan.lunch?.image_url || undefined,
                benefit: dailyPlan.lunch?.benefit || "",
            },
            exercise: {
                name: dailyPlan.exercises?.[0]?.name || "Daily Movement",
                description: dailyPlan.exercises?.[0]?.description || "",
                duration: dailyPlan.exercises?.[0]?.duration || "10 minutes",
                image_url: dailyPlan.exercises?.[0]?.image_url || undefined,
                steps: dailyPlan.exercises?.[0]?.steps || undefined,
            },
            skincareTip: dailyPlan.skincare_tip || "",
            supplementTip: dailyPlan.supplement_tip || "",
            brainGame: {
                name: brainTeaser?.name || "Today's Brain Challenge",
                description: brainTeaser?.description || "Ready to keep those neurons firing?",
            },
            brainTeaserUrl: brainTeaser?.url || `${baseUrl}/brain-games`,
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
            message: `Daily broadcast sent for ${dailyPlan.date} (segment: ${segment})`,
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
