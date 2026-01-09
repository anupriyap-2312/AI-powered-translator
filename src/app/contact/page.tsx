"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  Globe,
  MessageSquare,
  Loader2,
  CheckCircle,
} from "lucide-react";
import { toast } from "sonner";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "support@digitalindia.gov.in",
    description: "For general inquiries",
  },
  {
    icon: Phone,
    title: "Helpline",
    value: "1800-111-555",
    description: "Toll-free (24x7)",
  },
  {
    icon: MapPin,
    title: "Address",
    value: "Electronics Niketan, CGO Complex",
    description: "New Delhi - 110003",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "Mon - Sat: 9:00 AM - 6:00 PM",
    description: "Online support 24x7",
  },
];

const faqs = [
  {
    question: "How accurate is the AI translation?",
    answer: "Our AI translation achieves 90%+ accuracy for most Indian languages, with continuous improvements through machine learning.",
  },
  {
    question: "Which languages are supported?",
    answer: "We support 13+ Indian languages including Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi, Gujarati, Bengali, Punjabi, Odia, Urdu, and Assamese.",
  },
  {
    question: "Is the service free to use?",
    answer: "Yes, the translation service is completely free for all Indian citizens as part of the Digital India initiative.",
  },
  {
    question: "How can I report translation errors?",
    answer: "You can report errors through the feedback form below or email us directly. Your feedback helps improve our AI.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    toast.success("Message sent successfully!");

    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-[#000080] to-[#1E3A8A] text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Have questions or feedback? We&apos;re here to help. Reach out to us 
              through any of the channels below.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-white to-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-govt hover:shadow-govt-lg transition-all border border-gray-100"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#FF9933]/10 to-[#138808]/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-[#000080]" />
                </div>
                <h3 className="font-semibold text-[#000080] mb-1">{item.title}</h3>
                <p className="text-[#FF9933] font-medium">{item.value}</p>
                <p className="text-sm text-gray-500 mt-1">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF9933]/10 rounded-full text-sm text-[#000080] mb-6">
                <MessageSquare className="w-4 h-4 text-[#FF9933]" />
                Send us a Message
              </div>
              <h2 className="text-3xl font-bold text-[#000080] mb-6">
                Get in Touch
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF9933]/50 focus:border-[#FF9933]"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF9933]/50 focus:border-[#FF9933]"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF9933]/50 focus:border-[#FF9933]"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-[#FF9933]/50 focus:border-[#FF9933]"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#138808] text-white font-semibold rounded-xl hover:bg-[#0f6606] disabled:opacity-50 transition-all shadow-lg shadow-[#138808]/20"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : submitted ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#138808]/10 rounded-full text-sm text-[#000080] mb-6">
                <Globe className="w-4 h-4 text-[#138808]" />
                Frequently Asked Questions
              </div>
              <h2 className="text-3xl font-bold text-[#000080] mb-6">FAQs</h2>

              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="bg-white p-6 rounded-xl shadow-govt border border-gray-100"
                  >
                    <h3 className="font-semibold text-[#000080] mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-gray-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#000080]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-white mb-2">
                Need Immediate Assistance?
              </h3>
              <p className="text-gray-300">
                Call our 24x7 helpline for instant support
              </p>
            </div>
            <a
              href="tel:1800111555"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#FF9933] text-white font-semibold rounded-lg hover:bg-[#e68a2e] transition-all"
            >
              <Phone className="w-5 h-5" />
              1800-111-555
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
