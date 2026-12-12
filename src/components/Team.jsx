import { motion } from "framer-motion";
import { FiLinkedin } from "react-icons/fi";
import { RiCodeSSlashFill } from "react-icons/ri";
import adityaImg from "../assets/Aditya.png";
import amanImg from "../assets/aman.jpeg";
import aryanImg from "../assets/aryan.jpeg";
import mentorImg1 from "../assets/deenanath.png";
import mentorImg2 from "../assets/durgesh.png";
import reenaImg from "../assets/template.jpeg";
import AutoScrollRow from "./AutoScrollRow";
import Partners from "./Partners";

const teamMembers = [
  {
    name: "Aditya Tripathi",
    role: "Founder & Community Lead",
    bio: "Visionary engineer and community builder passionate about AI and empowering student developers.",
    linkedin: "https://www.linkedin.com/in/adityatripathi007/",
    img: adityaImg,
    gradient: "from-sky-400 to-cyan-500",
  },
  {
    name: "Aman Chaudhary",
    role: "Core Team Member",
    bio: "Full-stack developer and hackathon enthusiast who loves building products that make a real difference in people's lives.",
    linkedin: "https://www.linkedin.com/in/aman-chaudhary-888237325/",
    img: amanImg,
    gradient: "from-violet-400 to-purple-500",
  },
  {
    name: "Aryan Gupta",
    role: "Core Team Member",
    bio: "Open source contributor and competitive programmer driving technical excellence and knowledge sharing within the community.",
    linkedin: "https://www.linkedin.com/in/aryan-gupta-7816942ba/",
    img: aryanImg,
    // "https://media.licdn.com/dms/image/v2/D5635AQEVPcSH7f5fuw/profile-framedphoto-shrink_800_800/B56ZUfJdSVHQAg-/0/1739984328168?e=1779123600&v=beta&t=qjdz3zMDsB1BnfjSfwxTm3-jMGrce1l58m7CuvtNZ6k",
    gradient: "from-teal-400 to-cyan-500",
  },
  {
    name: "Reena Jha",
    role: "Core Team Member",
    bio: "Dedicated community member contributing to Echo Engineers through teamwork, leadership, and student engagement.",
    linkedin: "https://www.linkedin.com/in/reena-jha-334b55321/",
    img: "https://media.licdn.com/dms/image/v2/D5603AQH0948L-8iu0g/profile-displayphoto-crop_800_800/B56Z6I27D2IsAM-/0/1780412561260?e=1798675200&v=beta&t=--vpt9J-SC7lIoQMK7ss6rUWk7-mObyBcKChaHocJb8",
    gradient: "from-pink-400 to-rose-500",
  },
];

const mentors = [
  {
    name: "Dr. Deena Nath Gupta",
    role: "Faculty Mentor",
    bio: "Experienced academic and researcher guiding Echo Engineers with deep expertise in computer science and engineering education.",
    linkedin: "https://www.linkedin.com/in/dr-deena-nath-gupta-175712178/",
    img: mentorImg1,
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    name: "Mr. Durgesh Tiwari",
    role: "Technical Mentor",
    bio: "Industry professional and technology leader mentoring students on real-world development, career growth, and startup thinking.",
    linkedin: "https://www.linkedin.com/in/iamdurgesh/",
    img: mentorImg2,
    gradient: "from-indigo-400 to-violet-500",
  },
  {
    name: "Pratibha Sinha",
    role: "Mentor",
    bio: "Mentor at Echo Engineers. Data Architect at Infosys. Passionate about AI, Data Science, and mentoring students to achieve their potential.",
    linkedin: "https://www.linkedin.com/in/pratibha-sinha-0b3a4b1b6/",
    img: "https://media.licdn.com/dms/image/v2/D5603AQFun4yaYkNVWw/profile-displayphoto-crop_800_800/B56Z4nhjSpIYAI-/0/1778779569145?e=1798675200&v=beta&t=bgxyIQyD_6vDprmg35jRD8lO3yCaC0bOtG5kTxreLy4",
    gradient: "from-rose-400 to-pink-500",
  },
];

function MemberCard({ member, index, isMentor = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className={`relative w-[min(82vw,300px)] shrink-0 bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 text-center ${isMentor ? "glass" : ""}`}
    >
      {isMentor && (
        <div className="absolute top-4 right-4">
          <span className="text-xs font-semibold px-2 py-1 rounded-full bg-indigo-50 text-indigo-600">
            Mentor
          </span>
        </div>
      )}

      {/* Avatar */}
      <motion.div
        whileHover={{ scale: 1.08, rotate: 2 }}
        className="w-20 h-20 rounded-2xl mx-auto mb-4 shadow-lg overflow-hidden"
      >
        {member.img ? (
          <img
            src={member.img}
            alt={member.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            aria-label={member.name}
            className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${member.gradient} text-white text-2xl font-bold`}
          >
            {member.name
              .split(" ")
              .map((part) => part[0])
              .join("")}
          </div>
        )}
      </motion.div>

      <h3 className="font-bold text-slate-800 text-lg mb-0.5">{member.name}</h3>
      <p
        className="text-sm font-semibold mb-3 bg-clip-text text-transparent"
        style={{ backgroundImage: "linear-gradient(135deg, #0ea5e9, #8b5cf6)" }}
      >
        {member.role}
      </p>
      <p className="text-slate-500 text-sm leading-relaxed mb-5">
        {member.bio}
      </p>

      {member.linkedin && (
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-white transition-all hover:opacity-90 hover:scale-105"
          style={{ background: "linear-gradient(135deg, #0077b5, #0ea5e9)" }}
        >
          <FiLinkedin /> LinkedIn
        </a>
      )}
    </motion.div>
  );
}

export default function Team() {
  return (
    <>
      {/* Team */}
      <section id="team" className="section-padding mesh-bg">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="section-badge">✦ Core Team</span>
            <h2 className="text-4xl md:text-5xl text-slate-800">
              The Builders <span className="gradient-text">Behind It All</span>
            </h2>
            <p className="mt-4 text-slate-500 max-w-xl mx-auto">
              Passionate students driving the Echo Engineers mission every
              single day.
            </p>
          </motion.div>

          <AutoScrollRow>
            {teamMembers.map((m, i) => (
              <MemberCard key={i} member={m} index={i} />
            ))}
          </AutoScrollRow>
        </div>
      </section>

      {/* Mentors */}
      <section className="section-padding bg-gradient-to-br from-indigo-50/40 to-purple-50/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="section-badge">✦ Mentors</span>
            <h2 className="text-4xl md:text-5xl text-slate-800">
              Guided by the <span className="gradient-text">Best Minds</span>
            </h2>
            <p className="mt-4 text-slate-500 max-w-xl mx-auto">
              Industry and academic mentors who shape our journey with wisdom
              and experience.
            </p>
          </motion.div>

          <AutoScrollRow>
            {mentors.map((m, i) => (
              <MemberCard key={i} member={m} index={i} isMentor />
            ))}
          </AutoScrollRow>
        </div>
      </section>

      <Partners />
    </>
  );
}
