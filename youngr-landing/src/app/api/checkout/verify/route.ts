import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

// Initialize Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
    apiVersion: "2025-01-27.acacia",
    typescript: true,
});

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const sessionId = searchParams.get("session_id");

        if (!sessionId) {
            return NextResponse.json(
                { error: "Missing session_id parameter" },
                { status: 400 }
            );
        }

        // Check Stripe configuration
        if (!process.env.STRIPE_SECRET_KEY) {
            console.error("STRIPE_SECRET_KEY is not configured");
            return NextResponse.json(
                { error: "Payment system is not properly configured" },
                { status: 500 }
            );
        }

        // Retrieve the session from Stripe
        const session = await stripe.checkout.sessions.retrieve(sessionId);

        // Verify the session is completed
        if (session.status !== "complete") {
            return NextResponse.json(
                { error: "Session is not complete" },
                { status: 400 }
            );
        }

        // Return session details
        return NextResponse.json({
            id: session.id,
            customer_email: session.customer_email,
            customer_details: session.customer_details,
            subscription: session.subscription,
            amount_total: session.amount_total,
            metadata: session.metadata,
        });

    } catch (error) {
        console.error("Session verification error:", error);

        if (error instanceof Stripe.errors.StripeError) {
            return NextResponse.json(
                { error: error.message },
                { status: error.statusCode || 500 }
            );
        }

        return NextResponse.json(
            { error: "Failed to verify session" },
            { status: 500 }
        );
    }
}
