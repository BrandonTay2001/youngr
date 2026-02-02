import Image from "next/image";
import Link from "next/link";

const productLinks = [
  { href: "#how-it-works", text: "How it Works" },
  { href: "#features", text: "Features" },
  { href: "#reviews", text: "Reviews" },
  { href: "/onboarding", text: "Start Free" }
];

const companyLinks = [
  { href: "/about", text: "About Us" },
  { href: "/contact", text: "Contact" },
  { href: "/faq", text: "FAQs" },
  { href: "/support", text: "Support" }
];

const legalLinks = ["About", "Privacy", "Terms"];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 md:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          <div className="md:col-span-2">
            <Image src="/logo.png" alt="Youngr" width={110} height={36} className="mb-4 md:mb-5 brightness-0 invert w-[90px]" />
            <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-md">
              A complete approach to aging gracefully with daily wellness guidance personalized just for you.
            </p>
            <div className="flex gap-4 mt-4 md:mt-6">
              {legalLinks.map((item) => (
                <Link key={item} href={`/${item.toLowerCase()}`} className="text-xs sm:text-sm text-gray-400 hover:text-white transition-colors duration-300">
                  {item}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4 md:mb-5 text-base md:text-lg">Product</h4>
            <ul className="space-y-3 md:space-y-4 text-gray-400">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white transition-colors duration-300 text-sm md:text-base">
                    {link.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 md:mb-5 text-base md:text-lg">Company</h4>
            <ul className="space-y-3 md:space-y-4 text-gray-400">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white transition-colors duration-300 text-sm md:text-base">
                    {link.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4">
          <p className="text-xs md:text-sm text-gray-500">© {new Date().getFullYear()} Youngr. All rights reserved.</p>
          <div className="flex gap-4 md:gap-6 text-xs md:text-sm text-gray-500">
            <Link href="/privacy" className="hover:text-white transition-colors duration-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors duration-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
