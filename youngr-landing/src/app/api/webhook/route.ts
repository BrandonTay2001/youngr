import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { Resend } from "resend";
import { headers } from "next/headers";

// Initialize Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
    apiVersion: "2025-01-27.acacia",
    typescript: true,
});

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY);

// Webhook secret - verify signature
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";

// Helper to log webhook events (replace with your database/logging system)
async function logWebhookEvent(event: Stripe.Event, status: "processed" | "error", error?: string) {
    console.log(`[Webhook ${status.toUpperCase()}] ${event.type}`, {
        event_id: event.id,
        status,
        error,
        timestamp: new Date().toISOString(),
    });
}

// Helper to extract metadata safely
function getMetadata(metadata: Stripe.Metadata | null | undefined, key: string): string {
    return metadata?.[key] || "";
}

export async function POST(request: NextRequest) {
    try {
        // Get raw body for signature verification
        const body = await request.text();
        const signature = (await headers()).get("stripe-signature");

        if (!signature) {
            return NextResponse.json(
                { error: "No signature provided" },
                { status: 400 }
            );
        }

        if (!webhookSecret) {
            console.error("STRIPE_WEBHOOK_SECRET is not configured");
            return NextResponse.json(
                { error: "Webhook secret not configured" },
                { status: 500 }
            );
        }

        // Verify webhook signature
        let event: Stripe.Event;
        try {
            event = stripe.webhooks.constructEvent(
                body,
                signature,
                webhookSecret
            );
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Unknown error";
            console.error("Webhook signature verification failed:", errorMessage);
            return NextResponse.json(
                { error: "Invalid signature" },
                { status: 401 }
            );
        }

        // Handle different event types
        switch (event.type) {
            case "checkout.session.completed": {
                const session = event.data.object as Stripe.Checkout.Session;
                await handleCheckoutCompleted(session);
                break;
            }

            case "customer.subscription.created": {
                const subscription = event.data.object as Stripe.Subscription;
                await handleSubscriptionCreated(subscription);
                break;
            }

            case "customer.subscription.updated": {
                const subscription = event.data.object as Stripe.Subscription;
                await handleSubscriptionUpdated(subscription);
                break;
            }

            case "customer.subscription.deleted": {
                const subscription = event.data.object as Stripe.Subscription;
                await handleSubscriptionDeleted(subscription);
                break;
            }

            case "invoice.paid": {
                const invoice = event.data.object as Stripe.Invoice;
                await handleInvoicePaid(invoice);
                break;
            }

            case "invoice.payment_failed": {
                const invoice = event.data.object as Stripe.Invoice;
                await handleInvoicePaymentFailed(invoice);
                break;
            }

            case "payment_intent.succeeded": {
                const paymentIntent = event.data.object as Stripe.PaymentIntent;
                await handlePaymentSucceeded(paymentIntent);
                break;
            }

            case "payment_intent.payment_failed": {
                const paymentIntent = event.data.object as Stripe.PaymentIntent;
                await handlePaymentFailed(paymentIntent);
                break;
            }

            default:
                console.log(`Unhandled event type: ${event.type}`);
        }

        await logWebhookEvent(event, "processed");
        return NextResponse.json({ received: true });

    } catch (error) {
        console.error("Webhook processing error:", error);
        return NextResponse.json(
            { error: "Webhook processing failed" },
            { status: 500 }
        );
    }
}

// Event Handlers

// Helper to add contact to Resend segment
async function addContactToResendSegment(email: string, firstName?: string) {
    const segmentId = process.env.RESEND_SEGMENT_ID_GENERAL;

    if (!segmentId) {
        console.error("Resend configuration missing: RESEND_SEGMENT_ID_GENERAL");
        return;
    }

    try {
        // Step 1: Create or update the contact with segment
        const contactResult = await resend.contacts.create({
            email,
            firstName: firstName || undefined,
            segments: [{ id: segmentId }],
        });

        if (contactResult.error) {
            console.error("Failed to create Resend contact:", contactResult.error);
            return;
        }

        const contactId = contactResult.data?.id;
        if (!contactId) {
            console.error("No contact ID returned from Resend");
            return;
        }

        console.log(`Successfully added ${email} to General segment`);
    } catch (error) {
        console.error("Error adding contact to Resend segment:", error);
    }
}

