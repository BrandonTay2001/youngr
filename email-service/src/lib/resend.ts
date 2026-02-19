import { Resend } from "resend";
import { render } from "@react-email/components";
import DailyEmail from "../../emails/DailyEmail";
import WelcomeEmail from "../../emails/WelcomeEmail";

// Initialize Resend client
const resend = new Resend(process.env.RESEND_API_KEY);

interface DailyEmailData {
    article: {
        title: string;
        summary: string;
        readMoreUrl: string;
    };
    lunch: {
        name: string;
        ingredients: string[];
        preparation_steps?: string[];
        image_url?: string;
        benefit: string;
    };
    exercise: {
        name: string;
        description: string;
        duration: string;
    };
    skincareTip: string;
    supplementTip: string;
    brainGame: {
        name: string;
        description: string;
    };
    brainTeaserUrl: string;
    dashboardUrl: string;
}

interface WelcomeEmailData {
    userName: string;
    perceivedAge: number;
    currentAge: number;
    dashboardUrl: string;
}

interface BroadcastResult {
    success: boolean;
    broadcastId?: string;
    error?: string;
}

/**
 * Create and send a daily wellness broadcast to a segment
 * Uses Resend Broadcast API for efficient segment-based sending
 */
export async function sendDailyBroadcast(
    segmentId: string,
    data: DailyEmailData
): Promise<BroadcastResult> {
    if (!process.env.RESEND_API_KEY) {
        console.log("[DRY RUN] Would send daily broadcast to segment:", segmentId);
        return { success: true, broadcastId: "dry-run-id" };
    }

    try {
        // Render the email template to HTML
        // Use {{{FIRST_NAME|there}}} for personalization in broadcast
        const html = await render(
            DailyEmail({
                userName: "{{{FIRST_NAME|there}}}", // Resend personalization placeholder
                ...data,
            })
        );

        // Create the broadcast
        const { data: createData, error: createError } = await resend.broadcasts.create({
            segmentId: process.env.RESEND_SEGMENT_ID_GENERAL!,
            from: "Youngr <youngr@618263.xyz>",
            subject: "Your Daily Youngr Plan is Here! 🌸",
            html,
        });

        if (createError) {
            console.error("Failed to create broadcast:", createError);
            return { success: false, error: createError.message };
        }

        const broadcastId = createData?.id;
        if (!broadcastId) {
            return { success: false, error: "No broadcast ID returned" };
        }

        // Send the broadcast immediately
        const { error: sendError } = await resend.broadcasts.send(broadcastId);

        if (sendError) {
            console.error("Failed to send broadcast:", sendError);
            return { success: false, error: sendError.message };
        }

        console.log(`Daily broadcast sent successfully. ID: ${broadcastId}`);
        return { success: true, broadcastId };
    } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        console.error("Error sending daily broadcast:", message);
        return { success: false, error: message };
    }
}

/**
 * Send the welcome email to a new subscriber (individual email, not broadcast)
 */
export async function sendWelcomeEmail(
    to: string,
    data: WelcomeEmailData
): Promise<{ success: boolean; error?: string }> {
    if (!process.env.RESEND_API_KEY) {
        console.log("[DRY RUN] Would send welcome email to:", to);
        return { success: true };
    }

    try {
        const { error } = await resend.emails.send({
            from: "Youngr <hello@youngr.com>",
            to,
            subject: "Welcome to Youngr! Your Journey Starts Now 🎉",
            react: WelcomeEmail(data),
        });

        if (error) {
            console.error("Failed to send welcome email:", error);
            return { success: false, error: error.message };
        }

        return { success: true };
    } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        console.error("Error sending welcome email:", message);
        return { success: false, error: message };
    }
}

export { resend };
