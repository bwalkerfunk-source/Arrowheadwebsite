"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";

interface Review {
  name: string;
  stars: number;
  text: string;
}

const reviews: Review[] = [
  {
    name: "Rita C.",
    stars: 5,
    text: "The staff seems helpful. I understand everyone is short staff which limits their ability to get to patients once they ring for help. Thanks to each one for the care they give our loved ones while they are recuperating and away from their loved ones.",
  },
  {
    name: "Alexandra W.",
    stars: 5,
    text: "I would like to brag on one of your wound care nurses by the name of Summer. My mother was over there for about a month and she was a godsend to my family. I would just like to thank Summer for all of her hard work and dedication to making my mother comfortable and feel cared for.",
  },
  {
    name: "Fran A.",
    stars: 5,
    text: "It was my first visit to Arrowhead Post Acute Care to visit a friend. My first opinion of mine it was clean, the staff was friendly, and my friend seemed I guess about as happy as somebody in her position can be. She said the food was pretty good there too.",
  },
  {
    name: "C.D.",
    stars: 5,
    text: "I was involved in a pretty bad car accident. From nursing care to physical and occupational therapy, I learned everything I needed to be able to come home with minimal help. Can't thank them enough.",
  },
];

const GAP = 16; // px gap between cards

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-[#f5a623] text-[18px] leading-none">
          ★
        </span>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="h-full bg-[#f0f7fa] p-[30px] text-[#1e5f7a]">
      <div className="flex items-center gap-3 mb-3">
        <Image
          src="/images/google.png"
          alt="Google review"
          width={62}
          height={62}
          className="shrink-0"
        />
        <div>
          <StarRating count={review.stars} />
          <p className="text-[18px] font-bold text-[#1e5f7a] mt-1 leading-tight">
            {review.name}
          </p>
        </div>
      </div>
      <p className="text-[18px] font-normal leading-[26px] text-[#1e5f7a]">
        {review.text}
      </p>
    </div>
  );
}

export function ReviewsCarousel() {
  const [index, setIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Detect desktop breakpoint (≥768px)
  useEffect(() => {
    function checkBreakpoint() {
      setIsDesktop(window.innerWidth >= 768);
    }
    checkBreakpoint();
    window.addEventListener("resize", checkBreakpoint);
    return () => window.removeEventListener("resize", checkBreakpoint);
  }, []);

  const visibleCount = isDesktop ? 3 : 1;
  const maxIndex = reviews.length - visibleCount;

  // Clamp index when switching breakpoints
  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  const prevDisabled = index === 0;
  const nextDisabled = index >= maxIndex;

  function prev() {
    setIndex((i) => Math.max(0, i - 1));
  }

  function next() {
    setIndex((i) => Math.min(maxIndex, i + 1));
  }

  // Compute translateX from container width
  const getTranslate = useCallback((): string => {
    if (!containerRef.current) {
      // Fallback before mount
      return "translateX(0)";
    }
    const containerWidth = containerRef.current.offsetWidth;
    if (isDesktop) {
      // Card width = (containerWidth - (visibleCount-1)*GAP) / visibleCount
      const cardWidth = (containerWidth - (visibleCount - 1) * GAP) / visibleCount;
      const offset = index * (cardWidth + GAP);
      return `translateX(-${offset}px)`;
    } else {
      // Mobile: card is full container width, no gap affects translation
      const offset = index * (containerWidth + GAP);
      return `translateX(-${offset}px)`;
    }
  }, [index, isDesktop, visibleCount]);

  // Card width style
  const cardWidth = isDesktop
    ? `calc((100% - ${(visibleCount - 1) * GAP}px) / ${visibleCount})`
    : "100%";

  return (
    <section className="bg-white py-10">
      <div className="max-w-[1320px] mx-auto px-5">
        {/* Outer wrapper: overflow hidden, position relative for arrow buttons */}
        <div className="relative overflow-hidden" ref={containerRef}>
          {/* Track */}
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{
              gap: `${GAP}px`,
              transform: getTranslate(),
            }}
          >
            {reviews.map((review, i) => (
              <div
                key={i}
                className="shrink-0"
                style={{ width: cardWidth }}
              >
                <ReviewCard review={review} />
              </div>
            ))}
          </div>

          {/* Prev button */}
          <button
            type="button"
            onClick={prev}
            disabled={prevDisabled}
            aria-label="Previous reviews"
            className="absolute left-2 md:left-[-20px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1e5f7a] text-white flex items-center justify-center hover:opacity-80 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed z-10"
          >
            <span aria-hidden>&#8592;</span>
          </button>

          {/* Next button */}
          <button
            type="button"
            onClick={next}
            disabled={nextDisabled}
            aria-label="Next reviews"
            className="absolute right-2 md:right-[-20px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1e5f7a] text-white flex items-center justify-center hover:opacity-80 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed z-10"
          >
            <span aria-hidden>&#8594;</span>
          </button>
        </div>
      </div>
    </section>
  );
}
