import { useState } from "react";
import { motion } from "framer-motion";
import { HiCalendar, HiArrowRight, HiX } from "react-icons/hi";
import AutoScrollRow from "./AutoScrollRow";
import echoDaysPoster from "../assets/EchoDays 2027 Hackathon Poster.png";
import internshipPoster from "../assets/image.png";
import aiVibeathonPoster from "../assets/poster.jpeg";
import aiVibeQuizPoster from "../assets/unnamed.png";
import {
  RiBrainLine,
  RiMagicLine,
  RiCodeSSlashFill,
  RiGitMergeLine,
} from "react-icons/ri";

const events = [
  {
    icon: RiBrainLine,
    title: "EchoDays 2027",
    date: "March14-15, 2027",
    category: "Hackathon",
    desc: "A 24-hour hackathon where students from around the world collaborate, innovate, and build projects that push the boundaries of technology.",
    poster: echoDaysPoster,
    registerUrl: "#join",
    bg: "from-sky-50 to-cyan-50",
    tag: "Upcoming",
    tagColor: "bg-green-100 text-green-700",
  },
  {
    icon: RiCodeSSlashFill,
    title: "Internship Drive",
    date: "TBA",
    category: "Internship",
    desc: "A remote internship drive by Pregrad and WebiStudio, in partnership with Echo Engineers. Opportunities include marketing, sales, graphic design, full-stack development, and more.",
    poster: internshipPoster,
    registerUrl: "https://webistudio.online",
    color: "from-orange-400 to-amber-500",
    bg: "from-orange-50 to-amber-50",
    tag: "Upcoming",
    tagColor: "bg-green-100 text-green-700",
  },
  {
    icon: RiMagicLine,
    title: "EchoVerse 2026",
    date: "26 Dec, 2026",
    category: "Hackathon",
    desc: "A 8hr hackathon focused on building innovative solutions in the metaverse space, exploring AR/VR, blockchain, and immersive experiences.",
    poster:
      "https://d8it4huxumps7.cloudfront.net/uploads/images/opportunity/banner/6b12df00b3c9e_echoverse-2026.png?d=1280x371",
    registerUrl:
      "https://unstop.com/o/hHXtLgu?lb=useKKkMt&utm_medium=Share&utm_source=online_coding_challenge&utm_campaign=Phvnwytf50464",
    color: "from-violet-400 to-purple-500",
    bg: "from-violet-50 to-purple-50",
    tag: "Ongoing",
    tagColor: "bg-green-100 text-green-700",
  },
  {
    icon: RiCodeSSlashFill,
    title: "Ai Vibeathon 2026",
    date: "25 Nov, 2026",
    category: "Hackathon",
    desc: "A 12-hour hackathon dedicated to AI and machine learning projects, encouraging participants to explore the latest in AI technologies and applications.",
    poster: aiVibeathonPoster,
    color: "from-indigo-400 to-blue-500",
    bg: "from-indigo-50 to-blue-50",
    tag: "Completed",
    tagColor: "bg-slate-100 text-slate-600",
  },
  {
    icon: RiGitMergeLine,
    title: "Ai Vibe Quize",
    date: "May 30, 2026",
    category: "Quize",
    desc: "A 1hr quiz competition testing participants' knowledge in AI, machine learning, and data science, with exciting prizes for the winners.",
    poster: aiVibeQuizPoster,
    color: "from-teal-400 to-emerald-500",
    bg: "from-teal-50 to-emerald-50",
    tag: "Completed",
    tagColor: "bg-slate-100 text-slate-600",
  },
];

export default function Events() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <section id="events" className="section-padding mesh-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="section-badge">✦ Events</span>
          <h2 className="text-4xl md:text-5xl text-slate-800">
            Where the <span className="gradient-text">Action Happens</span>
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl mx-auto">
            Hackathons, workshops, bootcamps — events designed to challenge,
            teach, and inspire.
          </p>
        </motion.div>

        <AutoScrollRow>
          {events.map((ev, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="w-[min(82vw,300px)] shrink-0 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col"
            >
              {/* Top banner */}
              {ev.poster ? (
                <img
                  src={ev.poster}
                  alt={`${ev.title} poster`}
                  className="w-full h-40 object-cover"
                />
              ) : (
                <div
                  className={`bg-gradient-to-br ${ev.bg} p-6 flex items-center justify-center`}
                >
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl bg-gradient-to-br ${ev.color} shadow-lg`}
                  >
                    <ev.icon />
                  </div>
                </div>
              )}

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-sky-600 bg-sky-50 px-2 py-1 rounded-full">
                    {ev.category}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${ev.tagColor}`}
                  >
                    {ev.tag}
                  </span>
                </div>

                <h3 className="font-bold text-slate-800 mb-2 text-base">
                  {ev.title}
                </h3>

                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-3">
                  <HiCalendar />
                  <span>{ev.date}</span>
                </div>

                <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-4">
                  {ev.desc}
                </p>

                {ev.registerUrl ? (
                  <a
                    href={ev.registerUrl}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-[1.02]"
                    style={{
                      background: "linear-gradient(135deg, #0ea5e9, #06b6d4)",
                    }}
                  >
                    Register Now <HiArrowRight className="text-sm" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(ev)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-[1.02]"
                    style={{
                      background: "linear-gradient(135deg, #0ea5e9, #06b6d4)",
                    }}
                  >
                    View Details <HiArrowRight className="text-sm" />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </AutoScrollRow>
      </div>

      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close event details"
            className="absolute inset-0 bg-slate-950/60"
            onClick={() => setSelectedEvent(null)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-details-title"
            className="relative z-10 w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close event details"
              onClick={() => setSelectedEvent(null)}
              className="absolute right-4 top-4 rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            >
              <HiX />
            </button>
            <span className="text-xs font-semibold text-sky-600">
              {selectedEvent.category}
            </span>
            <h3
              id="event-details-title"
              className="mt-2 text-2xl font-bold text-slate-800"
            >
              {selectedEvent.title}
            </h3>
            <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
              <HiCalendar />
              {selectedEvent.date}
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              {selectedEvent.desc}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
