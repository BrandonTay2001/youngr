import { Utensils, Dumbbell, Sparkles, Brain, BookOpen, Flame } from "lucide-react";

const features = [
  {
    icon: Utensils,
    title: "Daily Nutrition Plans",
    description: "Three balanced meals per day for healthy aging—anti-inflammatory, easy-to-follow recipes.",
    color: "coral"
  },
  {
    icon: Dumbbell,
    title: "Exercise Routines",
    description: "Four gentle yet effective exercises every day, designed for all fitness levels.",
    color: "green"
  },
  {
    icon: Sparkles,
    title: "Skincare & Supplements",
    description: "Daily skincare tips and supplement recommendations for a youthful glow.",
    color: "gold"
  },
  {
    icon: Brain,
    title: "Brain Games",
    description: "Daily puzzles and memory exercises to keep your mind sharp and engaged.",
    color: "coral"
  },
  {
    icon: BookOpen,
    title: "Knowledge Vault",
    description: "Access our complete library of anti-aging articles and wellness guides.",
    color: "green"
  },
  {
    icon: Flame,
    title: "Streak Tracking",
    description: "Build healthy habits by completing your daily checklist and maintaining streaks.",
    color: "gold"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 px-4 sm:px-6 bg-gradient-to-b from-[#FFF8F5] to-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-20">
          <span className="inline-block text-xs sm:text-sm font-semibold text-[#E8857A] tracking-wider uppercase mb-3 md:mb-4">Complete Wellness</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6 px-2">
            Everything You Need to Age Gracefully
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed px-4">
            A complete wellness toolkit designed specifically for women who want to look and feel their absolute best.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {features.map((item, index) => (
            <div key={index} className="feature-card flex gap-4 md:gap-5 group">
              <div className={`icon-container icon-${item.color} shrink-0`}>
                <item.icon className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-1 md:mb-2">{item.title}</h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
