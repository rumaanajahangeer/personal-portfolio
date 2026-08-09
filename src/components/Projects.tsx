import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Info, X, CheckCircle2 } from 'lucide-react';
import { Github } from './BrandIcons';

import drivehiveThumb from '../assets/drivehive_thumb.png';
import farmwiseThumb from '../assets/farmwise_thumb.png';
import breedRecThumb from '../assets/breed_rec_thumb.png';
import greenwaveThumb from '../assets/greenwave_thumb.png';

interface Project {
  id: number;
  title: string;
  category: 'web' | 'ai' | 'both';
  tech: string[];
  description: string;
  longDescription: string;
  technicalDetails: string;
  features: string[];
  image: string;
  github: string;
  demo: string;
}

const projectsData: Project[] = [
  {
    id: 1,
    title: 'DriveHive – Vehicle Rental System',
    category: 'web',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    description: 'A multi-vendor vehicle rental platform that allows vendors to list and manage vehicles, and customers to search, book, and manage vehicle rentals seamlessly.',
    longDescription: 'DriveHive solves the challenge of scattered vehicle rentals by establishing a unified multi-vendor platform. Car and bike rental business owners (vendors) get a dedicated admin space to upload, update, and monitor their vehicles. Customers can access an advanced search page that filters availability by date, vehicle type, and location, checking booking states dynamically to prevent scheduling overlaps.',
    technicalDetails: 'Designed as a full-stack MERN application. Integrates JSON Web Tokens (JWT) for secure, role-based session states (admin vendors vs. clients). Uses MongoDB schemas with Mongoose relations to map vendors to their specific fleets, track rental bookings, and compute billing records.',
    features: [
      'Vendor Dashboard for listing and managing fleet',
      'Interactive User Booking System with calendar checks',
      'Advanced Search & Filters (type, price, location)',
      'Robust User Authentication & Profile management',
      'Booking History & invoice generation',
      'Fully Mobile Responsive glassmorphic interface'
    ],
    image: drivehiveThumb,
    github: 'https://github.com/rumaanajahangeer/drivehive',
    demo: 'https://drivehive-demo.netlify.app'
  },
  {
    id: 2,
    title: 'FarmWise – Smart Agriculture App',
    category: 'both',
    tech: ['React.js', 'Tailwind CSS', 'Flask', 'TensorFlow', 'REST APIs'],
    description: 'An AI-powered agriculture platform designed to assist farmers in making intelligent, data-driven decisions to optimize yield, cut costs, and improve efficiency.',
    longDescription: 'FarmWise serves as an AI-powered co-pilot for modern farming, built to bridge the technological gap in agriculture. The app provides remote farmers with critical analytical tools: instant crop disease identification, dynamic profit calculation based on current trade indexes, and labour cost estimations. Includes a dedicated section detailing government farming subsidies and a peer-to-peer equipment sharing board.',
    technicalDetails: 'The crop disease detection model is built on Convolutional Neural Networks (CNN) using TensorFlow and Keras, trained on crop leaf datasets. A lightweight Flask backend handles image uploads, runs fast neural network inference, and returns treatment instructions. The frontend utilizes responsive cards styled with glassmorphism.',
    features: [
      'Crop Disease Detection using CNN image scanning',
      'Predictive analytics for Crop Profit Projection',
      'Labour Cost Estimation calculator based on region',
      'Database of active Government Schemes for farmers',
      'AI Crop Recommendations based on soil parameters',
      'Smart Watering Advisor & moisture scheduling',
      'Peer-to-peer Tool Rental support platform'
    ],
    image: farmwiseThumb,
    github: 'https://github.com/rumaanajahangeer/farmwise',
    demo: 'https://farmwise-demo.netlify.app'
  },
  {
    id: 3,
    title: 'AI Breed Recognition System',
    category: 'ai',
    tech: ['Python', 'CNN (TensorFlow)', 'Keras', 'React.js', 'Tailwind CSS'],
    description: 'Developed during Hack Revolution, this AI-powered cattle and buffalo breed recognition system helps livestock farmers and field workers identify animal breeds using image classification.',
    longDescription: 'Created during the Hack Revolution hackathon, this system helps livestock dealers and field agents identify cattle and buffalo breeds in real time. Accurate breed identification is essential for dairy trade valuations, veterinary medical history logs, and cattle insurance inspections. This app replaces slow manual inspections with instant computer-vision assessments.',
    technicalDetails: 'Built on a MobileNetV2 architecture fine-tuned on custom datasets of local cattle and buffalo breeds, optimizing the weights for rapid client-side image processing. The React frontend is optimized for low-bandwidth cellular connections in remote rural zones.',
    features: [
      'CNN-Based image classification (90%+ accuracy)',
      'Real-Time camera/image uploading recognition',
      'Mobile-Friendly UI optimized for field workers',
      'Informational card overlay detailing breed care details',
      'Offline-first assistance caching model results'
    ],
    image: breedRecThumb,
    github: 'https://github.com/rumaanajahangeer/ai-breed-recognition',
    demo: 'https://breed-recognition-demo.netlify.app'
  },
  {
    id: 4,
    title: 'GreenWave (Hack4SDG)',
    category: 'ai',
    tech: ['Python', 'AI Algorithms', 'React.js', 'Tailwind CSS', 'IoT Simulation'],
    description: 'An intelligent traffic management system built for the Hack4SDG hackathon. It utilizes AI models and simulated sensor data to dynamically optimize urban traffic signals and ease congestion.',
    longDescription: 'Developed for the Hack4SDG hackathon, GreenWave targets metropolitan traffic delays and fuel waste. Standard traffic signals operate on fixed timers, leading to empty lane waits. GreenWave uses simulated sensor data to compute real-time lane traffic densities, dynamically adjusting signal timing to ease congestion, lower carbon emissions, and streamline city transport.',
    technicalDetails: 'Features queue calculation logic simulating real-world IoT sensor data. The optimization algorithm dynamically extends green-light cycles based on live traffic densities. Includes a carbon-footprint calculator that estimates emission reductions relative to decreases in vehicle idle times.',
    features: [
      'Smart Traffic Monitoring dashboard with real-time updates',
      'Sensor-Based traffic light cycle optimization',
      'Active Congestion Reduction metrics engine',
      'Carbon Emissions impact estimation calculator',
      'Simulation overlay showing improved urban mobility flows'
    ],
    image: greenwaveThumb,
    github: 'https://github.com/rumaanajahangeer/greenwave',
    demo: 'https://greenwave-demo.netlify.app'
  }
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'web' | 'ai'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter(project => 
        project.category === activeFilter || project.category === 'both'
      );

  return (
    <section id="projects" className="relative py-24 px-6 overflow-hidden">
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
            My Featured <span className="text-gradient">Projects</span>
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        {/* Filter buttons */}
        <div className="flex justify-center gap-2 mb-12">
          {['all', 'web', 'ai'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter as any)}
              className={`relative px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer capitalize ${
                activeFilter === filter
                  ? 'text-white shadow-md'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 glass-panel border border-slate-200 dark:border-zinc-800'
              }`}
            >
              {activeFilter === filter && (
                <motion.span
                  layoutId="activeProjectCategory"
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  style={{ zIndex: -1 }}
                />
              )}
              {filter === 'all' ? 'All Projects' : filter === 'web' ? 'Web Dev' : 'AI / ML'}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
                className="glass-card rounded-3xl border border-slate-200/50 dark:border-zinc-800/50 overflow-hidden flex flex-col group h-full"
              >
                {/* Image Showcase */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-4 py-2 rounded-xl bg-white/20 backdrop-blur-md text-white text-sm font-medium border border-white/20 hover:bg-white/30 transition-colors flex items-center gap-2 cursor-pointer focus:outline-none"
                    >
                      <Info className="w-4 h-4" />
                      Quick Specs
                    </button>
                  </div>
                </div>

                {/* Info Area */}
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-semibold px-2.5 py-1 rounded-md bg-purple-500/5 dark:bg-purple-400/5 text-purple-600 dark:text-purple-400 border border-purple-500/10"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 border border-slate-200 dark:border-zinc-700">
                        +{project.tech.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold font-display text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>

                  {/* Short description */}
                  <p className="text-sm md:text-base text-slate-500 dark:text-zinc-400 mt-3 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Action row */}
                  <div className="flex items-center gap-3 mt-auto pt-6">
                    <motion.button
                      onClick={() => setSelectedProject(project)}
                      className="px-5 py-2.5 rounded-xl bg-purple-600/10 dark:bg-purple-400/10 text-purple-600 dark:text-purple-400 text-sm font-semibold hover:bg-purple-600 hover:text-white dark:hover:bg-purple-500 dark:hover:text-white transition-all flex items-center gap-2 cursor-pointer focus:outline-none"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Info className="w-4 h-4" />
                      View Details
                    </motion.button>

                    <div className="flex items-center gap-1.5 ml-auto">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl glass-panel border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-500/30 transition-colors"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        aria-label="GitHub Repository"
                      >
                        <Github className="w-4.5 h-4.5" />
                      </motion.a>
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl glass-panel border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-500/30 transition-colors"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        aria-label="Live Demo"
                      >
                        <ExternalLink className="w-4.5 h-4.5" />
                      </motion.a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal Overlay Detail Dialog */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
              />

              {/* Content Panel */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
              >
                {/* Header (No Image) */}
                <div className="relative p-6 md:p-8 border-b border-slate-100 dark:border-zinc-800/80 bg-slate-50/50 dark:bg-zinc-900/40 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white uppercase tracking-wider">
                      {selectedProject.category === 'web' ? 'Web App' : selectedProject.category === 'ai' ? 'AI / ML' : 'Web + AI'}
                    </span>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 transition-colors cursor-pointer focus:outline-none"
                      aria-label="Close details"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold font-display text-slate-900 dark:text-white">
                      {selectedProject.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {selectedProject.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-semibold px-2.5 py-1 rounded-md bg-purple-500/5 dark:bg-purple-400/5 text-purple-600 dark:text-purple-400 border border-purple-500/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal scroll area */}
                <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-grow">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">Detailed Description</h4>
                    <p className="text-sm md:text-base text-slate-600 dark:text-zinc-300 mt-2 leading-relaxed">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">Technical Implementation</h4>
                    <p className="text-sm md:text-base text-slate-600 dark:text-zinc-300 mt-2 leading-relaxed">
                      {selectedProject.technicalDetails}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">Key Features & Scope</h4>
                    <ul className="mt-3 space-y-2.5">
                      {selectedProject.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                          <CheckCircle2 className="w-4.5 h-4.5 text-purple-600 dark:text-purple-400 mt-0.5 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sticky Action Footer */}
                <div className="p-6 border-t border-slate-100 dark:border-zinc-800/80 bg-slate-50 dark:bg-zinc-900/60 flex items-center gap-3">
                  <motion.a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3.5 rounded-xl glass-panel border border-slate-200 dark:border-zinc-800 text-slate-800 dark:text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Github className="w-4.5 h-4.5" />
                    Source Code
                  </motion.a>

                  <motion.a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/10 hover:shadow-purple-500/20 transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ExternalLink className="w-4.5 h-4.5" />
                    Launch Demo
                  </motion.a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
