import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Landmark, Languages, Heart, Sparkles } from 'lucide-react';

interface EducationItem {
  degree: string;
  institution: string;
  university?: string;
  duration: string;
  scoreLabel: string;
  score: string;
}

const educationData: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering (Computer Science Engineering)',
    institution: 'Muffakham Jah College of Engineering and Technology (MJCET)',
    university: 'Osmania University',
    duration: '2023 – 2027',
    scoreLabel: 'CGPA',
    score: '8.99',
  },
  {
    degree: 'Telangana State Board of Intermediate Education (MBIPC)',
    institution: 'Sri Chaitanya Junior College',
    duration: '2021 – 2023',
    scoreLabel: 'Percentage',
    score: '98.6%',
  },
  {
    degree: 'Telangana State Board of Secondary Education',
    institution: 'Rosary Convent High School',
    duration: 'Completed 2021',
    scoreLabel: 'GPA',
    score: '10.0',
  },
];

const languages = [
  { name: 'English', level: 'Professional/Fluent', percentage: 95 },
  { name: 'Hindi', level: 'Native/Fluent', percentage: 90 },
];

const interests = [
  'Exploring New Technologies',
  'Web Development & Building Projects',
  'Learning AI & Machine Learning Basics',
  'UI/UX Design',
  'Problem Solving',
  'Logical Thinking',
];

export function Education() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100 } },
  };

  return (
    <section id="education" className="relative py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display text-slate-900 dark:text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Education & <span className="text-gradient">Interests</span>
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Education cards */}
          <motion.div 
            className="lg:col-span-7 space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-2">
              <GraduationCap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">Academic Journey</h3>
            </div>

            {educationData.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                variants={itemVariants}
                className="glass-card p-6 md:p-8 rounded-3xl border border-slate-200/50 dark:border-zinc-800/50 flex gap-4 md:gap-6 relative overflow-hidden"
                whileHover={{ x: 6 }}
              >
                {/* Left index block */}
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                    0{idx + 1}
                  </div>
                  {idx !== educationData.length - 1 && (
                    <div className="w-0.5 h-full bg-slate-200 dark:bg-zinc-800 mt-4" />
                  )}
                </div>

                {/* Main detail */}
                <div className="flex-grow space-y-2.5">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/15">
                    {edu.scoreLabel}: {edu.score}
                  </span>
                  
                  <h4 className="text-lg md:text-xl font-bold font-display text-slate-900 dark:text-white pt-1">
                    {edu.degree}
                  </h4>
                  
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
                    <div className="flex items-center gap-1">
                      <Landmark className="w-4 h-4 text-purple-500/60" />
                      <span>{edu.institution}</span>
                    </div>
                    {edu.university && (
                      <span className="text-slate-300 dark:text-zinc-700">| Affiliation: {edu.university}</span>
                    )}
                  </div>

                  <div className="flex items-center gap-1 text-xs text-slate-400 dark:text-zinc-500 font-semibold pt-1">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span>{edu.duration}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Column: Languages & Interests */}
          <div className="lg:col-span-5 space-y-6">
            {/* Languages Card */}
            <motion.div
              className="glass-card p-6 md:p-8 rounded-3xl border border-slate-200/50 dark:border-zinc-800/50 space-y-6"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3">
                <Languages className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">Languages</h3>
              </div>

              <div className="space-y-4">
                {languages.map((lang) => (
                  <div key={lang.name} className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-semibold text-slate-700 dark:text-zinc-300">
                      <span>{lang.name}</span>
                      <span className="text-xs font-normal text-purple-600 dark:text-purple-400 bg-purple-500/5 dark:bg-purple-400/5 px-2 py-0.5 rounded border border-purple-500/10">
                        {lang.level}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Interests Card */}
            <motion.div
              className="glass-card p-6 md:p-8 rounded-3xl border border-slate-200/50 dark:border-zinc-800/50 space-y-6"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="flex items-center gap-3">
                <Heart className="w-6 h-6 text-pink-500" />
                <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">Interests</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <motion.span
                    key={interest}
                    className="px-4 py-2 text-xs md:text-sm font-medium rounded-xl glass-panel border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 flex items-center gap-1.5 transition-all hover:border-purple-500/25 hover:text-purple-600 dark:hover:text-purple-400"
                    whileHover={{ scale: 1.03 }}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-purple-500/60 dark:text-purple-400/60" />
                    {interest}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
