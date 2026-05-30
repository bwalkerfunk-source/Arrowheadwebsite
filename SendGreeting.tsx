import Image from "next/image";
import Link from "next/link";

export function SendGreeting() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-[1320px] mx-auto px-5">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 text-left">
            <h2 className="text-[40px] font-bold text-[#1e5f7a] mb-4">
              Send a Greeting!
            </h2>
            <p className="text-[18px] leading-[26px] text-[#1e5f7a] mb-6">
              Ecards are a simple and thoughtful way to let your loved one(s) know
              you are thinking of them. Choose from our growing collection of Ecard
              designs, personalize it with a greeting, email it to us, and we will
              hand-deliver it to the patient of your choice.
            </p>
            <Link
              href="/send-a-greeting"
              className="bg-[#1e5f7a] text-white rounded-[57px] pl-6 pr-12 py-3 text-[18px] font-bold uppercase inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              SEND GREETING →
            </Link>
          </div>
          <div className="flex-1 relative h-[450px]">
            <Image
              src="/images/greeting-card-4.jpg"
              alt="Send a greeting card to a loved one"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
