import { motion } from "framer-motion";

const partners = [
  {
    name: "GeeksforGeeks",
    mark: "GfG",
    logo: "https://media.geeksforgeeks.org/auth-dashboard-uploads/gfgFooterLogo.png",
    relationship: "Event collaboration",
    markClass: "from-emerald-500 to-green-700",
  },
  {
    name: "PromptWars",
    mark: "PW",
    logo: "https://www.pwioi.com/gcms-fe/_next/image?url=https%3A%2F%2Fstatic.pw.live%2F5eb393ee95fab7468a79d189%2FGLOBAL_CMS%2F0fb05b16-0682-4207-8c62-11f9385e83cc.webp&w=448&q=75",
    relationship: "In collaboration",
    markClass: "from-sky-500 to-indigo-600",
  },
  {
    name: "Google for Developers",
    mark: "G",
    logo: "https://www.gstatic.com/devrel-devsite/prod/v232d6f776a9644ee3096ba254fe535cb5225e90d24b04a7f40f8213a9d757ea9/developers/images/lockup-new.svg",
    relationship: "Powered by",
    markClass: "from-blue-500 to-cyan-500",
  },
  {
    name: "Hack2Skill",
    mark: "H2",
    logo: "https://hacktoskill.com/homePageH2s/assets/h2slogo.webp",
    relationship: "Platform partner",
    markClass: "from-violet-500 to-fuchsia-500",
  },
  {
    name: "Unstop",
    mark: "U",
    logo: "https://d8it4huxumps7.cloudfront.net/uploads/images/unstop/svg/unstop-logo.svg",
    relationship: "Platform partner",
    markClass: "from-amber-500 to-orange-500",
  },
  {
    name: "AtiSunya",
    mark: "CC",
    logo: "https://www.atisunya.co/assets/img/logo/AtiSunya.png",
    relationship: "Event Sponsor",
    markClass: "from-red-500 to-pink-500",
  },
  {
    name: "Fetch.ai",
    mark: "FA",
    logo: "https://github.com/fetchai/.github/raw/main/primary_logo_navy.svg#gh-light-mode-only",
    relationship: "Technology Partner",
    markClass: "from-red-500 to-pink-500",
  },
  {
    name: "Echo Engineers",
    mark: "ee",
    logo: "https://www.echoengineers.in/assets/logoecho-BHz2sXd4.png",
    relationship: "Us",
    markClass: "from-red-500 to-pink-500",
  },
  {
    name: "ASI One",
    mark: "ao",
    logo: "https://res.cloudinary.com/fetch-ai/image/upload/v1762452485/fetch-business/asi1-logo_twlfbz.svg",
    relationship: "Technology Partner",
    markClass: "from-red-500 to-pink-500",
  },
  {
    name: "n8n",
    mark: "nn",
    logo: "https://guidelines.n8n.design/brand/n8n-symbol.svg",
    relationship: "Technology Partner",
    markClass: "from-red-500 to-pink-500",
  },
  {
    name: ".xyz",
    mark: "xy",
    logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/.xyz_logo.svg/1280px-.xyz_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
    relationship: "Technology Partner",
    markClass: "from-red-500 to-pink-500",
  },
];

function PartnerItems({ duplicate = false }) {
  return (
    <ul
      aria-hidden={duplicate ? "true" : undefined}
      className="flex shrink-0 items-center gap-4 px-2"
    >
      {partners.map((partner) => (
        <li
          key={partner.name}
          className="w-64 shrink-0 rounded-2xl border border-slate-100 bg-white/90 p-4 shadow-sm"
        >
          <div className="flex aspect-[3/1] w-full items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-3">
            {partner.logo ? (
              <img
                src={partner.logo}
                alt={`${partner.name} logo`}
                className="h-full w-full object-contain"
              />
            ) : (
              <span
                aria-hidden="true"
                className={`bg-gradient-to-br ${partner.markClass} bg-clip-text text-3xl font-extrabold text-transparent`}
              >
                {partner.mark}
              </span>
            )}
          </div>
          <div className="mt-3 text-center">
            <p className="truncate font-bold text-slate-800">{partner.name}</p>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              {partner.relationship}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Partners() {
  return (
    <section
      aria-label="Our partners"
      className="section-padding overflow-hidden bg-white"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <span className="section-badge">✦ Our Network</span>
          <h2 className="text-4xl text-slate-800 md:text-5xl">
            Worked With <span className="gradient-text">& Supported By</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-500">
            The communities and platforms helping us create meaningful
            experiences for student builders.
          </p>
        </motion.div>

        <div className="partners-marquee relative">
          <div className="partners-marquee-track">
            <PartnerItems />
            <PartnerItems duplicate />
          </div>
        </div>
      </div>
    </section>
  );
}
