"use client";

import { ArrowRight } from "lucide-react";

interface AgeStepProps {
    currentAge: string;
    perceivedAge: string;
    onCurrentAgeChange: (age: string) => void;
    onPerceivedAgeChange: (age: string) => void;
    onNext: () => void;
    canProceed: boolean;
}

export function AgeStep({ currentAge, perceivedAge, onCurrentAgeChange, onPerceivedAgeChange, onNext, canProceed }: AgeStepProps) {
    return (
        <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Tell us about yourself
            </h1>
            <p className="text-gray-600 mb-8">
                This helps us personalize your wellness plan.
            </p>
            <div className="max-w-md mx-auto space-y-6">
                <div className="text-left">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        What is your current age?
                    </label>
                    <select
                        value={currentAge}
                        onChange={(e) => onCurrentAgeChange(e.target.value)}
                        className="w-full px-6 py-4 rounded-xl border border-gray-200 text-lg focus:outline-none focus:ring-2 focus:ring-[#E8857A] focus:border-transparent bg-white"
                    >
                        <option value="">Select your age</option>
                        {Array.from({ length: 46 }, (_, i) => 40 + i).map(age => (
                            <option key={age} value={age}>{age}</option>
                        ))}
                    </select>
                </div>
                <div className="text-left">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        How old do you think you look?
                    </label>
                    <select
                        value={perceivedAge}
                        onChange={(e) => onPerceivedAgeChange(e.target.value)}
                        className="w-full px-6 py-4 rounded-xl border border-gray-200 text-lg focus:outline-none focus:ring-2 focus:ring-[#E8857A] focus:border-transparent bg-white"
                    >
                        <option value="">Select perceived age</option>
                        {Array.from({ length: 51 }, (_, i) => 35 + i).map(age => (
                            <option key={age} value={age}>{age}</option>
                        ))}
                    </select>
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
