"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Mail, ArrowRight, Check, Gift, AlertCircle } from "lucide-react";
import { Suspense } from "react";

interface StripeSession {
    customer_email: string;
    customer_details: {
        email: string;
        name?: string;
    };
    subscription: string;
    amount_total?: number;
}

function SuccessContent() {
    const searchParams = useSearchParams();
    const sessionId = searchParams.get("session_id");
    const isDemo = searchParams.get("demo") === "true";
    const [email, setEmail] = useState<string>("");
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function verifySession() {
            if (isDemo) {
                setEmail("your-email@example.com");
                setIsLoading(false);
                return;
            }

            if (!sessionId) {
                setError("No session ID provided");
                setIsLoading(false);
                return;
            }

            try {
                const response = await fetch(`/api/checkout/verify?session_id=${sessionId}`);
                if (!response.ok) {
                    throw new Error("Failed to verify session");
                }
                const data: StripeSession = await response.json();
                setEmail(data.customer_email || data.customer_details?.email || "");
            } catch (err) {
                console.error("Session verification error:", err);
                setError("Unable to verify your session. Please contact support if you believe this is an error.");
            } finally {
                setIsLoading(false);
            }
        }

        verifySession();
    }, [sessionId, isDemo]);

    return (
        <div className="min-h-screen bg-[#FFF8F5] flex flex-col">
            {/* Header */}
            <header className="bg-white border-b border-gray-100 px-6 py-4">
                <div className="max-w-2xl mx-auto">
                    <Link href="/">
                        <Image src="/logo.png" alt="Youngr" width={100} height={32} />
                    </Link>
                </div>
            </header>

            {/* Content */}
            <main className="flex-1 flex items-center justify-center px-6 py-12">
                <div className="max-w-lg mx-auto text-center">
                    {/* Loading state */}
                    {isLoading && (
                        <div className="py-12">
                            <div className="w-16 h-16 border-4 border-[#E8857A] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                            <p className="text-gray-600">Setting up your account...</p>
                        </div>
                    )}

                    {/* Error state */}
                    {error && (
                        <div className="py-12">
                            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                <AlertCircle className="w-10 h-10 text-red-500" />
                            </div>
                            <h1 className="text-2xl font-bold text-gray-900 mb-4">
                                Something went wrong
                            </h1>
                            <p className="text-gray-600 mb-8">{error}</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/onboarding"
                                    className="inline-flex items-center justify-center gap-2 bg-[#E8857A] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#D66B5F] transition-colors"
                                >
                                    Try Again
                                </Link>
                                <a
                                    href="mailto:support@youngr.com"
                                    className="inline-flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-full font-semibold hover:border-[#E8857A] hover:text-[#E8857A] transition-colors"
                                >
                                    Contact Support
                                </a>
                            </div>
                        </div>
                    )}

                    {/* Success state */}
                    {!isLoading && !error && (
                        <>
                            {/* Success Icon */}
                            <div className="relative mb-8">
                                <div className="w-24 h-24 bg-[#E8F5E9] rounded-full flex items-center justify-center mx-auto">
                                    <Sparkles className="w-12 h-12 text-[#4A7C59]" />
                                </div>
                            </div>

                            <h1 className="text-4xl font-bold text-gray-900 mb-4">
                                Welcome to Youngr!
                            </h1>
                            <p className="text-xl text-gray-600 mb-8">
                                Your personalized anti-aging journey starts now.
                            </p>

                            {/* What happens next */}
                            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8 text-left">
                                <h2 className="font-semibold text-gray-900 mb-4">What happens next:</h2>
                                <div className="space-y-4">
                                    {[
                                        {
                                            icon: Check,
                                            title: "Plan activated",
                                            description: "Your custom anti-aging plan is now active. Cancel anytime in the email footer."
                                        },
                                        {
                                            icon: Mail,
                                            title: "Check your inbox",
                                            description: "Your first personalized wellness email is on its way!"
                                        },
                                        {
                                            icon: Sparkles,
                                            title: "Daily anti-aging plans",
                                            description: "Expect your personalized plans delivered every day."
                                        }
                                    ].map((item, index) => (
                                        <div key={index} className="flex gap-4">
                                            <div className="w-10 h-10 bg-[#FFE4DE] rounded-full flex items-center justify-center shrink-0">
                                                <item.icon className="w-5 h-5 text-[#E8857A]" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900">{item.title}</p>
                                                <p className="text-sm text-gray-500">{item.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Dashboard Link */}
                            <div className="bg-gradient-to-r from-[#E8857A] to-[#D66B5F] rounded-2xl p-6 text-white mb-6">
                                <h3 className="font-semibold mb-2">Your Dashboard is Ready!</h3>
                                <p className="text-white/90 text-sm mb-4">
                                    Access your full daily plan, track your progress, and explore the Knowledge Vault.
                                </p>
                                <Link
                                    href="https://app.youngr.com/dashboard"
                                    className="inline-flex items-center gap-2 bg-white text-[#E8857A] px-6 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors"
                                >
                                    Go to Dashboard
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>

                            {/* Login info */}
                            <p className="text-sm text-gray-500">
                                Remember: Use your email <span className="font-medium text-gray-700">{email || "address"}</span> to log in anytime—no password needed!
                            </p>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}

export default function SuccessPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-[#FFF8F5] flex items-center justify-center">
                <div className="animate-pulse text-[#E8857A]">Loading...</div>
            </div>
        }>
            <SuccessContent />
        </Suspense>
    );
}
