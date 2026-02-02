interface University {
  name: string;
  src: string;
}

const universities: University[] = [
  { name: "Harvard", src: "/harvard.png" },
  { name: "Stanford", src: "/stanford.png" },
  { name: "Northwestern", src: "/northwestern.png" },
  { name: "UCLA", src: "/ucla.png" },
  { name: "University of Tokyo", src: "/utokyo.png" },
  { name: "University of Washington", src: "/uw.png" },
  { name: "National University of Singapore", src: "/nus.png" },
  { name: "University College London", src: "/ucl.svg" },
];

export default function UniversityMarquee() {
  return (
    <div className="overflow-hidden">
      <div className="flex marquee-track">
        {[...Array(3)].map((_, setIndex) => (
          <div
            key={setIndex}
            className="flex items-center gap-12 px-6 marquee-content"
            aria-hidden={setIndex !== 0}
          >
            {universities.map((uni) => (
              <img
                key={uni.name}
                src={uni.src}
                alt={uni.name}
                className="h-8 md:h-10"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
