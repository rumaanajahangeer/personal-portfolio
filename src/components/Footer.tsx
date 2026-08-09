import { motion } from 'framer-motion';
import { Mail, ArrowUp } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200 dark:border-zinc-800 bg-slate-100/50 dark:bg-zinc-950/40 backdrop-blur-sm py-12 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Section: Brand & Copyright */}
        <div className="text-center md:text-left">
          <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
            RUMAANA JAHANGEER<span className="text-purple-600 dark:text-purple-400">.</span>
          </h3>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-2">
            &copy; {currentYear} RUMAANA JAHANGEER. All rights reserved.
          </p>
        </div>

        {/* Center Section: Social Icons */}
        <div className="flex items-center space-x-4">
          <motion.a
            href="https://github.com/rumaanajahangeer"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass-panel border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-500/30 transition-colors focus:outline-none"
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </motion.a>
          
          <motion.a
            href="https://www.linkedin.com/in/rumaana-jahangeer-0095a7314?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass-panel border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-500/30 transition-colors focus:outline-none"
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </motion.a>

          <motion.a
            href="mailto:rumaanajahangeer05@gmail.com"
            className="p-3 rounded-full glass-panel border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-500/30 transition-colors focus:outline-none"
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Send Email"
          >
            <Mail className="w-5 h-5" />
          </motion.a>
        </div>

        {/* Right Section: Scroll to Top */}
        <motion.button
          onClick={scrollToTop}
          className="p-3 rounded-full glass-panel border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-500/30 focus:outline-none cursor-pointer"
          whileHover={{ y: -3, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      </div>
    </footer>
  );
}
