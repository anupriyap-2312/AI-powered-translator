"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Languages,
  FileText,
  Landmark,
  GraduationCap,
  Heart,
  Briefcase,
  Building2,
  Car,
  Wallet,
  Users,
  Shield,
  ArrowRight,
  Loader2,
  Copy,
  Check,
} from "lucide-react";
import { toast } from "sonner";

const services = [
  {
    icon: Landmark,
    title: "Banking Services",
    description: "Jan Dhan Yojana, Direct Benefit Transfer, Mudra Loan",
    color: "#FF9933",
  },
  {
    icon: FileText,
    title: "Document Services",
    description: "Aadhaar, PAN Card, Passport, Driving License",
    color: "#138808",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "Scholarships, Digital Locker, Skill India",
    color: "#000080",
  },
  {
    icon: Heart,
    title: "Healthcare",
    description: "Ayushman Bharat, PM-JAY, CoWIN Vaccination",
    color: "#DC2626",
  },
  {
    icon: Briefcase,
    title: "Employment",
    description: "MGNREGA, Employment Exchange, Skill Certification",
    color: "#7C3AED",
  },
  {
    icon: Building2,
    title: "Housing",
    description: "PM Awas Yojana, RERA Registration, Property Tax",
    color: "#0891B2",
  },
  {
    icon: Car,
    title: "Transport",
    description: "Vehicle Registration, License Renewal, e-Challan",
    color: "#CA8A04",
  },
  {
    icon: Wallet,
    title: "Pension & Insurance",
    description: "Atal Pension, PM Jeevan Jyoti, PM Suraksha Bima",
    color: "#059669",
  },
];

const demoScheme = {
  title: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
  subtitle: "Direct Income Support for Farmers",
  content: `
**About the Scheme:**
PM-KISAN is a Central Sector scheme with 100% funding from Government of India. Under this scheme, income support of Rs. 6000/- per year is provided to all landholding farmer families in the country.

**Eligibility:**
- All land-holding farmer families with cultivable land
- Subject to certain exclusions related to higher income status

**Benefits:**
- Rs. 6,000/- per year in three equal installments of Rs. 2,000/- each
- Amount transferred directly to bank account through Direct Benefit Transfer (DBT)

**How to Apply:**
1. Visit the official PM-KISAN portal (pmkisan.gov.in)
2. Click on "New Farmer Registration"
3. Enter your Aadhaar number and mobile number
4. Fill in land details and bank account information
5. Submit the application and note down the registration number

**Documents Required:**
- Aadhaar Card
- Land Ownership Documents
- Bank Account Details (for DBT)
- Mobile Number linked to Aadhaar
  `.trim(),
};

const languages = [
  { id: "hindi", name: "Hindi", native: "हिन्दी" },
  { id: "tamil", name: "Tamil", native: "தமிழ்" },
  { id: "telugu", name: "Telugu", native: "తెలుగు" },
  { id: "bengali", name: "Bengali", native: "বাংলা" },
  { id: "marathi", name: "Marathi", native: "मराठी" },
  { id: "gujarati", name: "Gujarati", native: "ગુજરાતી" },
];

export default function ServicesPage() {
  const [selectedLang, setSelectedLang] = useState<string | null>(null);
  const [translation, setTranslation] = useState<string>("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleTranslate = async (langId: string) => {
    setSelectedLang(langId);
    setIsTranslating(true);

    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: demoScheme.content,
          targetLanguages: [langId],
          sourceLanguage: "english",
        }),
      });

      const data = await response.json();

      if (data.success) {
        setTranslation(data.translations[langId]);
        toast.success(`Translated to ${languages.find((l) => l.id === langId)?.name}`);
      } else {
        toast.error("Translation failed");
      }
    } catch {
      toast.error("Failed to translate");
    } finally {
      setIsTranslating(false);
    }
  };

  const copyTranslation = async () => {
    await navigator.clipboard.writeText(translation);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-[#000080] to-[#1E3A8A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Government Services
            </h1>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Access essential government services with multilingual support.
              Translate any service information into your preferred regional language.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-white to-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-[#000080] mb-8 text-center">
            Available Services
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white p-6 rounded-xl shadow-govt hover:shadow-govt-lg transition-all border border-gray-100 group cursor-pointer"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${service.color}15` }}
                >
                  <service.icon
                    className="w-7 h-7"
                    style={{ color: service.color }}
                  />
                </div>
                <h3 className="font-semibold text-[#000080] mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F8F9FA]">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF9933]/10 rounded-full text-sm text-[#000080] mb-4">
              <Languages className="w-4 h-4 text-[#FF9933]" />
              Demo: Embedded Translation
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#000080] mb-2">
              Government Scheme with Translation
            </h2>
            <p className="text-gray-600">
              See how government scheme content can be translated into regional languages
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-govt-lg overflow-hidden">
            <div className="bg-gradient-to-r from-[#FF9933] via-[#FF9933] to-[#FF9933] p-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {demoScheme.title}
                  </h3>
                  <p className="text-white/80">{demoScheme.subtitle}</p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-[#000080] flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#138808]" />
                  Scheme Information
                </h4>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">Translate to:</span>
                  <div className="flex gap-1">
                    {languages.map((lang) => (
                      <button
                        key={lang.id}
                        onClick={() => handleTranslate(lang.id)}
                        disabled={isTranslating}
                        className={`px-3 py-1.5 text-xs rounded-full transition-all ${
                          selectedLang === lang.id
                            ? "bg-[#FF9933] text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {lang.native}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {isTranslating ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-[#FF9933]" />
                  <span className="ml-3 text-gray-600">Translating...</span>
                </div>
              ) : translation && selectedLang ? (
                <div className="bg-gradient-to-br from-[#FFF9F5] to-white rounded-xl p-6 border border-[#FF9933]/20">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-[#000080]">
                        {languages.find((l) => l.id === selectedLang)?.name}
                      </span>
                      <span className="text-lg font-semibold text-[#FF9933]">
                        {languages.find((l) => l.id === selectedLang)?.native}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={copyTranslation}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs bg-[#000080]/10 text-[#000080] rounded-full hover:bg-[#000080]/20 transition-colors"
                      >
                        {copied ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        {copied ? "Copied" : "Copy"}
                      </button>
                      <button
                        onClick={() => {
                          setSelectedLang(null);
                          setTranslation("");
                        }}
                        className="px-3 py-1.5 text-xs bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
                      >
                        Show English
                      </button>
                    </div>
                  </div>
                  <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap">
                    {translation}
                  </div>
                </div>
              ) : (
                <div className="prose prose-sm max-w-none text-gray-700">
                  <div className="whitespace-pre-wrap">{demoScheme.content}</div>
                </div>
              )}
            </div>

            <div className="border-t border-gray-100 p-6 bg-gray-50">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-600">
                  Want to translate other government content?
                </p>
                <Link
                  href="/translator"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#138808] text-white font-semibold rounded-lg hover:bg-[#0f6606] transition-all"
                >
                  <Languages className="w-5 h-5" />
                  Open Full Translator
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
