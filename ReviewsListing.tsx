import Image from "next/image";
import Link from "next/link";

interface Review {
  name: string;
  stars: number;
  text: string;
  response: string;
}

const reviews: Review[] = [
  {
    name: "Paul Beaumont",
    stars: 1,
    text: "I'm a patient. I've had direct experience. I'm here for rehab and had 90 minutes of exposure to PT and OT in over one week. Nursing staff not much better. Several examples of medication requested taking several hours.",
    response:
      "We appreciate your honest feedback, as we are always looking for ways to improve. Thanks for bringing this matter to our attention. I have shared this with our management team.",
  },
  {
    name: "Joyce Willis-Pautz",
    stars: 1,
    text: "When my father was there, they wanted to DC him on a Friday although the place he was going to could not accept him til Monday. At their insistence we paid out of pocket for the weekend stay and then later learned that Medicare did cover his room and board for that time.",
    response: "Hello there, thank you; we appreciate your feedback!",
  },
  {
    name: "Laquisa Boyd",
    stars: 4,
    text: "Great facility and the staff was amazing!",
    response: "Thank you so much for the kind words!",
  },
  {
    name: "Charles Reynolds",
    stars: 4,
    text: "As a pastor, I have visited many facilities. My assessment of Arrowhead differs from some previous reviews I have read. The staff were extremely friendly and the place seems well-maintained.",
    response: "Thank you for taking the time to share your experience!",
  },
];

function StarRating({ stars }: { stars: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="text-[18px]"
          style={{ color: i <= stars ? "#f5a623" : "#ccc" }}
        >
          {i <= stars ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="border border-gray-200 p-6 bg-white">
      <div className="flex items-center gap-3 mb-3">
        <Image
          src="/images/review-module-icon-google.png"
          alt="Google review"
          width={32}
          height={32}
        />
        <div>
          <StarRating stars={review.stars} />
          <p className="font-bold text-[18px]">{review.name}</p>
        </div>
      </div>
      <p className="text-[18px] leading-[26px] mb-3">{review.text}</p>
      <div className="bg-[#f0f7fa] p-3">
        <p className="text-[11px] font-bold uppercase text-[#1e5f7a] mb-1">
          BUSINESS RESPONSE
        </p>
        <p className="text-[14px] leading-[20px] text-[#1e5f7a]">
          {review.response}
        </p>
      </div>
    </div>
  );
}

export function ReviewsListing() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-[1320px] mx-auto px-5">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="w-full md:w-[30%]">
            <h2 className="text-[48px] font-bold text-[#1e5f7a] mb-2">
              Reviews
            </h2>
            <div className="w-16 h-1 bg-[#4a8faa] mb-4" />
            <p className="text-[18px] text-[#1e5f7a] leading-[26px] mb-6">
              See all of the Arrowhead Post Acute reviews from our residents and
              their loved ones. Discover why so many individuals choose our
              skilled nursing facility for their care. View all of our reviews
              today!
            </p>
            <Link
              href="/reviews"
              className="border-2 border-[#1e5f7a] text-[#1e5f7a] bg-transparent rounded-[57px] px-6 py-[10px] text-[18px] font-bold uppercase inline-flex items-center gap-2 hover:bg-[#1e5f7a] hover:text-white transition-colors"
            >
              VIEW ALL REVIEWS →
            </Link>
          </div>
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviews.map((review) => (
                <ReviewCard key={review.name} review={review} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
