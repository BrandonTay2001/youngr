"use client";

import { Check, ArrowRight } from "lucide-react";

interface SubscriptionStepProps {
    onSelectPlan: (plan: "monthly" | "yearly") => void;
    isLoading: boolean;
}

export function SubscriptionStep({ onSelectPlan, isLoading }: SubscriptionStepProps) {
    return (
        <div>
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    Choose Your Plan
                </h1>
                <p className="text-gray-600 max-w-md mx-auto">
                    Start your personalized wellness journey today. Cancel anytime.
                </p>
            </div>

            {/* Service Benefits */}
            <div className="max-w-lg mx-auto mb-10">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 text-center">
                    What&apos;s Included
                </h2>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <ul className="space-y-3">
                        {[
                            "Daily personalized nutrition & meal plans",
                            "Customized exercise routines for your fitness level",
                            "Skincare tips tailored to your concerns",
                            "Brain health exercises & games",
                            "Weekly progress tracking & insights",
                            "Knowledge Vault with expert articles",
                            "Email delivery every morning at 12:30am GMT"
                        ].map((benefit, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <span className="w-5 h-5 rounded-full bg-[#4A7C59] flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <Check className="w-3 h-3 text-white" />
                                </span>
                                <span className="text-gray-700 text-sm">{benefit}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Pricing Plans */}
            <div className="max-w-lg mx-auto grid md:grid-cols-2 gap-4">
                {/* Monthly Plan */}
                <button
                    onClick={() => onSelectPlan("monthly")}
                    disabled={isLoading}
                    className="bg-white rounded-2xl p-6 border-2 border-gray-200 hover:border-[#E8857A] transition-all text-left disabled:opacity-50 disabled:cursor-not-allowed group flex flex-col h-[220px]"
                >
                    <h3 className="font-semibold text-gray-900 text-lg mb-1">Monthly</h3>
                    <div className="flex items-baseline gap-1 mb-3">
                        <span className="text-3xl font-bold text-gray-900">$9.99</span>
                        <span className="text-gray-500">/month</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-4">Billed monthly</p>
                    <div className="mt-auto pt-4 border-t border-gray-100 flex items-center text-[#E8857A] font-medium text-sm group-hover:gap-2 gap-1 transition-all">
                        Get Started
                        <ArrowRight className="w-4 h-4" />
                    </div>
                </button>

                {/* Yearly Plan */}
                <button
                    onClick={() => onSelectPlan("yearly")}
                    disabled={isLoading}
                    className="bg-gradient-to-br from-[#FFE4DE] to-[#FFF0EB] rounded-2xl p-6 border-2 border-[#E8857A] relative hover:shadow-lg transition-all text-left disabled:opacity-50 disabled:cursor-not-allowed group flex flex-col h-[220px]"
                >
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex gap-2">
                        <span className="bg-[#E8857A] text-white text-xs font-semibold px-3 py-1 rounded-full">
                            3-day trial
                        </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 text-lg mb-1">Yearly</h3>
                    <div className="flex items-baseline gap-1 mb-3">
                        <span className="text-3xl font-bold text-gray-900">$89.99</span>
                        <span className="text-gray-500">/year</span>
                    </div>
                    <p className="text-sm text-gray-500">
                        Billed annually (save <b>29%</b>)
                    </p>
                    <div className="mt-auto pt-4 border-t border-[#E8857A]/20 flex items-center text-[#D66B5F] font-medium text-sm group-hover:gap-2 gap-1 transition-all">
                        Get Started
                        <ArrowRight className="w-4 h-4" />
                    </div>
                </button>
            </div>

            {/* Trust Badges */}
            <div className="max-w-lg mx-auto mt-8 flex items-center justify-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#4A7C59]" />
                    <span>Cancel anytime</span>
                </div>
                <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#4A7C59]" />
                    <span>Secure payment</span>
                </div>
            </div>
        </div>
    );
}
