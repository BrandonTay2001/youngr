"use client";

import { useState } from "react";
import type { OnboardingData, Step } from "@/components/onboarding/types";
import { Header } from "@/components/onboarding/Header";
import { ProgressBar } from "@/components/onboarding/ProgressBar";
import { EmailStep } from "@/components/onboarding/EmailStep";
import { AgeStep } from "@/components/onboarding/AgeStep";
import { GoalsStep } from "@/components/onboarding/GoalsStep";
import { LifestyleStep } from "@/components/onboarding/LifestyleStep";
import { CompleteStep } from "@/components/onboarding/CompleteStep";
import { SubscriptionStep } from "@/components/onboarding/SubscriptionStep";

export default function OnboardingPage() {
    const [step, setStep] = useState<Step>("email");
    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState<OnboardingData>({
        email: "",
        currentAge: "",
        perceivedAge: "",
        goals: [],
        skinConcerns: [],
        activityLevel: "",
        dietPreference: ""
    });

    const steps: Step[] = ["email", "age", "goals", "lifestyle", "subscription", "complete"];
    const currentStepIndex = steps.indexOf(step);
    const progress = ((currentStepIndex) / (steps.length - 1)) * 100;

    const handleNext = () => {
        const nextIndex = currentStepIndex + 1;
        if (nextIndex < steps.length) {
            setStep(steps[nextIndex]);
        }
    };

    const handleBack = () => {
        const prevIndex = currentStepIndex - 1;
        if (prevIndex >= 0) {
            setStep(steps[prevIndex]);
        }
    };

    const handleCheckout = async (billingInterval: "monthly" | "yearly") => {
        setIsLoading(true);
        try {
            const response = await fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...data, billingInterval })
            });
            const { url } = await response.json();
            if (url) {
                window.location.href = url;
            }
        } catch (error) {
            console.error("Checkout error:", error);
            setIsLoading(false);
        }
    };

    const handleSelectPlan = (plan: "monthly" | "yearly") => {
        setData({ ...data, billingInterval: plan });
        handleCheckout(plan);
    };

    const toggleArrayItem = (arr: string[], item: string): string[] => {
        return arr.includes(item) ? arr.filter(i => i !== item) : [...arr, item];
    };

    const canProceed = (): boolean => {
        switch (step) {
            case "email":
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
            case "age":
                return data.currentAge !== "" && data.perceivedAge !== "";
            case "goals":
                return data.goals.length > 0 && data.skinConcerns.length > 0;
            case "lifestyle":
                return data.activityLevel !== "" && data.dietPreference !== "";
            default:
                return true;
        }
    };

    return (
        <div className="min-h-screen bg-[#FFF8F5] flex flex-col">
            <Header step={step} onBack={handleBack} />

            {step !== "complete" && (
                <ProgressBar
                    progress={progress}
                    currentStep={currentStepIndex + 1}
                    totalSteps={steps.length - 1}
                />
            )}

            <main className="flex-1 px-6 py-12">
                <div className="max-w-2xl mx-auto">
                    {step === "email" && (
                        <EmailStep
                            email={data.email}
                            onChange={(email) => setData({ ...data, email })}
                            onNext={handleNext}
                            canProceed={canProceed()}
                        />
                    )}

                    {step === "age" && (
                        <AgeStep
                            currentAge={data.currentAge}
                            perceivedAge={data.perceivedAge}
                            onCurrentAgeChange={(currentAge) => setData({ ...data, currentAge })}
                            onPerceivedAgeChange={(perceivedAge) => setData({ ...data, perceivedAge })}
                            onNext={handleNext}
                            canProceed={canProceed()}
                        />
                    )}

                    {step === "goals" && (
                        <GoalsStep
                            goals={data.goals}
                            skinConcerns={data.skinConcerns}
                            onToggleGoal={(goal) => setData({ ...data, goals: toggleArrayItem(data.goals, goal) })}
                            onToggleSkinConcern={(concern) => setData({ ...data, skinConcerns: toggleArrayItem(data.skinConcerns, concern) })}
                            onNext={handleNext}
                            canProceed={canProceed()}
                        />
                    )}

                    {step === "lifestyle" && (
                        <LifestyleStep
                            activityLevel={data.activityLevel}
                            dietPreference={data.dietPreference}
                            onActivityLevelChange={(activityLevel) => setData({ ...data, activityLevel })}
                            onDietPreferenceChange={(dietPreference) => setData({ ...data, dietPreference })}
                            onNext={handleNext}
                            canProceed={canProceed()}
                        />
                    )}

                    {step === "subscription" && (
                        <SubscriptionStep
                            onSelectPlan={handleSelectPlan}
                            isLoading={isLoading}
                        />
                    )}

                    {step === "complete" && <CompleteStep />}
                </div>
            </main>
        </div>
    );
}
