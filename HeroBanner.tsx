import Image from "next/image";
import Link from "next/link";

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-[#f0f7fa] h-[700px] max-md:h-auto max-md:py-12">
      {/* Image wrap — desktop only, absolute positioned on the right */}
      <div className="hidden md:block absolute top-0 right-0 bottom-0 w-[64%]">
        <Image
          src="/images/Stillwater front entry.jpg"
          alt="Arrowhead Post Acute facility exterior"
          fill
          priority
          className="object-cover object-center"
          sizes="64vw"
        />
        {/* Gradient overlay: fades image into background color on the left */}
        <div className="absolute inset-y-0 left-0 w-[200px] bg-gradient-to-r from-[#f0f7fa] to-transparent" />
      </div>

      {/* Container */}
      <div className="relative z-[1] max-w-[1320px] mx-auto px-5 h-full flex items-center">
        {/* Content wrap */}
        <div className="flex flex-col gap-5 md:max-w-[36%] max-md:w-full">
          {/* Eyebrow */}
          <h2 className="text-[18px] font-bold text-[#1e5f7a] uppercase tracking-normal m-0">
            ARROWHEAD POST ACUTE
          </h2>

          {/* Headline */}
          <h1 className="text-[50px] font-bold text-[#1e5f7a] leading-[1] m-0">
            Skilled Nursing &amp; Rehabilitation Care in Jonesboro
          </h1>

          {/* Body text */}
          <p className="text-[18px] font-normal text-[#1e5f7a] leading-[26px] m-0">
            We&apos;re more than a skilled nursing home. Our experienced team delivers
            skilled nursing and rehabilitation care for those in{" "}
            <strong>Jonesboro, Georgia</strong>, providing a safe,
            welcoming environment with the comforts of home.
          </p>

          {/* CTA Button */}
          <div>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#1e5f7a] text-white text-[18px] font-bold uppercase rounded-[57px] pl-[24px] pr-[47px] pt-[12px] pb-[12px] hover:opacity-90 transition-opacity no-underline"
            >
              GET IN TOUCH →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
