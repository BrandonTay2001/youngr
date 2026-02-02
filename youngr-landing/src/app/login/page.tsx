"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, ArrowRight, Sparkles } from "lucide-react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // TODO: Integrate with actual auth system (Supabase magic link)
        // For now, simulate sending magic link
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsLoading(false);
        setIsSubmitted(true);
    };

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    return (
        <div className="min-h-screen bg-[#FFF8F5] flex flex-col">
            {/* Header */}
            <header className="bg-white border-b border-gray-100 px-6 py-4">
                <div className="max-w-2xl mx-auto flex items-center justify-between">
                    <Link href="/">
                        <Image src="/logo.png" alt="Youngr" width={100} height={32} />
                    </Link>
                    <Link
                        href="/onboarding"
                        className="text-[#E8857A] hover:text-[#D66B5F] text-sm font-medium"
                    >
                        New here? Start free →
                    </Link>
                </div>
            </header>

            {/* Content */}
            <main className="flex-1 flex items-center justify-center px-6 py-12">
                <div className="max-w-md w-full">
                    {!isSubmitted ? (
                        <div className="text-center">
                            <div className="w-16 h-16 bg-[#FFE4DE] rounded-full flex items-center justify-center mx-auto mb-6">
                                <Mail className="w-8 h-8 text-[#E8857A]" />
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-4">
                                Welcome back!
                            </h1>
                            <p className="text-gray-600 mb-8">
                                Enter your email and we&apos;ll send you a magic link to log in.
                            </p>

                            <form onSubmit={handleSubmit}>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="your@email.com"
                                    className="w-full px-6 py-4 rounded-xl border border-gray-200 text-lg focus:outline-none focus:ring-2 focus:ring-[#E8857A] focus:border-transparent mb-4"
                                    required
                                />
                                <button
                                    type="submit"
                                    disabled={!isValidEmail || isLoading}
                                    className="btn-primary w-full px-8 py-4 rounded-full text-white font-semibold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? (
                                        "Sending..."
                                    ) : (
                                        <>
                                            Send Magic Link
                                            <ArrowRight className="w-5 h-5" />
                                        </>
                                    )}
                                </button>
                            </form>

                            <p className="text-xs text-gray-500 mt-6">
                                No password needed—we&apos;ll send a secure link to your email.
                            </p>
                        </div>
                    ) : (
                        <div className="text-center">
                            <div className="w-16 h-16 bg-[#E8F5E9] rounded-full flex items-center justify-center mx-auto mb-6">
                                <Sparkles className="w-8 h-8 text-[#4A7C59]" />
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-4">
                                Check your inbox!
                            </h1>
                            <p className="text-gray-600 mb-6">
                                We&apos;ve sent a magic link to<br />
                                <span className="font-medium text-gray-900">{email}</span>
                            </p>
                            <p className="text-sm text-gray-500 mb-8">
                                Click the link in the email to access your dashboard. The link expires in 15 minutes.
                            </p>
                            <button
                                onClick={() => setIsSubmitted(false)}
                                className="text-[#E8857A] hover:text-[#D66B5F] text-sm font-medium"
                            >
                                ← Use a different email
                            </button>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
