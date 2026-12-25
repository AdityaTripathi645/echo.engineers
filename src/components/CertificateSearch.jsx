import { useState } from "react";

const EVENTS = [
  "AI VIBE QUIZ 2026",
  "AI VIBEATHON 2026",
  "EchoVerse 2026",
  "Web Development Workshop",
  "Hackathon 2026",
];

export default function CertificateSearch({ mode, onResult, onReset }) {
  const [event, setEvent] = useState("");
  const [email, setEmail] = useState("");
  const [credId, setCredId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    setError("");

    if (mode === "search" && (!event || !email.trim())) {
      setError("Please select an event and enter your email.");
      return;
    }

    if (mode === "verify" && !credId.trim()) {
      setError("Please enter a Credential ID.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/certificate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          mode === "search"
            ? {
                action: "search",
                event,
                email: email.trim(),
              }
            : {
                action: "verify",
                credentialId: credId.trim(),
              },
        ),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Certificate request failed");
      }

      onResult(result.found ? result.certificate : null);
    } catch (error) {
      console.error("Certificate search error:", error);
      setError("Failed to retrieve certificate data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setEvent("");
    setEmail("");
    setCredId("");
    setError("");
    onReset();
  };

  return (
    <div className="space-y-5 max-w-lg mx-auto">
      {mode === "search" && (
        <>
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
              Select Event
            </label>

            <select
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0d3b6e] dark:focus:ring-teal-400 transition"
            >
              <option value="">— Choose an event —</option>

              {EVENTS.map((ev) => (
                <option key={ev} value={ev}>
                  {ev}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Enter your registered email"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0d3b6e] dark:focus:ring-teal-400 transition"
            />
          </div>
        </>
      )}

      {mode === "verify" && (
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
            Credential ID
          </label>

          <input
            type="text"
            value={credId}
            onChange={(e) => setCredId(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="e.g. AIVB2026-TEST001"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0d3b6e] dark:focus:ring-teal-400 transition font-mono tracking-widest"
          />
        </div>
      )}

      {error && (
        <p className="text-red-500 text-sm bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg">
          {error}
        </p>
      )}

      <div className="flex gap-3">
        <button
          onClick={handleSearch}
          disabled={loading}
          className="flex-1 py-3 px-6 rounded-xl bg-gradient-to-r from-[#0d3b6e] to-[#0e6655] text-white font-semibold shadow-lg shadow-blue-900/20 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Searching…" : "Get Certificate"}
        </button>

        <button
          onClick={handleReset}
          className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
