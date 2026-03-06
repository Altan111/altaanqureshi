import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Folder, Briefcase } from 'lucide-react';
import Section from './Section';

const projects = [
  {
    title: "Full Stack Web Project",
    description: "Developed responsive web applications using React and Node.js. Created REST APIs and integrated MongoDB database. Implemented authentication and CRUD functionality.",
    tags: ["React", "Node.js", "MongoDB", "REST API"],
    links: {
      github: "https://github.com/altaan",
      demo: "#"
    },
    type: "Work Experience"
  },
  {
    title: "AI Automation Projects",
    description: "Designed AI-based workflow automation using ChatGPT. Created structured prompts for content and productivity systems. Built AI tools for task automation and efficiency improvement.",
    tags: ["ChatGPT", "Prompt Engineering", "Automation", "AI"],
    links: {
      github: "https://github.com/altaan",
      demo: "#"
    },
    type: "Work Experience"
  },
  {
    title: "AI Portfolio Website",
    description: "A futuristic 3D portfolio website built with React, Three.js, and Tailwind CSS. Features an integrated AI chatbot powered by Gemini API.",
    tags: ["React", "Three.js", "Gemini API", "Tailwind"],
    links: {
      github: "https://github.com/altaan",
      demo: "#"
    },
    type: "Project"
  }
];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Projects() {
  return (
    <Section id="projects" className="bg-black/50">
      <motion.div
        variants={itemVariants}
        className="flex items-center gap-4 mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          <span className="text-neon-green">04.</span> EXPERIENCE & PROJECTS
        </h2>
        <div className="h-px bg-gray-800 flex-1" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="group relative bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-neon-green/50 transition-all duration-300"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-green to-neon-cyan transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            
            <div className="p-6 h-full flex flex-col">
              <div className="flex justify-between items-start mb-4">
                {project.type === "Work Experience" ? (
                  <Briefcase className="text-neon-cyan" size={40} />
                ) : (
                  <Folder className="text-neon-green" size={40} />
                )}
                <div className="flex gap-4">
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                    <Github size={20} />
                  </a>
                  <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <div className="mb-2">
                 <span className={`text-xs font-mono px-2 py-1 rounded ${project.type === "Work Experience" ? "bg-neon-cyan/10 text-neon-cyan" : "bg-neon-green/10 text-neon-green"}`}>
                   {project.type}
                 </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-green transition-colors">{project.title}</h3>
              <p className="text-gray-400 mb-6 flex-1 text-sm leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag, i) => (
                  <span key={i} className="text-xs font-mono text-neon-cyan">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
