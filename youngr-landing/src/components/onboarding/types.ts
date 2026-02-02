export type Step = "email" | "age" | "goals" | "lifestyle" | "subscription" | "complete";

export interface OnboardingData {
    email: string;
    currentAge: string;
    perceivedAge: string;
    goals: string[];
    skinConcerns: string[];
    activityLevel: string;
    dietPreference: string;
    billingInterval?: "monthly" | "yearly";
}

export const goalOptions = [
    "Look 5-10 years younger",
    "Have more energy",
    "Improve skin quality",
    "Build healthy habits",
    "Sharpen my mind",
    "Feel more confident"
];

export const skinConcernOptions = [
    "Fine lines & wrinkles",
    "Age spots",
    "Dullness",
    "Dryness",
    "Sagging skin",
    "Uneven tone"
];

export const activityLevels = [
    { value: "sedentary", label: "Sedentary", description: "Little to no exercise" },
    { value: "light", label: "Lightly Active", description: "Light exercise 1-3 days/week" },
    { value: "moderate", label: "Moderately Active", description: "Exercise 3-5 days/week" },
    { value: "active", label: "Very Active", description: "Hard exercise 6-7 days/week" }
];

export const dietPreferences = [
    { value: "none", label: "No restrictions" },
    { value: "vegetarian", label: "Vegetarian" },
    { value: "vegan", label: "Vegan" },
    { value: "gluten-free", label: "Gluten-free" },
    { value: "dairy-free", label: "Dairy-free" },
    { value: "pescatarian", label: "Pescatarian" }
];
