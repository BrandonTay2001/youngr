import { NextRequest, NextResponse } from "next/server";
import { sendWelcomeEmail } from "@/lib/resend";

// Endpoint to send welcome email to new subscribers
// Called from youngr-landing webhook when subscription is created

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email, userName, currentAge, perceivedAge } = body;

        if (!email) {
            return NextResponse.json(
                { error: "Email is required" },
                { status: 400 }
            );
        }

        const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://youngr.com";

        const result = await sendWelcomeEmail(email, {
            userName: userName || email.split("@")[0],
            currentAge: currentAge || 50,
            perceivedAge: perceivedAge || 45,
            dashboardUrl: `${baseUrl}/dashboard`,
        });

        if (!result.success) {
            return NextResponse.json(
                { error: result.error || "Failed to send welcome email" },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            message: `Welcome email sent to ${email}`,
        });
    } catch (error) {
        console.error("Error sending welcome email:", error);
        return NextResponse.json(
            { error: "Failed to send welcome email" },
            { status: 500 }
        );
    }
}
