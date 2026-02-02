"use client";

import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export function CompleteStep() {
    return (
        <div className="text-center">
            <div className="w-20 h-20 bg-[#E8F5E9] rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-10 h-10 text-[#4A7C59]" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Welcome to Youngr!
            </h1>
            <p className="text-gray-600 mb-8">
                Your personalized wellness journey starts now. Check your email for your first daily tips!
            </p>
            <Link
                href="/dashboard"
                className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold text-lg"
            >
                Go to Dashboard
                <ArrowRight className="w-5 h-5" />
            </Link>
        </div>
    );
}