// Helper to remove contact from Resend segment
async function removeContactFromResendSegment(email: string) {
    try {
        // Find the contact by email
        const contactResult = await resend.contacts.list();

        if (contactResult.error) {
            console.error("Failed to list Resend contacts:", contactResult.error);
            return;
        }

        const contact = contactResult.data?.data?.find(c => c.email === email);

        if (!contact) {
            console.log(`Contact ${email} not found in Resend`);
            return;
        }

        // Remove the contact
        const deleteResult = await resend.contacts.update({
            id: contact.id,
            unsubscribed: true,
        });

        if (deleteResult.error) {
            console.error("Failed to remove Resend contact:", deleteResult.error);
            return;
        }

        console.log(`Successfully removed ${email} from Resend`);
    } catch (error) {
        console.error("Error removing contact from Resend:", error);
    }
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
    const customerId = session.customer as string;
    const subscriptionId = session.subscription as string;
    const email = session.customer_email || session.customer_details?.email;

    // Extract user metadata
    const metadata = session.metadata;
    const currentAge = getMetadata(metadata, "currentAge");
    const perceivedAge = getMetadata(metadata, "perceivedAge");
    const goals = getMetadata(metadata, "goals");
    const skinConcerns = getMetadata(metadata, "skinConcerns");
    const activityLevel = getMetadata(metadata, "activityLevel");
    const dietPreference = getMetadata(metadata, "dietPreference");
    const billingInterval = getMetadata(metadata, "billingInterval");

    console.log("Checkout completed:", {
        customerId,
        subscriptionId,
        email,
        currentAge,
        perceivedAge,
        billingInterval,
    });

    // Add customer email to Resend segment
    if (email) {
        await addContactToResendSegment(email, session.customer_details?.name?.split(" ")[0]);
    }

    // TODO: Implement your business logic here:
    // - Create/update user record in your database
    // - Send welcome email
    // - Track conversion analytics
    // - Store subscription details for future reference
}

async function handleSubscriptionCreated(subscription: Stripe.Subscription) {
    const customerId = subscription.customer as string;
    const status = subscription.status;
    const priceId = subscription.items.data[0]?.price.id;

    console.log("Subscription created:", {
        subscriptionId: subscription.id,
        customerId,
        status,
        priceId,
    });

    // TODO: Store subscription in your database
}

async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
    const customerId = subscription.customer as string;
    const status = subscription.status;

    console.log("Subscription updated:", {
        subscriptionId: subscription.id,
        customerId,
        status,
        cancelAtPeriodEnd: subscription.cancel_at_period_end,
    });

    // TODO: Update subscription in your database
    // - Handle cancellations (cancel_at_period_end)
    // - Handle plan changes
    // - Handle trial status changes
}

async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
    const customerId = subscription.customer as string;

    console.log("Subscription deleted:", {
        subscriptionId: subscription.id,
        customerId,
    });

    // Get customer email to remove from Resend
    try {
        const customer = await stripe.customers.retrieve(customerId);
        if (customer && !customer.deleted && customer.email) {
            await removeContactFromResendSegment(customer.email);
        }
    } catch (error) {
        console.error("Error retrieving customer for unsubscribe:", error);
    }

    // TODO: Update user access in your database
    // - Revoke access to premium features
    // - Send cancellation confirmation email
}

async function handleInvoicePaid(invoice: Stripe.Invoice) {
    const customerId = invoice.customer as string;
    const subscriptionId = invoice.subscription as string;
    const amountPaid = invoice.amount_paid;

    console.log("Invoice paid:", {
        invoiceId: invoice.id,
        subscriptionId,
        customerId,
        amountPaid,
    });

    // TODO: Handle successful recurring payment
    // - Extend subscription period
    // - Send payment confirmation
    // - Update billing records
}

async function handleInvoicePaymentFailed(invoice: Stripe.Invoice) {
    const customerId = invoice.customer as string;
    const subscriptionId = invoice.subscription as string;
    const amountDue = invoice.amount_due;
    const attemptCount = invoice.attempt_count;

    console.log("Invoice payment failed:", {
        invoiceId: invoice.id,
        subscriptionId,
        customerId,
        amountDue,
        attemptCount,
    });

    // TODO: Handle payment failure
    // - Send payment retry notification to customer
    // - Track dunning process
    // - Consider grace period logic
}

async function handlePaymentSucceeded(paymentIntent: Stripe.PaymentIntent) {
    const customerId = paymentIntent.customer as string;
    const amount = paymentIntent.amount;

    console.log("Payment succeeded:", {
        paymentIntentId: paymentIntent.id,
        customerId,
        amount,
    });

    // TODO: Additional payment success handling
}

async function handlePaymentFailed(paymentIntent: Stripe.PaymentIntent) {
    const customerId = paymentIntent.customer as string;
    const lastPaymentError = paymentIntent.last_payment_error;

    console.log("Payment failed:", {
        paymentIntentId: paymentIntent.id,
        customerId,
        error: lastPaymentError?.message,
    });

    // TODO: Payment failure handling
}
