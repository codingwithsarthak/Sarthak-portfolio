import { motion } from "framer-motion";
import {
  FiCode,
  FiGithub,
  FiExternalLink,
  FiTarget,
} from "react-icons/fi";

const profiles = [
  {
    name: "LeetCode",
    category: "Problem Solving",
    description:
      "Practicing data structures and algorithms to improve problem-solving skills and prepare for coding interviews.",
    icon: <FiCode size={28} />,
    color: "from-orange-500/20 to-yellow-500/5",
    border: "hover:border-orange-400/50",
    textColor: "text-orange-400",
    url: "https://leetcode.com/u/sarthak2929/",
  },
  {
    name: "GeeksforGeeks",
    category: "DSA & Computer Science",
    description:
      "Strengthening my understanding of algorithms, data structures, and core computer science concepts.",
    icon: <FiTarget size={28} />,
    color: "from-green-500/20 to-emerald-500/5",
    border: "hover:border-green-400/50",
    textColor: "text-green-400",
    url: "https://www.geeksforgeeks.org/profile/sarthauomc?tab=activity",
  },
  {
    name: "GitHub",
    category: "Development & Projects",
    description:
      "Exploring full-stack development through hands-on projects and sharing my code with the developer community.",
    icon: <FiGithub size={28} />,
    color: "from-blue-500/20 to-indigo-500/5",
    border: "hover:border-blue-400/50",
    textColor: "text-blue-400",
    url: "https://github.com/codingwithsarthak",
  },
];

const CodingProfiles = () => {
  return (
    <section id="coding-profiles" className="relative overflow-hidden px-6 py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            Beyond Development
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Coding <span className="text-blue-400">Profiles</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            I continuously practice problem-solving, strengthen my fundamentals,
            and build projects to grow as a developer.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {profiles.map((profile, index) => (
            <motion.div
              key={profile.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -7 }}
              className={`group rounded-2xl border border-white/10 bg-gradient-to-br ${profile.color} p-7 backdrop-blur-sm transition-colors duration-300 ${profile.border}`}
            >
              <div className="mb-6 flex items-center justify-between">
                <div className={`rounded-xl border border-white/10 bg-slate-900/70 p-3 ${profile.textColor}`}>
                  {profile.icon}
                </div>

                <span className="rounded-full border border-white/10 bg-slate-950/40 px-3 py-1 text-xs text-slate-400">
                  {profile.category}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white transition-colors group-hover:text-blue-300">
                {profile.name}
              </h3>

              <p className="mt-3 min-h-[84px] text-sm leading-7 text-slate-400">
                {profile.description}
              </p>

              {profile.url ? (
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex items-center gap-2 font-semibold ${profile.textColor} transition-all hover:gap-3`}
                >
                  Visit Profile <FiExternalLink size={16} />
                </a>
              ) : (
                <span className="mt-6 inline-flex cursor-default items-center gap-2 text-sm text-slate-500">
                  Profile link coming soon
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;