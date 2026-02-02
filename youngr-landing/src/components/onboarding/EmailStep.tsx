"use client";

import { Mail, ArrowRight } from "lucide-react";

interface EmailStepProps {
    email: string;
    onChange: (email: string) => void;
    onNext: () => void;
    canProceed: boolean;
}

export function EmailStep({ email, onChange, onNext, canProceed }: EmailStepProps) {
    return (
        <div className="text-center">
            <div className="w-16 h-16 bg-[#FFE4DE] rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-[#E8857A]" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Let&apos;s start your journey
            </h1>
            <p className="text-gray-600 mb-8">
                Enter your email to get personalized daily tips delivered straight to your inbox.
            </p>
            <div className="max-w-md mx-auto">
                <input
                    type="email"
                    value={email}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-6 py-4 rounded-xl border border-gray-200 text-lg focus:outline-none focus:ring-2 focus:ring-[#E8857A] focus:border-transparent mb-4"
                />
                <button
                    onClick={onNext}
                    disabled={!canProceed}
                    className="btn-primary w-full px-8 py-4 rounded-full text-white font-semibold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Continue
                    <ArrowRight className="w-5 h-5" />
                </button>
                <p className="text-xs text-gray-500 mt-4">
                    Your email is your login—no password needed.
                </p>
            </div>
        </div>
    );
}
