import { motion } from "framer-motion";
import {
  FiBookOpen,
  FiAward,
  FiCalendar,
  FiExternalLink,
} from "react-icons/fi";

const education = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Raj Kumar Goel Institute of Technology (RKGIT)",
    location: "Ghaziabad, Uttar Pradesh",
    duration: "2023 – 2027",
    score: "CGPA: 8.06/10",
  },
];

const certifications = [
  {
    name: "Programming in Java",
    provider: "NPTEL",
    description:
      "Coursework focused on Java programming concepts and object-oriented programming.",
    certificate:
      "https://drive.google.com/file/d/13e9Jr3Cg8veO0VH24mutlGT6WhNsmkDb/view?usp=sharing",
  },
  {
    name: "Python Programming",
    provider: "Coursera",
    description:
      "Coursework covering Python programming fundamentals and practical coding.",
    certificate:
      "https://drive.google.com/file/d/1PddfLtGUQPIl2XX2T1mstrk1GF0SbpGG/view?usp=sharing",
  },
  {
    name: "Data Structures and Algorithms (DSA)",
    provider: "GeeksforGeeks (GFG)",
    description:
      "Learning and practicing data structures, algorithms, and problem-solving techniques.",
    certificate:
      "https://drive.google.com/file/d/1vRWwZFwv1n9xD4RJiPSMjCbdq2ER8zx8/view?usp=sharing",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="bg-[#050816] px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            My academic journey
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Education &{" "}
            <span className="text-blue-400">Certifications</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            My academic background and certifications reflect my commitment
            to continuous learning and technical growth.
          </p>
        </motion.div>

        {/* Education and Certifications */}
        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          {/* Education Section */}
          <div>
            <h3 className="mb-7 flex items-center gap-3 text-xl font-bold text-white">
              <span className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                <FiBookOpen size={22} />
              </span>
              Education
            </h3>

            <div className="space-y-5">
              {education.map((item, index) => (
                <motion.div
                  key={item.degree}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020] p-6 transition-colors duration-300 hover:border-blue-500/40 sm:p-8"
                >
                  <div className="absolute bottom-0 left-0 top-0 w-1 rounded-l-2xl bg-blue-500" />

                  <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300">
                    <FiCalendar size={13} />
                    {item.duration}
                  </span>

                  <h4 className="mt-5 text-xl font-bold leading-8 text-white">
                    {item.degree}
                  </h4>

                  <p className="mt-3 font-medium leading-6 text-blue-300">
                    {item.institution}
                  </p>

                  <p className="mt-2 text-sm text-gray-400">
                    {item.location}
                  </p>

                  <div className="mt-6 inline-flex rounded-lg border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-sm font-semibold text-emerald-300">
                    {item.score}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <div>
            <h3 className="mb-7 flex items-center gap-3 text-xl font-bold text-white">
              <span className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                <FiAward size={22} />
              </span>
              Certifications & Courses
            </h3>

            <div className="space-y-5">
              {certifications.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="group rounded-2xl border border-white/10 bg-[#0b1020] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-[0_10px_35px_rgba(37,99,235,0.08)]"
                >
                  <div className="flex items-start gap-4">
                    {/* Certificate Icon */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">
                      <FiAward size={21} />
                    </div>

                    {/* Certificate Details */}
                    <div className="min-w-0 flex-1">
                      <h4 className="font-semibold leading-6 text-white">
                        {item.name}
                      </h4>

                      <p className="mt-1 text-sm font-medium text-blue-400">
                        {item.provider}
                      </p>

                      <p className="mt-3 text-sm leading-6 text-gray-400">
                        {item.description}
                      </p>

                      {/* View Certificate Button */}
                      <a
                        href={item.certificate}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition-all duration-300 hover:gap-3 hover:text-blue-300"
                      >
                        View Certificate
                        <FiExternalLink size={15} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;