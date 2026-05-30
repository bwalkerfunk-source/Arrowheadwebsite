import Image from "next/image";
import Link from "next/link";

export function MedicareRatings() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-[1320px] mx-auto px-5">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 text-left">
            <h2 className="text-[40px] font-bold text-[#1e5f7a] leading-tight mb-5">
              Proud Recipient of High Ratings from Medicare
            </h2>
            <p className="text-[18px] text-[#1e5f7a] leading-[26px] mb-6">
              We are proud to announce that we&apos;ve been recognized by the Centers
              for Medicaid and Medicare Services (CMS) as a Four-Star Overall and
              Five-Star Quality Measures facility. Nursing homes are rated from 1-5
              stars based on health inspections, staffing, and quality measures.
              According to CMS, a rating of five stars means that quality is
              &ldquo;much above average.&rdquo;
            </p>
            <Link
              href="https://www.medicare.gov"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1e5f7a] text-white rounded-[57px] pl-6 pr-12 py-3 text-[18px] font-bold uppercase inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              LEARN MORE AT MEDICARE.GOV →
            </Link>
          </div>
          <div className="flex gap-8 items-center justify-center flex-1">
            <Image
              src="/images/CMS-2026-4-star-overall-ratings.png"
              alt="CMS 4-Star Overall Ratings Badge"
              width={280}
              height={280}
              className="object-contain"
            />
            <Image
              src="/images/CMS-2026-5-star-QM-ratings.png"
              alt="CMS 5-Star Quality Measures Ratings Badge"
              width={280}
              height={280}
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
