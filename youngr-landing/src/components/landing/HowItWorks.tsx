import { Mail, Calendar, TrendingUp, Bell } from "lucide-react";
import UniversityMarquee from "@/components/UniversityMarquee";

const steps = [
  {
    icon: Mail,
    title: "Daily Email",
    description: "Wake up to personalized tips on anti-aging nutrition, skincare, exercise, and brain health.",
    color: "coral",
    step: "01"
  },
  {
    icon: Calendar,
    title: "Follow Your Plan",
    description: "Access your full daily plan anytime with detailed meal ideas and exercise routines.",
    color: "green",
    step: "02"
  },
  {
    icon: TrendingUp,
    title: "Track Progress",
    description: "Build streaks, check off tasks, and watch your perceived age decrease over time.",
    color: "gold",
    step: "03"
  },
  {
    icon: Bell,
    title: "Monthly Check-ins",
    description: "Answer quick questions each month to track your progress and recalculate your age.",
    color: "coral",
    step: "04"
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 px-4 sm:px-6 bg-white relative">
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-12 md:mb-20">
          <span className="inline-block text-xs sm:text-sm font-semibold text-[#E8857A] tracking-wider uppercase mb-3 md:mb-4">Simple Process</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6 px-2">
            How Youngr Works
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-6 md:mb-8 px-4">
            Simple, evidence-backed routines delivered daily to help you look and feel your best — backed by research from leading institutions.
          </p>
          <UniversityMarquee />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {steps.map((item, index) => (
            <div key={index} className="feature-card group">
              <div className="absolute top-4 right-4 text-5xl sm:text-6xl font-bold text-gray-100 opacity-50 -z-0">{item.step}</div>
              <div className={`icon-container icon-${item.color} mb-5 md:mb-6 relative z-10`}>
                <item.icon className="w-6 h-6 md:w-7 md:h-7" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2 md:mb-3 relative z-10">{item.title}</h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed relative z-10">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
