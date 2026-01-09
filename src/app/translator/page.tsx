"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Languages,
  Copy,
  Check,
  Download,
  Loader2,
  Sparkles,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";

const languages = [
  { id: "hindi", name: "Hindi", native: "हिन्दी" },
  { id: "tamil", name: "Tamil", native: "தமிழ்" },
  { id: "telugu", name: "Telugu", native: "తెలుగు" },
  { id: "kannada", name: "Kannada", native: "ಕನ್ನಡ" },
  { id: "malayalam", name: "Malayalam", native: "മലയാളം" },
  { id: "marathi", name: "Marathi", native: "मराठी" },
  { id: "gujarati", name: "Gujarati", native: "ગુજરાતી" },
  { id: "bengali", name: "Bengali", native: "বাংলা" },
  { id: "punjabi", name: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { id: "odia", name: "Odia", native: "ଓଡ଼ିଆ" },
  { id: "urdu", name: "Urdu", native: "اردو" },
  { id: "assamese", name: "Assamese", native: "অসমীয়া" },
];

const sampleTexts = [
  "The Pradhan Mantri Jan Dhan Yojana is a national mission for financial inclusion to ensure access to financial services.",
  "Apply for Aadhaar Card online through the official UIDAI portal. Documents required: Proof of Identity and Address.",
  "The Right to Information Act empowers citizens to request information from public authorities.",
  "Register for PM-KISAN scheme to receive direct income support of Rs. 6000 per year in three installments.",
];

export default function TranslatorPage() {
  const [inputText, setInputText] = useState("");
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [translations, setTranslations] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [copiedLang, setCopiedLang] = useState<string | null>(null);

  const toggleLanguage = (langId: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(langId)
        ? prev.filter((l) => l !== langId)
        : [...prev, langId]
    );
  };

  const selectAllLanguages = () => {
    setSelectedLanguages(languages.map((l) => l.id));
  };

  const clearSelection = () => {
    setSelectedLanguages([]);
    setTranslations({});
  };

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      toast.error("Please enter text to translate");
      return;
    }
    if (selectedLanguages.length === 0) {
      toast.error("Please select at least one language");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: inputText,
          targetLanguages: selectedLanguages,
          sourceLanguage: "english",
        }),
      });

      const data = await response.json();

      if (data.success) {
        setTranslations(data.translations);
        toast.success("Translation completed!");
      } else {
        toast.error(data.error || "Translation failed");
      }
    } catch {
      toast.error("Failed to translate. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async (text: string, langId: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedLang(langId);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedLang(null), 2000);
  };

  const downloadAllTranslations = () => {
    let content = `Original (English):\n${inputText}\n\n`;
    content += "=".repeat(50) + "\n\n";

    Object.entries(translations).forEach(([langId, text]) => {
      const lang = languages.find((l) => l.id === langId);
      content += `${lang?.name} (${lang?.native}):\n${text}\n\n`;
    });

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "translations.txt";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded translations!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF9F5] to-white">
      <section className="bg-gradient-to-br from-[#000080] to-[#1E3A8A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm mb-6">
              <Sparkles className="w-4 h-4 text-[#FF9933]" />
              AI-Powered Translation Engine
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Multilingual AI Translator
            </h1>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Translate government content instantly into 12+ Indian regional
              languages. Powered by advanced AI for accurate, context-aware
              translations.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl shadow-govt p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-[#000080] flex items-center gap-2">
                  <Languages className="w-5 h-5 text-[#FF9933]" />
                  Enter Text (English)
                </h2>
                <span className="text-sm text-gray-500">
                  {inputText.length} characters
                </span>
              </div>

              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter government content, scheme details, or any text to translate..."
                className="w-full h-48 p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-[#FF9933]/50 focus:border-[#FF9933] text-gray-700"
              />

              <div className="mt-4">
                <p className="text-sm text-gray-500 mb-2">Quick samples:</p>
                <div className="flex flex-wrap gap-2">
                  {sampleTexts.map((sample, index) => (
                    <button
                      key={index}
                      onClick={() => setInputText(sample)}
                      className="text-xs px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full hover:bg-[#FF9933]/10 hover:text-[#000080] transition-colors"
                    >
                      Sample {index + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-govt p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-[#000080]">
                  Select Target Languages
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={selectAllLanguages}
                    className="text-xs px-3 py-1.5 bg-[#138808]/10 text-[#138808] rounded-full hover:bg-[#138808]/20 transition-colors"
                  >
                    Select All
                  </button>
                  <button
                    onClick={clearSelection}
                    className="text-xs px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
                  >
                    Clear
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => toggleLanguage(lang.id)}
                    className={`p-3 rounded-xl border-2 transition-all text-left ${
                      selectedLanguages.includes(lang.id)
                        ? "border-[#FF9933] bg-[#FF9933]/5"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <p
                      className={`text-sm font-medium ${
                        selectedLanguages.includes(lang.id)
                          ? "text-[#000080]"
                          : "text-gray-700"
                      }`}
                    >
                      {lang.name}
                    </p>
                    <p className="text-lg font-semibold text-[#FF9933]">
                      {lang.native}
                    </p>
                  </button>
                ))}
              </div>

              <button
                onClick={handleTranslate}
                disabled={isLoading || !inputText.trim() || selectedLanguages.length === 0}
                className="w-full mt-6 flex items-center justify-center gap-2 px-6 py-4 bg-[#138808] text-white font-semibold rounded-xl hover:bg-[#0f6606] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-[#138808]/20"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Translating...
                  </>
                ) : (
                  <>
                    <Languages className="w-5 h-5" />
                    Translate to {selectedLanguages.length} Language
                    {selectedLanguages.length !== 1 ? "s" : ""}
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl shadow-govt p-6 border border-gray-100 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-[#000080]">
                  Translations
                </h2>
                {Object.keys(translations).length > 0 && (
                  <div className="flex gap-2">
                    <button
                      onClick={downloadAllTranslations}
                      className="flex items-center gap-1 text-xs px-3 py-1.5 bg-[#000080]/10 text-[#000080] rounded-full hover:bg-[#000080]/20 transition-colors"
                    >
                      <Download className="w-3 h-3" />
                      Download All
                    </button>
                    <button
                      onClick={() => {
                        setTranslations({});
                      }}
                      className="flex items-center gap-1 text-xs px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Clear
                    </button>
                  </div>
                )}
              </div>

              <AnimatePresence mode="wait">
                {Object.keys(translations).length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-16"
                  >
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                      <Languages className="w-10 h-10 text-gray-400" />
                    </div>
                    <p className="text-gray-500">
                      Translations will appear here
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      Enter text and select languages to translate
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4 max-h-[600px] overflow-y-auto pr-2"
                  >
                    {Object.entries(translations).map(([langId, text]) => {
                      const lang = languages.find((l) => l.id === langId);
                      return (
                        <motion.div
                          key={langId}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-[#000080]">
                                {lang?.name}
                              </span>
                              <span className="text-lg font-semibold text-[#FF9933]">
                                {lang?.native}
                              </span>
                            </div>
                            <button
                              onClick={() => copyToClipboard(text, langId)}
                              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                              {copiedLang === langId ? (
                                <Check className="w-4 h-4 text-[#138808]" />
                              ) : (
                                <Copy className="w-4 h-4 text-gray-400" />
                              )}
                            </button>
                          </div>
                          <p className="text-gray-700 text-lg leading-relaxed">
                            {text}
                          </p>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
