import Link from "next/link";
import { BadgeCheck, Mail, ArrowRight, TrendingUp } from "lucide-react";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";

export default function Hero() {
  return (
    <section className="hero-gradient pt-28 sm:pt-32 md:pt-40 pb-16 md:pb-24 px-4 sm:px-6 relative">
      <div className="deco-circle deco-circle-1 hidden md:block"></div>
      <div className="max-w-7xl mx-auto relative">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          <div className="flex-1 max-w-2xl animate-fade-in-up w-full">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.15] mb-6 md:mb-8 text-center lg:text-left">
              Feel <span className="text-[#E8857A] italic">Younger</span>,<br />
              Look <span className="text-[#E8857A] italic">Radiant</span>,<br />
              Live <span className="text-[#E8857A] italic">Vibrantly</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 md:mb-10 leading-relaxed max-w-lg text-center lg:text-left">
              Personalized anti-aging plans for nutrition, skincare, exercises, and brain health—delivered straight to your inbox. Age <i className="text-[#E8857A] italic">gracefully</i> with <b className="text-[#E8857A]">Youngr</b>.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-8 md:mb-10 px-4 sm:px-0">
              <Link
                href="/onboarding"
                className="btn-primary px-8 md:px-10 py-4 rounded-full text-white font-semibold text-base md:text-lg flex items-center justify-center gap-3 group"
              >
                <span>Start My Journey</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="#how-it-works"
                className="btn-secondary px-8 md:px-10 py-4 rounded-full font-semibold text-base md:text-lg text-center"
              >
                Learn More
              </Link>
            </div>
            <div className="flex items-center justify-center lg:justify-start gap-6 md:gap-8 text-xs sm:text-sm text-gray-500 flex-wrap">
              <div className="flex items-center gap-2 md:gap-2.5">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#E8F5E9] flex items-center justify-center">
                  <BadgeCheck className="w-4 h-4 md:w-5 md:h-5 text-[#4A7C59]" />
                </div>
                <span className="font-medium">Science-backed</span>
              </div>
              <div className="flex items-center gap-2 md:gap-2.5">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#FFE4DE] flex items-center justify-center">
                  <Mail className="w-4 h-4 md:w-5 md:h-5 text-[#E8857A]" />
                </div>
                <span className="font-medium">Personalized daily plans</span>
              </div>
            </div>
          </div>
          <div className="flex-1 relative animate-fade-in-up animate-delay-200 w-full max-w-md lg:max-w-none">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#E8857A]/20 to-[#D66B5F]/10 rounded-[20px] md:rounded-[32px] blur-2xl md:blur-3xl"></div>
              <div className="relative rounded-[20px] md:rounded-[32px] overflow-hidden shadow-2xl border-4 md:border-8 border-white">
                <BeforeAfterSlider
                  beforeImage="/hero-woman-older.jpg"
                  afterImage="/hero-woman.jpg"
                  beforeAlt="Woman looking visibly older"
                  afterAlt="Radiant woman in her 50s smiling"
                  width={520}
                  height={520}
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-4 -left-2 sm:-bottom-6 sm:-left-6 bg-white rounded-xl md:rounded-2xl p-3 md:p-5 shadow-lg md:shadow-xl border border-[#F0EDE8] animate-fade-in-up animate-delay-400 max-w-[180px] sm:max-w-none">
                <div className="flex items-center gap-2 md:gap-4">
                  <div className="w-10 h-10 md:w-14 md:h-14 bg-gradient-to-br from-[#FFE4DE] to-[#FFF0EB] rounded-lg md:rounded-xl flex items-center justify-center shadow-inner shrink-0">
                    <TrendingUp className="w-5 h-5 md:w-7 md:h-7 text-[#E8857A]" />
                  </div>
                  <div>
                    <p className="text-xl md:text-3xl font-bold text-gray-900">10,000+</p>
                    <p className="text-xs md:text-sm text-gray-500 font-medium">Happy members</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
