import Link from "next/link";
import { Globe, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/translator", label: "AI Translator" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const govtLinks = [
  { href: "https://www.india.gov.in", label: "India.gov.in" },
  { href: "https://www.digitalindia.gov.in", label: "Digital India" },
  { href: "https://www.meity.gov.in", label: "MeitY" },
  { href: "https://www.mygov.in", label: "MyGov" },
];

const languages = [
  "Hindi", "Tamil", "Telugu", "Kannada", "Malayalam",
  "Marathi", "Gujarati", "Bengali", "Punjabi", "Odia", "Urdu", "Assamese"
];

export function Footer() {
  return (
    <footer className="bg-[#000080] text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <div className="w-6 h-6 rounded-full border-2 border-[#06038D] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-[#06038D] rounded-full" />
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg">Digital India</h3>
                <p className="text-[10px] text-[#FF9933] font-medium">Power to Empower</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              Empowering India through digital language inclusion. Access government services 
              and information in your own regional language.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-[#FF9933] mb-4 flex items-center gap-2">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-300 hover:text-[#FF9933] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#FF9933] mb-4 flex items-center gap-2">
              <ExternalLink className="w-4 h-4" />
              Government Links
            </h4>
            <ul className="space-y-2">
              {govtLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-300 hover:text-[#FF9933] transition-colors flex items-center gap-1"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#FF9933] mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Supported Languages
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {languages.map((lang) => (
                <span
                  key={lang}
                  className="text-xs bg-[#1E3A8A] px-2 py-1 rounded-full text-gray-200"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#1E3A8A]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <Link href="/privacy" className="hover:text-[#FF9933] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#FF9933] transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/accessibility" className="hover:text-[#FF9933] transition-colors">
                Accessibility Statement
              </Link>
            </div>
            <p className="text-center">
              © {new Date().getFullYear()} Digital India. All rights reserved.
            </p>
          </div>
          <p className="mt-4 text-xs text-center text-gray-500">
            This is a demonstration portal showcasing AI-powered multilingual translation capabilities. 
            Not affiliated with the official Digital India programme.
          </p>
        </div>
      </div>
      
      <div className="bg-gradient-to-r from-[#138808] via-white to-[#FF9933] h-1" />
    </footer>
  );
}
