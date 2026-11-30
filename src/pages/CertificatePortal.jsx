import { useState } from "react";
import CertificateSearch from "../components/CertificateSearch";
import CertificateResult from "../components/CertificateResult";

export default function CertificatePortal() {
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);
  const [activeTab, setActiveTab] = useState("search");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-teal-50/20 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#173f63] via-[#1d4f63] to-[#1b514b] px-4 py-8 md:py-10">
        <div className="absolute inset-0 opacity-[0.055]">
          <div className="absolute -left-24 -top-32 h-64 w-64 rounded-full bg-teal-300 blur-3xl" />
          <div className="absolute -bottom-40 right-[-5rem] h-72 w-72 rounded-full bg-sky-300 blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-200" />
            <span className="text-xs font-medium text-slate-200/90">
              Echo Engineers
            </span>
          </div>
          <h1 className="mb-2 text-3xl font-semibold tracking-tight text-white md:text-[2.25rem]">
            Certificate Portal
          </h1>
          <p className="mx-auto max-w-xl text-sm leading-6 text-slate-200/75 md:text-base">
            Access, verify, and download your certificates from Echo Engineers
            events.
          </p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-4xl mx-auto px-4 -mt-5">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden">
          <div className="flex border-b border-slate-100 dark:border-slate-700">
            {[
              {
                id: "search",
                label: "🔍 Find Certificate",
                desc: "Search by email or ID",
              },
              {
                id: "verify",
                label: "✅ Verify",
                desc: "Enter credential ID",
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setResult(null);
                  setSearched(false);
                  setActiveTab(tab.id);
                }}
                className={`flex-1 px-4 py-4 text-center transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-b from-[#0d3b6e]/5 to-transparent border-b-2 border-[#0d3b6e] dark:border-teal-400"
                    : "hover:bg-slate-50 dark:hover:bg-slate-700/50"
                }`}
              >
                <div
                  className={`font-semibold text-sm ${activeTab === tab.id ? "text-[#0d3b6e] dark:text-teal-400" : "text-slate-500 dark:text-slate-400"}`}
                >
                  {tab.label}
                </div>
                <div className="text-xs text-slate-400 hidden sm:block mt-0.5">
                  {tab.desc}
                </div>
              </button>
            ))}
          </div>

          <div className="p-6 md:p-8">
            <CertificateSearch
              mode={activeTab}
              onResult={(r) => {
                setResult(r);
                setSearched(true);
              }}
              onReset={() => {
                setResult(null);
                setSearched(false);
              }}
            />
          </div>
        </div>
      </div>

      {/* Result */}
      {searched && (
        <div className="max-w-4xl mx-auto px-4 mt-6 pb-16">
          <CertificateResult certificate={result} />
        </div>
      )}
    </div>
  );
}
