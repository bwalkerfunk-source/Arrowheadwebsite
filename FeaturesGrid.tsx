import Image from "next/image";
import Link from "next/link";

const features = [
  {
    image: "/images/patewood-1200x800-4.jpg",
    title: "Convenient Location",
    text: "We are conveniently located next to SpareTime Entertainment Center. We are also within a mile of Arrowhead Hospital and St. Francis Eastside hospital.",
  },
  {
    image: "/images/patewood-1200x800-12.jpg",
    title: "24/7 Nursing Care",
    text: "At Arrowhead Post Acute, we believe in patient-centered care. That's why we ensure licensed nurses are available 24 hours a day, seven days a week.",
  },
  {
    image: "/images/patewood-300x200-1.jpg",
    title: "Expansive Rehab Gym",
    text: "Your successful recovery and quick return home begins in our expansive, state-of-the-art rehab gym under the guidance of licensed experts.",
  },
  {
    image: "/images/patewood-300x200-21.jpg",
    title: "Spacious Common Areas & Courtyards",
    text: "Patients and family enjoy visiting and resting in our beautiful courtyards and lobby.",
  },
];

export function FeaturesGrid() {
  return (
    <section className="bg-[#f0f7fa] py-20">
      <div className="max-w-[1320px] mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col text-center">
              <div className="relative w-full h-[220px] mb-4">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-[22px] font-bold text-[#1e5f7a] mb-3">
                {feature.title}
              </h3>
              <p className="text-[18px] text-[#1e5f7a] leading-[26px]">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
