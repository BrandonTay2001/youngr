"use client";

import { ArrowRight } from "lucide-react";
import { activityLevels, dietPreferences } from "./types";

interface LifestyleStepProps {
    activityLevel: string;
    dietPreference: string;
    onActivityLevelChange: (level: string) => void;
    onDietPreferenceChange: (pref: string) => void;
    onNext: () => void;
    canProceed: boolean;
}

export function LifestyleStep({
    activityLevel,
    dietPreference,
    onActivityLevelChange,
    onDietPreferenceChange,
    onNext,
    canProceed
}: LifestyleStepProps) {
    return (
        <div>
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    Tell us about your lifestyle
                </h1>
                <p className="text-gray-600">
                    This helps us tailor your exercise and nutrition plans.
                </p>
            </div>
            <div className="max-w-lg mx-auto space-y-8">
                <div>
                    <h3 className="font-medium text-gray-900 mb-3">Activity level</h3>
                    <div className="space-y-3">
                        {activityLevels.map((level) => (
                            <button
                                key={level.value}
                                onClick={() => onActivityLevelChange(level.value)}
                                className={`w-full p-4 rounded-xl border text-left transition-all ${activityLevel === level.value
                                    ? "border-[#E8857A] bg-[#FFE4DE]"
                                    : "border-gray-200 bg-white hover:border-[#E8857A]"
                                    }`}
                            >
                                <p className={`font-medium ${activityLevel === level.value ? "text-[#D66B5F]" : "text-gray-900"}`}>
                                    {level.label}
                                </p>
                                <p className="text-sm text-gray-500">{level.description}</p>
                            </button>
                        ))}
                    </div>
                </div>
                <div>
                    <h3 className="font-medium text-gray-900 mb-3">Dietary preferences</h3>
                    <div className="grid grid-cols-2 gap-3">
                        {dietPreferences.map((pref) => (
                            <button
                                key={pref.value}
                                onClick={() => onDietPreferenceChange(pref.value)}
                                className={`p-4 rounded-xl border text-sm text-center transition-all ${dietPreference === pref.value
                                    ? "border-[#E8857A] bg-[#FFE4DE] text-[#D66B5F]"
                                    : "border-gray-200 bg-white hover:border-[#E8857A]"
                                    }`}
                            >
                                {pref.label}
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
