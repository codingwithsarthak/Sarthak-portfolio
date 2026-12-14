import { FiGithub, FiLinkedin, FiArrowUp } from "react-icons/fi";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#050816] px-6 py-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        {/* Logo and copyright */}
        <div className="text-center sm:text-left">
          <a href="#home" className="text-2xl font-bold tracking-tight">
            <span className="text-white">Sarthak</span>
            <span className="text-blue-500">.dev</span>
          </a>

          <p className="mt-2 text-sm text-gray-500">
            © {currentYear} Sarthak. All rights reserved.
          </p>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/codingwithsarthak"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-gray-400 transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400"
          >
            <FiGithub size={19} />
          </a>

          <a
            href="https://www.linkedin.com/in/sarthak-7aa082339/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-gray-400 transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400"
          >
            <FiLinkedin size={19} />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-gray-400 transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400"
          >
            <FiArrowUp size={19} />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-7 max-w-7xl border-t border-white/5 pt-5 text-center">
        <p className="text-xs text-gray-600">
          Designed and built with React, Tailwind CSS, and Framer Motion.
        </p>
      </div>
    </footer>
  );
};

export default Footer;