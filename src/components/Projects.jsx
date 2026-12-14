import { motion } from "framer-motion";
import {
  FiExternalLink,
  FiGithub,
  FiArrowUpRight,
  FiCode,
} from "react-icons/fi";

const projects = [
  {
    title: "Learnify Courses",
    category: "Full Stack Development",
    description:
      "A full-stack Learning Management System that helps users explore courses and access an organized online learning experience.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "Redux"],
    demo: "https://learnify-courses-main1.onrender.com",
    github: "",
    featured: true,
    number: "01",
  },
  {
    title: "ExamNotes AI",
    category: "AI-Powered Application",
    description:
      "An AI-powered application designed to help students generate and organize exam notes, making revision and learning more efficient.",
    technologies: ["React", "Node.js", "Express.js", "Gemini API"],
    demo: "https://examnotesaiclient-q9bu.onrender.com",
    github: "",
    featured: true,
    number: "02",
  },
  {
  title: "AI Interview Preparation Platform",
  category: "AI-Powered Application",
  description:
    "An AI-powered interview preparation platform that generates role-specific interview questions, provides adaptive follow-up questions, and evaluates responses to deliver personalized feedback and performance reports.",
  technologies: [
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Generative AI"
  ],
  demo: "https://interview-agent-ai.vercel.app",
  github: "",
  featured: true,
  number: "03",
},
  {
    title: "Skribbl Clone",
    category: "Real-Time Web Application",
    description:
      "A multiplayer drawing and guessing game featuring room creation, live drawing synchronization, chat, scoring, and a leaderboard.",
    technologies: ["React", "Node.js", "Express.js", "Socket.IO", "Canvas"],
    demo: "https://skribbl-clone-client-lbjg.onrender.com",
    github: "https://github.com/codingwithsarthak/skribbl-clone",
    featured: true,
    number: "03",
  },
  {
    title: "Doctor Appointment Booking System",
    category: "Full Stack Development",
    description:
      "A full-stack healthcare application for browsing doctors, managing profiles, checking availability, and handling appointment bookings.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    demo: "",
    github: "",
    featured: false,
    number: "04",
  },
  {
    title: "Color Palette Generator",
    category: "Frontend Development",
    description:
      "A lightweight web application for generating color palettes and exploring color combinations for creative projects.",
    technologies: ["HTML", "CSS", "JavaScript"],
    demo: "https://codingwithsarthak.github.io/color-pallet-generator/",
    github: "https://github.com/codingwithsarthak",
    featured: false,
    number: "05",
  },
  {
    title: "IntelliTasks",
    category: "Frontend Development",
    description:
      "A simple task management application designed to help users organize everyday activities and keep track of their to-do lists.",
    technologies: ["HTML", "CSS", "JavaScript"],
    demo: "https://codingwithsarthak.github.io/ToDo-list/",
    github: "https://github.com/codingwithsarthak",
    featured: false,
    number: "06",
  },
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020] transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-[0_15px_50px_rgba(37,99,235,0.10)]"
    >
      <div className="relative flex h-40 items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-blue-950/80 via-[#0b1020] to-[#101a35]">
        <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition-all duration-500 group-hover:bg-blue-500/20" />

        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400 transition-transform duration-500 group-hover:scale-110">
          <FiCode size={34} />
        </div>

        <span className="absolute left-5 top-5 font-mono text-xs text-blue-400/70">
          PROJECT_{project.number}
        </span>

        {project.featured && (
          <span className="absolute right-4 top-4 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
          {project.category}
        </p>

        <h3 className="mt-3 text-xl font-bold text-white transition-colors group-hover:text-blue-300">
          {project.title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-7 text-gray-400">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-gray-300"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue-500"
            >
              Live Demo <FiExternalLink size={15} />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-lg border border-amber-400/20 bg-amber-400/5 px-4 py-2.5 text-sm text-amber-300">
              Deployment Pending
            </span>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition-colors hover:border-blue-400/40 hover:text-white"
            >
              <FiGithub size={16} /> Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="bg-[#080d1c] px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Things I've built
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Featured <span className="text-blue-400">Projects</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            A selection of applications I've built while exploring full-stack
            development, real-time communication, and AI-powered experiences.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/codingwithsarthak"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-blue-500/40 px-6 py-3 font-medium text-blue-400 transition-all hover:bg-blue-500/10"
          >
            Explore My GitHub <FiArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;