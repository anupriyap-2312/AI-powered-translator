"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Languages,
  ArrowRight,
  Globe,
  Users,
  Shield,
  Smartphone,
  Building2,
  FileText,
  Landmark,
  Heart,
  GraduationCap,
  Briefcase,
  Zap,
  CheckCircle,
} from "lucide-react";

const languages = [
  { name: "Hindi", native: "हिन्दी" },
  { name: "Tamil", native: "தமிழ்" },
  { name: "Telugu", native: "తెలుగు" },
  { name: "Kannada", native: "ಕನ್ನಡ" },
  { name: "Malayalam", native: "മലയാളം" },
  { name: "Marathi", native: "मराठी" },
  { name: "Gujarati", native: "ગુજરાતી" },
  { name: "Bengali", native: "বাংলা" },
  { name: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { name: "Odia", native: "ଓଡ଼ିଆ" },
  { name: "Urdu", native: "اردو" },
  { name: "Assamese", native: "অসমীয়া" },
];

const features = [
  {
    icon: Languages,
    title: "AI-Powered Translation",
    description: "Advanced machine translation for accurate, context-aware translations in 13+ Indian languages.",
  },
  {
    icon: Globe,
    title: "Universal Access",
    description: "Breaking language barriers to make government services accessible to every citizen.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Government-grade security ensuring your data privacy and service reliability.",
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description: "Fully responsive design optimized for smartphones, tablets, and desktop devices.",
  },
];

const services = [
  { icon: Landmark, title: "Banking Services", href: "/services" },
  { icon: FileText, title: "Document Services", href: "/services" },
  { icon: GraduationCap, title: "Education", href: "/services" },
  { icon: Heart, title: "Healthcare", href: "/services" },
  { icon: Briefcase, title: "Employment", href: "/services" },
  { icon: Building2, title: "Housing", href: "/services" },
];

const stats = [
  { value: "13+", label: "Languages Supported" },
  { value: "100M+", label: "Citizens Reached" },
  { value: "500+", label: "Services Available" },
  { value: "24/7", label: "Availability" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF9F5] via-white to-[#F0FDF4]">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#FF9933]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#138808]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF9933]/10 border border-[#FF9933]/20 rounded-full text-sm text-[#000080] mb-6">
                <Zap className="w-4 h-4 text-[#FF9933]" />
                AI-Powered Government Portal
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#000080] leading-tight mb-6">
                Empowering India Through{" "}
                <span className="text-gradient-tricolor">Digital Language</span>{" "}
                Inclusion
              </h1>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Access government services and information in your own regional language. 
                Our AI-powered translation ensures every citizen can understand and benefit 
                from Digital India initiatives.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/translator"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#138808] text-white font-semibold rounded-lg hover:bg-[#0f6606] transition-all shadow-lg shadow-[#138808]/20"
                >
                  <Languages className="w-5 h-5" />
                  Translate Now
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#000080] font-semibold rounded-lg border-2 border-[#000080] hover:bg-[#000080] hover:text-white transition-all"
                >
                  Explore Services
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              <div className="flex items-center gap-6 mt-8 pt-8 border-t border-gray-200">
                {stats.slice(0, 2).map((stat, index) => (
                  <div key={index}>
                    <p className="text-3xl font-bold text-[#FF9933]">{stat.value}</p>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl shadow-govt-lg p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-[#FF9933]/10 flex items-center justify-center">
                    <Languages className="w-5 h-5 text-[#FF9933]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#000080]">Supported Languages</h3>
                    <p className="text-xs text-gray-500">Click any language to translate</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {languages.map((lang, index) => (
                    <Link
                      key={lang.name}
                      href="/translator"
                      className="group p-3 rounded-lg bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:border-[#FF9933]/40 hover:shadow-md transition-all"
                    >
                      <p className="text-sm font-medium text-[#000080] group-hover:text-[#138808]">
                        {lang.name}
                      </p>
                      <p className="text-lg font-semibold text-[#FF9933]">{lang.native}</p>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="absolute -z-10 -inset-4 bg-gradient-to-br from-[#FF9933]/5 via-transparent to-[#138808]/5 rounded-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#000080]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl font-bold text-[#FF9933]">{stat.value}</p>
                <p className="text-sm text-gray-300 mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-white to-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#000080] mb-4">
              About Digital India Mission
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The Digital India programme is a flagship programme of the Government of India 
              with a vision to transform India into a digitally empowered society and knowledge economy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-govt hover:shadow-govt-lg transition-all border border-gray-100"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#FF9933]/10 to-[#138808]/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-[#000080]" />
                </div>
                <h3 className="font-semibold text-[#000080] mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#000080] mb-4">
              Why Multilingual Access Matters
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              India is home to 22 officially recognized languages and hundreds of dialects. 
              Language should never be a barrier to accessing government services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              {[
                "68% of Indians prefer accessing content in their regional language",
                "Rural citizens face significant language barriers in digital services",
                "AI translation ensures accurate, context-aware government communications",
                "Equal access to information regardless of linguistic background",
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="w-6 h-6 text-[#138808] flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">{item}</p>
                </motion.div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-[#FFF9F5] to-[#F0FDF4] rounded-2xl p-8 border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-[#000080] flex items-center justify-center">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#000080]">Benefits for Citizens</h3>
                  <p className="text-sm text-gray-500">Rural & Urban India</p>
                </div>
              </div>
              <ul className="space-y-3">
                {[
                  "Access government schemes in mother tongue",
                  "Submit applications without language barriers",
                  "Understand legal documents clearly",
                  "Connect with support in preferred language",
                ].map((benefit, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 rounded-full bg-[#FF9933]" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#000080] mb-4">
              Government Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Access essential government services translated into your preferred language.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  href={service.href}
                  className="flex flex-col items-center p-6 bg-white rounded-xl shadow-govt hover:shadow-govt-lg transition-all border border-gray-100 hover:border-[#FF9933]/40 group"
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FF9933]/10 to-[#138808]/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <service.icon className="w-7 h-7 text-[#000080]" />
                  </div>
                  <p className="text-sm font-medium text-[#000080] text-center">{service.title}</p>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[#138808] font-semibold hover:text-[#0f6606] transition-colors"
            >
              View All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#000080] to-[#1E3A8A]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Experience AI Translation?
            </h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Try our AI-powered translator now. Translate any government content into your 
              preferred Indian language instantly.
            </p>
            <Link
              href="/translator"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#FF9933] text-white font-semibold rounded-lg hover:bg-[#e68a2e] transition-all shadow-lg"
            >
              <Languages className="w-5 h-5" />
              Start Translating Now
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
