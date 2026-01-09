"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Target,
  Globe,
  Users,
  Lightbulb,
  Shield,
  Zap,
  Award,
  ArrowRight,
  Languages,
  CheckCircle,
} from "lucide-react";

const pillars = [
  {
    icon: Globe,
    title: "Digital Infrastructure",
    description: "High-speed internet and digital identity for every citizen as a core utility.",
  },
  {
    icon: Users,
    title: "Governance & Services",
    description: "Digital delivery of government services to citizens in real-time.",
  },
  {
    icon: Lightbulb,
    title: "Digital Empowerment",
    description: "Universal digital literacy and accessible digital resources.",
  },
];

const achievements = [
  { value: "1.3B+", label: "Aadhaar Enrolments" },
  { value: "500M+", label: "DigiLocker Users" },
  { value: "46B+", label: "UPI Transactions/Month" },
  { value: "4.5L", label: "Common Service Centers" },
];

const timeline = [
  { year: "2015", event: "Digital India Programme Launched" },
  { year: "2016", event: "UPI and Bharat Bill Pay Introduced" },
  { year: "2017", event: "BHIM App Launched for Digital Payments" },
  { year: "2019", event: "National Digital Health Mission Announced" },
  { year: "2021", event: "CoWIN Platform for Vaccination" },
  { year: "2023", event: "AI-Powered Multilingual Services" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-[#000080] to-[#1E3A8A] text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              About Digital India
            </h1>
            <p className="text-gray-300 max-w-3xl mx-auto text-lg">
              Transforming India into a digitally empowered society and knowledge 
              economy through technology-driven inclusive development.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-white to-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF9933]/10 rounded-full text-sm text-[#000080] mb-6">
                <Target className="w-4 h-4 text-[#FF9933]" />
                Our Vision
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#000080] mb-6">
                Power to Empower Every Citizen
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Digital India is a flagship programme of the Government of India with 
                a vision to transform India into a digitally empowered society and 
                knowledge economy. The initiative aims to ensure that government 
                services are made available to citizens electronically by improving 
                online infrastructure and increasing Internet connectivity.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our AI-powered multilingual translation platform is an extension of 
                this vision, ensuring that language is never a barrier to accessing 
                government services and information.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {achievements.map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-govt border border-gray-100 text-center"
                >
                  <p className="text-3xl font-bold text-[#FF9933]">{item.value}</p>
                  <p className="text-sm text-gray-600 mt-2">{item.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#000080] mb-4">
              Three Pillars of Digital India
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The programme is centered around three core pillars that drive India&apos;s 
              digital transformation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-govt hover:shadow-govt-lg transition-all border border-gray-100"
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#FF9933]/10 to-[#138808]/10 flex items-center justify-center mb-6">
                  <pillar.icon className="w-8 h-8 text-[#000080]" />
                </div>
                <h3 className="text-xl font-semibold text-[#000080] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-gray-600">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#000080] mb-4">
              AI-Powered Language Inclusion
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our advanced AI translation system ensures every citizen can access 
              government services in their preferred language.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              {[
                {
                  icon: Languages,
                  title: "13+ Regional Languages",
                  description: "Support for Hindi, Tamil, Telugu, Bengali, and more",
                },
                {
                  icon: Zap,
                  title: "Real-time Translation",
                  description: "Instant, accurate translations using AI technology",
                },
                {
                  icon: Shield,
                  title: "Secure & Private",
                  description: "Government-grade security for all translations",
                },
                {
                  icon: Award,
                  title: "Context-Aware",
                  description: "AI understands government terminology and context",
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#FF9933]/10 to-[#138808]/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-[#000080]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#000080] mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-[#000080] to-[#1E3A8A] rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Timeline</h3>
              <div className="space-y-4">
                {timeline.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-16 text-[#FF9933] font-bold">{item.year}</div>
                    <div className="flex-1 text-gray-300">{item.event}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-[#FFF9F5] to-[#F0FDF4]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#000080] mb-6">
              Experience the Power of AI Translation
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Try our multilingual translator and access government information 
              in your preferred language.
            </p>
            <Link
              href="/translator"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#138808] text-white font-semibold rounded-lg hover:bg-[#0f6606] transition-all shadow-lg shadow-[#138808]/20"
            >
              <Languages className="w-5 h-5" />
              Try the Translator
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
