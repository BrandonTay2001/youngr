import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

// Initialize Stripe - requires valid secret key
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
    apiVersion: "2025-01-27.acacia",
    typescript: true,
});

interface CheckoutRequest {
    email: string;
    currentAge: string;
    perceivedAge: string;
    goals: string[];
    skinConcerns: string[];
    activityLevel: string;
    dietPreference: string;
    billingInterval: "monthly" | "yearly";
}

export async function POST(request: NextRequest) {
    try {
        const body: CheckoutRequest = await request.json();
        const {
            email,
            currentAge,
            perceivedAge,
            goals,
            skinConcerns,
            activityLevel,
            dietPreference,
            billingInterval
        } = body;

        // Validate required fields
        if (!email || !billingInterval) {
            return NextResponse.json(
                { error: "Missing required fields" },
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

        // Select price ID based on billing interval
        const priceId = billingInterval === "monthly"
            ? process.env.STRIPE_PRICE_ID_MONTHLY
            : process.env.STRIPE_PRICE_ID_YEARLY;

        if (!priceId) {
            console.error(`No Stripe Price ID configured for ${billingInterval} billing`);
            return NextResponse.json(
                { error: `${billingInterval} pricing is not available` },
                { status: 500 }
            );
        }

        // Get the origin for redirect URLs
        const origin = request.headers.get("origin") || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

        // Create or retrieve customer
        let customerId: string | undefined;
        const customers = await stripe.customers.list({ email: email.toLowerCase(), limit: 1 });
        if (customers.data.length > 0) {
            customerId = customers.data[0].id;
        }

        // Prepare metadata
        const metadata = {
            email,
            currentAge,
            perceivedAge,
            goals: JSON.stringify(goals),
            skinConcerns: JSON.stringify(skinConcerns),
            activityLevel,
            dietPreference,
            billingInterval,
        };

        // Create Stripe checkout session
        // Monthly: no trial, Yearly: 3-day trial
        const subscriptionData: Stripe.SubscriptionCreateParams = {
            metadata,
        };

        // Only add trial period for yearly plans
        if (billingInterval === "yearly") {
            subscriptionData.trial_period_days = 3;
        }

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            mode: "subscription",
            customer: customerId,
            customer_email: customerId ? undefined : email,
            line_items: [
                {
                    price: priceId,
                    quantity: 1,
                },
            ],
            subscription_data: subscriptionData,
            success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/onboarding`,
            allow_promotion_codes: true,
            metadata,
        });

        return NextResponse.json({ url: session.url });
    } catch (error) {
        console.error("Stripe checkout error:", error);

        if (error instanceof Stripe.errors.StripeError) {
            return NextResponse.json(
                { error: error.message },
                { status: error.statusCode || 500 }
            );
        }

        return NextResponse.json(
            { error: "Failed to create checkout session" },
            { status: 500 }
        );
    }
}
