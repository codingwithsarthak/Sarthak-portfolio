import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#050816] px-6 pt-24 lg:px-10"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2">
        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
            <span className="text-sm text-blue-300">
              Open to Internship Opportunities  & Full-Time Job Opportunities
            </span>
          </div>

          <p className="mb-4 text-lg font-medium text-gray-400">
            Hello, I'm
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            Sarthak<span className="text-blue-500">.dev</span>
          </h1>

          <h2 className="mt-4 text-2xl font-semibold leading-snug text-gray-300 sm:text-3xl">
            MERN Stack
            <span className="text-blue-400"> Developer</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
            I build modern web applications with a focus on clean interfaces,
            useful features, and reliable functionality. I'm continuously
            learning and improving my skills through hands-on projects.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            {/* View Projects */}
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
            >
              View Projects
              <FiArrowUpRight size={19} />
            </a>

            {/* Contact Me */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 font-semibold text-gray-200 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:text-blue-400"
            >
              Contact Me
            </a>

            {/* Download Resume */}
            <a
              href="https://drive.google.com/uc?export=download&id=1Vh4O3Ao64iq-1-eDu7l7gYhzoEffxFKj"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-500/40 bg-blue-500/10 px-6 py-3.5 font-semibold text-blue-300 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-500/20 hover:text-white"
            >
              <FiDownload size={19} />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex items-center gap-5">
            <span className="text-sm text-gray-500">Find me on</span>

            <a
              href="https://github.com/codingwithsarthak"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-gray-400 transition-colors hover:text-white"
            >
              <FiGithub size={23} />
            </a>

            <a
              href="https://www.linkedin.com/in/sarthak-7aa082339/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-gray-400 transition-colors hover:text-blue-400"
            >
              <FiLinkedin size={23} />
            </a>
          </div>
        </motion.div>

        {/* Decorative Developer Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-5 rounded-3xl bg-blue-500/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020]/90 shadow-2xl shadow-blue-950/40">
            {/* Card Header */}
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />

              <span className="ml-3 text-xs text-gray-500">
                developer.js
              </span>
            </div>

            {/* Code Illustration */}
            <div className="space-y-4 p-6 font-mono text-sm leading-7 sm:p-8">
              <p className="text-gray-500">{"// A little about me"}</p>

              <p>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-300">developer</span>{" "}
                <span className="text-white">= {"{"}</span>
              </p>

              <p className="pl-5">
                <span className="text-cyan-300">name</span>
                <span className="text-white">:</span>{" "}
                <span className="text-green-300">"Sarthak"</span>,
              </p>

              <p className="pl-5">
                <span className="text-cyan-300">role</span>
                <span className="text-white">:</span>{" "}
                <span className="text-green-300">
                  "MERN Stack Developer"
                </span>,
              </p>

              <p className="pl-5">
                <span className="text-cyan-300">focus</span>
                <span className="text-white">:</span>{" "}
                <span className="text-green-300">
                  "Full Stack Development"
                </span>,
              </p>

              <p className="pl-5">
                <span className="text-cyan-300">mindset</span>
                <span className="text-white">:</span>{" "}
                <span className="text-green-300">"Always Learning"</span>
              </p>

              <p className="text-white">{"};"}</p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-gray-500">{"// Currently building"}</p>

                <p className="text-blue-300">
                  Full-stack applications
                  <span className="animate-pulse text-white">_</span>
                </p>
              </div>
            </div>
          </div>

          {/* Floating Badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-6 -left-5 rounded-xl border border-blue-400/20 bg-[#0b1020] px-5 py-3 shadow-xl sm:-left-8"
          >
            <p className="text-xs text-gray-500">Building with</p>
            <p className="mt-1 font-semibold text-blue-300">
              React · Node.js · MongoDB
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;