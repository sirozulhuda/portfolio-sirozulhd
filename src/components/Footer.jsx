import { FiGithub, FiLinkedin, FiHeart } from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 py-10 md:py-12 px-8 sm:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p className="text-slate-500 text-xs sm:text-sm flex items-center gap-1.5">
          © {currentYear} sirozulhd. Made with{" "}
          <FiHeart className="text-purple-400 fill-purple-400" size={14} /> All Rights Reserved.
        </p>

        {/* Ikon sosial media */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/sirozulhuda"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-purple-400 transition-colors"
            aria-label="GitHub"
          >
            <FiGithub size={18} />
          </a>
          <a
            href="https://linkedin.com/in/sirozul-huda"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-purple-400 transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
