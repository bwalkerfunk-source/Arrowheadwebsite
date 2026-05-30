import Link from "next/link";

const informationLinks = [
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "#contact" },
];

const companyLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

export function Footer() {
  return (
    <footer className="bg-[#1e5f7a] text-white py-16">
      <div className="max-w-[1320px] mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Contact Us */}
          <div>
            <p className="text-white font-bold text-[18px] mb-3">Contact Us</p>
            <p className="text-white text-[18px]">Arrowhead Post Acute</p>
            <p className="text-white text-[18px]">239 Arrowhead Blvd</p>
            <p className="text-white text-[18px]">Jonesboro, GA 30236</p>
            <p className="text-white text-[18px] mt-3">
              Front Desk: (770) 478-3013
            </p>
            <p className="text-white text-[18px]">
              Admissions: (770) 478-3013
            </p>
          </div>

          {/* Column 2: Information */}
          <div>
            <p className="text-white font-bold text-[18px] mb-3">
              Information
            </p>
            <ul className="flex flex-col gap-2">
              {informationLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white text-[18px] hover:opacity-70 no-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <p className="text-white font-bold text-[18px] mb-3">Company</p>
            <ul className="flex flex-col gap-2">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white text-[18px] hover:opacity-70 no-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <p className="text-white font-bold text-[18px] mb-3">
              Connect with us!
            </p>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white text-[18px] hover:opacity-70 no-underline"
                >
                  Facebook
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.google.com/maps/place/239+Arrowhead+Blvd,+Jonesboro,+GA+30236/@33.5773138,-84.3830427,17z/data=!3m1!4b1!4m6!3m5!1s0x88f4fb88532818e3:0x8fe0b83eed333b9e!8m2!3d33.5773138!4d-84.3830427!16s%2Fg%2F11b8v43tjq?entry=ttu&g_ep=EgoyMDI2MDUyNy4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white text-[18px] hover:opacity-70 no-underline"
                >
                  Review us on Google
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
