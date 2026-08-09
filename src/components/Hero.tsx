import { motion } from 'framer-motion';
import { Mail, ArrowRight, Download, Terminal, Code2, Cpu } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import profileAvatar from '../assets/profile_avatar.jpg';

export function Hero() {
  const handleScrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center pt-24 pb-12 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Text Details */}
        <motion.div
          className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left z-10"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="self-center lg:self-start px-4 py-1.5 rounded-full glass-panel border border-purple-500/20 text-purple-600 dark:text-purple-400 text-sm font-semibold mb-6 flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            Open to Internships & Placements
          </motion.div>

          {/* Heading Name */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-display leading-[1.15] text-slate-900 dark:text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Hi, I'm{' '}
            <span className="text-gradient">
              RUMAANA JAHANGEER
            </span>
          </motion.h1>

          {/* Subheading Title */}
          <motion.h2
            className="text-lg sm:text-xl md:text-2xl font-bold mt-4 text-purple-600 dark:text-purple-400 font-display flex flex-wrap justify-center lg:justify-start items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Computer Science Engineering Student
            <span className="hidden sm:inline text-slate-300 dark:text-zinc-700">|</span>
            <span>Web Developer</span>
            <span className="hidden sm:inline text-slate-300 dark:text-zinc-700">|</span>
            <span>AI Enthusiast</span>
          </motion.h2>

          {/* Intro Description */}
          <motion.p
            className="text-base sm:text-lg text-slate-600 dark:text-zinc-300 mt-6 max-w-xl leading-relaxed mx-auto lg:mx-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Motivated Computer Science student with a strong academic background and a passion for web development, AI, and problem-solving. Always eager to learn, innovate, and contribute to meaningful projects.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <motion.button
              onClick={handleScrollToProjects}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/35 transition-all duration-300 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects
              <ArrowRight className="w-5 h-5" />
            </motion.button>

            <motion.a
              href="/Rumaana_Jahangeer_Resume.txt"
              download="Rumaana_Jahangeer_Resume.txt"
              className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel border border-slate-200 dark:border-zinc-800 text-slate-800 dark:text-white font-medium flex items-center justify-center gap-2 hover:bg-slate-100 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Download Resume
              <Download className="w-5 h-5" />
            </motion.a>
          </motion.div>

          {/* Social Media Links */}
          <motion.div
            className="flex items-center justify-center lg:justify-start gap-4 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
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
          </motion.div>
        </motion.div>

        {/* Right column: Profile image and interactive decorations */}
        <motion.div
          className="lg:col-span-5 flex justify-center items-center relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        >
          {/* Animated Glow Border */}
          <div className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 blur-xl opacity-35 dark:opacity-40 animate-pulse-slow" />

          {/* Profile Image Container */}
          <div className="relative w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] rounded-full p-2.5 bg-gradient-to-tr from-purple-500 via-pink-500 to-blue-500 shadow-2xl">
            <div className="w-full h-full rounded-full bg-slate-900 overflow-hidden border-4 border-slate-900">
              <img
                src={profileAvatar}
                alt="Rumaana Jahangeer"
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Floating Tech Icons */}
            <motion.div
              className="absolute -top-3 -left-3 p-3 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-lg text-purple-600 dark:text-purple-400 hidden sm:block"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Terminal className="w-6 h-6" />
            </motion.div>

            <motion.div
              className="absolute -bottom-3 -right-3 p-3 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-lg text-blue-600 dark:text-blue-400 hidden sm:block"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              <Code2 className="w-6 h-6" />
            </motion.div>

            <motion.div
              className="absolute top-[40%] -right-8 p-3 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-lg text-pink-600 dark:text-pink-400 hidden sm:block"
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <Cpu className="w-6 h-6" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
