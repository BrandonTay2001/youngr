import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "I've lost 15 pounds and my skin has never looked better. I feel 10 years younger!",
    name: "Margaret K.",
    age: 68,
    location: "London, United Kingdom",
    avatar: "👩‍🦳"
  },
  {
    quote: "The brain games are my favorite part. I feel sharper than I have in years!",
    name: "Linda P.",
    age: 63,
    location: "Miami, USA",
    avatar: "👩"
  },
  {
    quote: "Simple, easy to follow, and actually works. Already told my friends about it!",
    name: "Carol E.",
    age: 58,
    location: "Los Angeles, USA",
    avatar: "👩‍🦰"
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="testimonial-gradient py-16 md:py-24 px-4 sm:px-6 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12 md:mb-20">
          <span className="inline-block text-xs sm:text-sm font-semibold text-white/90 tracking-wider uppercase mb-3 md:mb-4">Success Stories</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 md:mb-6 px-2">
            Real Women, Real Results
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed px-4">
            Join over <u><b>10,000</b></u> women who are already transforming how they age.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((item, index) => (
            <div key={index} className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-xl">
              <div className="flex gap-1 mb-4 md:mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 fill-yellow-400 star-filled" />
                ))}
              </div>
              <p className="text-gray-700 mb-5 md:mb-7 leading-relaxed text-base md:text-lg">&ldquo;{item.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-[#FFE4DE] to-[#FFF0EB] rounded-full flex items-center justify-center text-xl md:text-2xl shadow-md shrink-0">
                  {item.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm md:text-base">{item.name}</p>
                  <p className="text-xs md:text-sm text-gray-500">Age {item.age} • {item.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
