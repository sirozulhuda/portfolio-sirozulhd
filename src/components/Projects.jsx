import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projectsData } from "../data/mockData";

// Komponen kartu satu proyek
function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="bg-slate-800 border border-slate-700 hover:border-purple-500/60 rounded-2xl overflow-hidden shadow-lg hover:shadow-purple-900/25 transition-all duration-300 flex flex-col"
    >
      {/* Gambar thumbnail */}
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-48 sm:h-52 object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-800/80 to-transparent" />
      </div>

      {/* Konten kartu */}
      <div className="p-6 md:p-10 flex flex-col gap-3 flex-1">
        <h3 className="text-white font-bold text-lg sm:text-xl">{project.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed flex-1">{project.description}</p>

        {/* Tech stack badges */}
        <div className="flex flex-wrap gap-2 pt-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-xs px-3 py-1.5 bg-purple-900/40 text-purple-300 border border-purple-700/40 rounded-full font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Tombol GitHub & Live Demo */}
        <div className="flex gap-3 pt-3 mt-auto">
          <a
            href={project.githubUrl}
            className="flex items-center justify-center gap-2 flex-1 px-5 py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-200 text-sm font-medium rounded-xl transition-colors"
          >
            <FiGithub size={16} />
            GitHub
          </a>
          <a
            href={project.liveUrl}
            className="flex items-center justify-center gap-2 flex-1 px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-xl transition-colors"
          >
            <FiExternalLink size={16} />
            Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-30 md:py-32 px-8 sm:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Judul section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Proyek
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 bg-purple-500 rounded-full" />
          <p className="mt-4 text-slate-400 text-sm md:text-base max-w-md mx-auto">
            Beberapa proyek yang pernah saya kerjakan. Klik tombol untuk melihat detail lebih lanjut.
          </p>
        </motion.div>

        {/* Grid kartu proyek */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
