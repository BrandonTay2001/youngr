"use client";

import { ArrowRight, Check } from "lucide-react";
import { goalOptions, skinConcernOptions } from "./types";

interface GoalsStepProps {
    goals: string[];
    skinConcerns: string[];
    onToggleGoal: (goal: string) => void;
    onToggleSkinConcern: (concern: string) => void;
    onNext: () => void;
    canProceed: boolean;
}

export function GoalsStep({ goals, skinConcerns, onToggleGoal, onToggleSkinConcern, onNext, canProceed }: GoalsStepProps) {
    return (
        <div>
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    What are your goals?
                </h1>
                <p className="text-gray-600">
                    Select all that apply to personalize your plan.
                </p>
            </div>
            <div className="max-w-lg mx-auto space-y-8">
                <div>
                    <h3 className="font-medium text-gray-900 mb-3">I want to...</h3>
                    <div className="grid grid-cols-2 gap-3">
                        {goalOptions.map((goal) => (
                            <button
                                key={goal}
                                onClick={() => onToggleGoal(goal)}
                                className={`p-4 rounded-xl border text-sm text-left transition-all ${goals.includes(goal)
                                    ? "border-[#E8857A] bg-[#FFE4DE] text-[#D66B5F]"
                                    : "border-gray-200 bg-white hover:border-[#E8857A]"
                                    }`}
                            >
                                <span className="flex items-center gap-2">
                                    {goals.includes(goal) && <Check className="w-4 h-4" />}
                                    {goal}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
                <div>
                    <h3 className="font-medium text-gray-900 mb-3">My main skin concerns are...</h3>
                    <div className="grid grid-cols-2 gap-3">
                        {skinConcernOptions.map((concern) => (
                            <button
                                key={concern}
                                onClick={() => onToggleSkinConcern(concern)}
                                className={`p-4 rounded-xl border text-sm text-left transition-all ${skinConcerns.includes(concern)
                                    ? "border-[#E8857A] bg-[#FFE4DE] text-[#D66B5F]"
                                    : "border-gray-200 bg-white hover:border-[#E8857A]"
                                    }`}
                            >
                                <span className="flex items-center gap-2">
                                    {skinConcerns.includes(concern) && <Check className="w-4 h-4" />}
                                    {concern}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
                <button
                    onClick={onNext}
                    disabled={!canProceed}
                    className="btn-primary w-full px-8 py-4 rounded-full text-white font-semibold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Continue
                    <ArrowRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
