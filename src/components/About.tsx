import { motion } from 'framer-motion';
import { BrainCircuit, Cpu, Paintbrush, BookOpen, Users, Trophy } from 'lucide-react';

const strengths = [
  {
    title: 'Problem Solving',
    description: 'Analytical approach to solving complex algorithmic challenges and optimizing code structure.',
    icon: BrainCircuit,
    color: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
  },
  {
    title: 'Logical Thinking',
    description: 'Structured design methodology focused on building efficient, clean, and scalable logic.',
    icon: Cpu,
    color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
  },
  {
    title: 'Front-End Development',
    description: 'Translating creative UI/UX designs into pixel-perfect, highly responsive interfaces.',
    icon: Paintbrush,
    color: 'text-pink-500 bg-pink-500/10 border-pink-500/20',
  },
  {
    title: 'Continuous Learning',
    description: 'Deep interest in emerging tech, actively exploring AI developments and modern frameworks.',
    icon: BookOpen,
    color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    title: 'Team Collaboration',
    description: 'Effective communicator and cooperative teammate, refined during hackathons and projects.',
    icon: Users,
    color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
  },
];

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100 } },
  };

  return (
    <section id="about" className="relative py-24 px-6 overflow-hidden">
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
            About <span className="text-gradient">Me</span>
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Text Narrative */}
          <motion.div
            className="lg:col-span-5 space-y-6 text-slate-600 dark:text-zinc-300"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
              Transforming Ideas Into Practical Applications
            </h3>
            
            <p className="leading-relaxed">
              I am a Computer Science Engineering student at{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                Muffakham Jah College of Engineering and Technology (MJCET)
              </span>
              , affiliated with Osmania University.
            </p>

            <p className="leading-relaxed">
              I have a strong interest in Web Development, Artificial Intelligence, UI/UX Design, and building technology solutions that solve real-world problems.
            </p>

            <p className="leading-relaxed">
              My drive as a developer is to continuous learn. Whether it's crafting polished front-ends, working with AI algorithms, or collaborating with peers in hackathons, I enjoy finding solutions to practical challenges.
            </p>

            <div className="pt-4">
              <div className="p-4 rounded-2xl glass-card flex items-center gap-4">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Active Hackathon Participant</h4>
                  <p className="text-sm">Collaborated in Hack Revolution & Hack4SDG to build prototypes.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Strengths Cards */}
          <motion.div
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {strengths.map((strength, index) => {
              const Icon = strength.icon;
              return (
                <motion.div
                  key={strength.title}
                  className={`glass-card p-6 rounded-2xl flex flex-col items-start gap-4 border transition-all ${
                    index === strengths.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                >
                  <div className={`p-3 rounded-xl border ${strength.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-slate-900 dark:text-white font-display">
                      {strength.title}
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-zinc-400 mt-2 leading-relaxed">
                      {strength.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
