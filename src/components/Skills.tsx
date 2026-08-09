import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, 
  Code, 
  Braces, 
  Globe, 
  Paintbrush, 
  Cpu, 
  Brain, 
  Layers, 
  Network,
  Blocks
} from 'lucide-react';

interface Skill {
  name: string;
  category: 'languages' | 'web' | 'other';
  percentage: number;
  icon: React.ComponentType<any>;
  level: string;
}

const skillsData: Skill[] = [
  // Programming Languages
  { name: 'C', category: 'languages', percentage: 85, icon: Terminal, level: 'Advanced' },
  { name: 'JavaScript', category: 'languages', percentage: 90, icon: Code, level: 'Expert' },
  { name: 'TypeScript', category: 'languages', percentage: 80, icon: Braces, level: 'Advanced' },
  
  // Web Development
  { name: 'HTML5', category: 'web', percentage: 95, icon: Globe, level: 'Expert' },
  { name: 'CSS3 / Tailwind', category: 'web', percentage: 92, icon: Paintbrush, level: 'Expert' },
  { name: 'REST APIs', category: 'web', percentage: 85, icon: Network, level: 'Advanced' },
  
  // Other Skills
  { name: 'UI/UX Design', category: 'other', percentage: 80, icon: Layers, level: 'Intermediate' },
  { name: 'Front-End Development', category: 'other', percentage: 90, icon: Blocks, level: 'Expert' },
  { name: 'Problem Solving', category: 'other', percentage: 88, icon: Brain, level: 'Advanced' },
  { name: 'Logical Thinking', category: 'other', percentage: 90, icon: Cpu, level: 'Advanced' },
];

const categories = [
  { id: 'all', label: 'All Skills' },
  { id: 'languages', label: 'Programming' },
  { id: 'web', label: 'Web Dev' },
  { id: 'other', label: 'Professional Skills' },
];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = activeCategory === 'all'
    ? skillsData
    : skillsData.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 px-6 bg-slate-100/30 dark:bg-zinc-900/20 backdrop-blur-sm overflow-hidden">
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
            My <span className="text-gradient">Skills</span>
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === category.id
                  ? 'text-white shadow-md shadow-purple-500/15'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 glass-panel border border-slate-200 dark:border-zinc-800'
              }`}
            >
              {activeCategory === category.id && (
                <motion.span
                  layoutId="activeSkillCategory"
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  style={{ zIndex: -1 }}
                />
              )}
              {category.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  viewport={{ once: true }}
                  className="glass-card p-6 rounded-2xl border flex flex-col gap-4 relative overflow-hidden"
                  whileHover={{ y: -4 }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/10">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white font-display">
                          {skill.name}
                        </h4>
                        <span className="text-xs text-slate-400 dark:text-zinc-500 font-medium uppercase tracking-wider">
                          {skill.category === 'languages' ? 'Language' : skill.category === 'web' ? 'Web Dev' : 'Other'}
                        </span>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-purple-600 dark:text-purple-400 bg-purple-500/5 dark:bg-purple-400/5 px-2.5 py-1 rounded-md border border-purple-500/10">
                      {skill.level}
                    </span>
                  </div>

                  {/* Progress Bar Container */}
                  <div className="space-y-2 mt-2">
                    <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-zinc-400">
                      <span>Proficiency</span>
                      <span>{skill.percentage}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
