import { motion } from "framer-motion";
import {
  FiAward,
  FiStar,
  FiArrowUpRight,
  FiCheckCircle,
} from "react-icons/fi";

const achievements = [
  {
    title: "GEM Top 100 Cohort",
    organization: "GEM",
    category: "Cohort Selection",
    description:
      "Selected for the GEM Top 100 cohort, recognizing my participation in a competitive program focused on learning, growth, and professional development.",
    icon: FiAward,
    featured: true,
    year: "",
    link: "",
  },
  {
  title: "Core Member — CSSS",
  organization: "Computer Science Students Society (CSSS), RKGIT",
  category: "Leadership & Student Community",
  description:
    "Serving as a core member of the Computer Science Students Society (CSSS), contributing to student activities, collaboration, and initiatives within the computer science community.",
  icon: FiStar,
  featured: false,
  year: "",
  link: "",
},
];

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-[#080d1c] px-6 py-24 lg:px-10"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute right-0 top-20 h-64 w-64 rounded-full bg-blue-600/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Milestones & Recognition
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Achievements &{" "}
            <span className="text-blue-400">Recognition</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Highlights of my achievements, learning journey, and professional
            development.
          </p>
        </motion.div>

        {/* Achievement cards */}
        <div className="mx-auto mt-14 grid max-w-3xl gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;

            return (
              <motion.article
                key={achievement.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group relative overflow-hidden rounded-2xl border border-blue-500/20 bg-[#0b1020] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-[0_15px_45px_rgba(37,99,235,0.10)] sm:p-8"
              >
                {/* Decorative glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl transition-colors group-hover:bg-blue-500/20" />

                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
                  {/* Icon */}
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400 transition-transform duration-300 group-hover:scale-105">
                    <Icon size={30} />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                        {achievement.category}
                      </span>

                      {achievement.featured && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
                          <FiStar size={13} />
                          Featured Achievement
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 text-2xl font-bold text-white">
                      {achievement.title}
                    </h3>

                    <p className="mt-2 font-medium text-blue-400">
                      {achievement.organization}
                    </p>

                    <p className="mt-4 text-sm leading-7 text-gray-400">
                      {achievement.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <span className="inline-flex items-center gap-2 text-sm text-emerald-300">
                        <FiCheckCircle size={16} />
                        Selected Cohort
                      </span>

                      {achievement.link && (
                        <a
                          href={achievement.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
                        >
                          View Details
                          <FiArrowUpRight size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;