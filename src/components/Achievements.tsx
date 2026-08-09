import { motion } from 'framer-motion';
import { Award, GraduationCap, Code2, CheckCircle } from 'lucide-react';

interface Achievement {
  id: number;
  title: string;
  subtitle: string;
  metric: string;
  description: string;
  date: string;
  type: 'academic' | 'hackathon';
  icon: React.ComponentType<any>;
}

const achievementsData: Achievement[] = [
  {
    id: 1,
    title: 'Academic Performance - B.E. (CSE)',
    subtitle: 'Muffakham Jah College of Engineering & Technology',
    metric: 'CGPA: 8.99',
    description: 'Maintaining a strong academic record with consistent performance across semesters in Computer Science Engineering.',
    date: '2023 - Present',
    type: 'academic',
    icon: GraduationCap,
  },
  {
    id: 2,
    title: 'Hack Revolution Participant',
    subtitle: 'AI Breed Recognition Project Team',
    metric: 'Prototype Completed',
    description: 'Participated in the Hack Revolution hackathon, collaborating to design and develop a Convolutional Neural Network-based cattle and buffalo breed recognition mobile interface.',
    date: 'Hackathon Event',
    type: 'hackathon',
    icon: Code2,
  },
  {
    id: 3,
    title: 'Intermediate (MPC) Academic Record',
    subtitle: 'Sri Chaitanya Junior College',
    metric: '98.6%',
    description: 'Graduated in Maths, Physics, and Chemistry (MPC) with a state board percentage of 98.6%, placing in the top tier.',
    date: '2021 - 2023',
    type: 'academic',
    icon: Award,
  },
  {
    id: 4,
    title: 'Hack4SDG Participant',
    subtitle: 'GreenWave Traffic Management Team',
    metric: 'Design Submission',
    description: 'Participated in the Hack4SDG hackathon, developing GreenWave, a smart traffic system optimized for carbon reduction and urban traffic planning.',
    date: 'Hackathon Event',
    type: 'hackathon',
    icon: Code2,
  },
  {
    id: 5,
    title: 'SSC Board Academic Performance',
    subtitle: 'Rosary Convent High School',
    metric: 'GPA: 10.0 / 10.0',
    description: 'Achieved a perfect 10.0 GPA in Secondary School Certificate (SSC) examinations.',
    date: 'Completed 2021',
    type: 'academic',
    icon: Award,
  },
];

export function Achievements() {
  const timelineVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 80, damping: 12 } },
  };

  return (
    <section id="achievements" className="relative py-24 px-6 bg-slate-100/30 dark:bg-zinc-900/20 backdrop-blur-sm overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display text-slate-900 dark:text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            My <span className="text-gradient">Achievements</span>
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical center line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-zinc-800 -translate-x-1/2" />

          {/* Timeline Items */}
          <motion.div
            variants={timelineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-12"
          >
            {achievementsData.map((achievement, idx) => {
              const Icon = achievement.icon;
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={achievement.id}
                  variants={itemVariants}
                  className={`flex flex-col md:flex-row relative items-stretch ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Point */}
                  <div className="absolute left-4 md:left-1/2 top-6 w-9 h-9 rounded-full bg-slate-50 dark:bg-zinc-950 border-4 border-purple-500 -translate-x-1/2 z-10 flex items-center justify-center text-purple-500 shadow-md">
                    <CheckCircle className="w-4 h-4 fill-purple-500/10" />
                  </div>

                  {/* Empty space/spacer for desktop layout */}
                  <div className="hidden md:block w-1/2" />

                  {/* Achievement Card */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <motion.div
                      className="glass-card p-6 md:p-8 rounded-3xl border border-slate-200/50 dark:border-zinc-800/50 relative overflow-hidden group"
                      whileHover={{ scale: 1.02 }}
                    >
                      {/* Metric Tag badge */}
                      <span className="absolute top-6 right-6 text-xs font-bold px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                        {achievement.metric}
                      </span>

                      {/* Header with Icon */}
                      <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 rounded-2xl bg-purple-600/10 dark:bg-purple-400/10 text-purple-600 dark:text-purple-400">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-xs font-semibold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">
                            {achievement.type}
                          </span>
                          <h3 className="font-bold font-display text-lg md:text-xl text-slate-900 dark:text-white mt-0.5">
                            {achievement.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-xs text-purple-500 font-semibold mb-2">{achievement.subtitle}</p>
                      
                      <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">
                        {achievement.description}
                      </p>

                      <div className="text-xs text-slate-400 dark:text-zinc-500 mt-4 font-semibold">
                        {achievement.date}
                      </div>
                    </motion.div>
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
