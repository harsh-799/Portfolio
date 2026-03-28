import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import demoImage from '../assets/hero.png';

interface Project {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  githubLink?: string;
  liveLink?: string;
}

export const staticProjects: Project[] = [
  {
    title: "NagarSeva",
    description: "A civic task management system for villages and Nagar Panchayats that enables work assignment, progress tracking, and photo-based verification.",
    image: "",
    techStack: ["React", "Java", "Spring Boot", "Spring Security", "MySQL"],
    // githubLink: "https://github.com/harsh-799/Udyog_Saarthi",
    // liveLink: "https://github.com/harsh-799"
  },
  {
    title: "Udyog_Saarthi",
    description: "Accessible job portal and training platform for individuals with disabilities featuring screen reader support, customizable UI, job filtering, and integrated learning resources.",
    image: "/udyog.png",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    githubLink: "https://github.com/harsh-799/Udyog_Saarthi",
    // liveLink: "https://github.com/harsh-799"
  },
  {
    title: "Git-View",
    description: "A GitHub user explorer that improves the experience of discovering developer profiles and repositories using the GitHub REST API, with language-based repository filtering, dark mode, and search history in a responsive React interface.",
    image: "/gitview.png",
    techStack: ["React","Tailwind CSS","GitHub REST API"],
    githubLink: "https://github.com/harsh-799/GitView",
    liveLink: "https://gitview-app.netlify.app/"
  }
];

const Projects = () => {
  const projects = staticProjects;

  return (
    <section id="projects" className="py-20 w-full border-t border-white/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        {/* Heading */}
        <div className="flex items-center gap-4 mb-14">
          <h2 className="text-4xl text-text font-heading font-bold">Featured Projects</h2>
          <div className="h-px bg-white/10 flex-grow max-w-[200px]" />
        </div>

        {/* 2-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project: Project, idx: number) => (
            <ProjectCard key={idx} project={project} idx={idx} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

const ProjectCard = ({ project, idx }: { project: Project; idx: number }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: idx * 0.07 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col border border-white/5 bg-[#0d0d0d] rounded-sm overflow-hidden hover:border-accent/30 transition-colors duration-300"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-accent/20 group-hover:bg-accent/5 transition-colors duration-500 z-10" />
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-[#111] flex items-center justify-center relative transition-transform duration-700 group-hover:scale-105">
            {/* Ambient Background Gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/20 via-[#111] to-[#0a0a0a]"></div>
            
            {/* Static State (Default) */}
            <div className="flex flex-col items-center gap-2 z-10 transition-all duration-500 group-hover:opacity-0 group-hover:scale-90 absolute">
              <span className="text-xl font-heading font-bold text-accent tracking-[0.2em] uppercase drop-shadow-[0_0_10px_rgba(201,169,110,0.5)]">
                Coming Soon
              </span>
              <div className="h-px w-16 bg-gradient-to-r from-transparent via-accent/60 to-transparent"></div>
            </div>

            {/* Hover State (Loading Animation) */}
            <div className="flex flex-col items-center gap-4 z-10 opacity-0 scale-90 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100 absolute">
              <div className="relative flex items-center justify-center w-12 h-12">
                <div className="absolute inset-0 border border-white/10 rounded-full"></div>
                <div className="w-12 h-12 border-2 border-transparent border-t-accent rounded-full animate-spin"></div>
                <div className="absolute w-8 h-8 border border-transparent border-b-accent/50 rounded-full animate-[spin_2s_linear_reverse]"></div>
                <div className="w-1.5 h-1.5 bg-accent rounded-full absolute shadow-[0_0_8px_rgba(201,169,110,0.8)]"></div>
              </div>
              <span className="text-[10px] font-mono text-[#888] uppercase tracking-widest bg-[#111]/80 px-2 py-1 rounded-sm border border-white/5 backdrop-blur-sm">
                Under Development
              </span>
            </div>
          </div>
        )}
        {/* Links — appear on hover */}
        <div className="absolute top-3 right-3 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-black/70 backdrop-blur-sm border border-white/10 rounded-sm text-text hover:text-accent transition-colors"
              onClick={e => e.stopPropagation()}
            >
              <Github size={15} />
            </a>
          )}
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-black/70 backdrop-blur-sm border border-white/10 rounded-sm text-text hover:text-accent transition-colors"
              onClick={e => e.stopPropagation()}
            >
              <ExternalLink size={15} />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-heading text-text group-hover:text-accent transition-colors duration-300 leading-tight">
            {project.title}
          </h3>
          <span className="text-[10px] font-mono text-accent/60 uppercase tracking-widest mt-1 shrink-0">
            {String(idx + 1).padStart(2, '0')}
          </span>
        </div>

        <p className="text-sm text-[#888] leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 pt-1">
          {project.techStack.map((tech: string, i: number) => (
            <span
              key={i}
              className="text-[11px] font-mono text-[#666] border border-white/5 px-2 py-0.5 rounded-sm bg-white/[0.02]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom accent line on hover */}
      <div className="absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full bg-accent/50 transition-all duration-500" />
    </motion.div>
  );
};

export default Projects;