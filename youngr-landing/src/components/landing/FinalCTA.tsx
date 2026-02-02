import Link from "next/link";
import { Heart, Check, ArrowRight } from "lucide-react";

const checklistItems = [
  "Daily skincare and wellness tips",
  "Customized meal plans",
  "Brain games to stay sharp",
  "Track your perceived age"
];

export default function FinalCTA() {
  return (
    <section className="footer-gradient py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 md:w-96 md:h-96 bg-gradient-to-br from-[#E8857A]/5 to-transparent rounded-full blur-3xl"></div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-6 md:mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#E8857A] to-[#D66B5F] rounded-2xl shadow-lg mb-4 md:mb-6">
            <Heart className="w-8 h-8 md:w-10 md:h-10 text-white" />
          </div>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6 px-2">
          Ready to Start Your Journey?
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed px-4">
          Join the Youngr community and discover how simple daily habits can transform how you look and feel.
        </p>
        <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-10 shadow-xl border border-[#F0EDE8] mb-8 md:mb-10 mx-2 sm:mx-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 text-left mb-8 md:mb-10">
            {checklistItems.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#E8F5E9] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-[#4A7C59]" />
                </div>
                <span className="text-gray-700 font-medium text-sm md:text-base">{item}</span>
              </div>
            ))}
          </div>
          <Link
            href="/onboarding"
            className="btn-primary inline-flex items-center gap-3 px-8 md:px-10 py-4 rounded-full text-white font-semibold text-base md:text-lg group"
          >
            <span>Start My Journey Today</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <p className="text-xs sm:text-sm text-gray-500 mt-4 md:mt-6 flex items-center justify-center gap-2">
            <span className="text-[#4A7C59]">✓</span> 7-day free trial • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
