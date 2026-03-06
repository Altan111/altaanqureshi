import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, Calendar } from 'lucide-react';
import Section from './Section';

const education = [
  {
    title: "Diploma in Computer Science & Engineering",
    institution: "PK Polytechnic",
    year: "July 2023 – June 2026 (Pursuing)",
    description: "Core foundation in computer science, programming, and engineering principles."
  },
  {
    title: "Intermediate (12th)",
    institution: "UP Board",
    year: "2023",
    description: "Science stream."
  },
  {
    title: "High School (10th)",
    institution: "UP Board",
    year: "2021",
    description: "Foundation education."
  }
];

const certifications = [
  {
    title: "AI Tools Workshop Mastery",
    issuer: "Be10X",
    icon: "🤖"
  },
  {
    title: "AI Fundamentals & Ecosystem Mastery",
    issuer: "Be10X",
    icon: "🧠"
  },
  {
    title: "Google Professional Cyber Security",
    issuer: "Google",
    icon: "🛡️"
  },
  {
    title: "Cyber Security Assignment",
    issuer: "Learntube.ai",
    icon: "🔒"
  },
  {
    title: "Full Stack Web Development",
    issuer: "Udemy",
    icon: "💻"
  },
  {
    title: "Prompt Engineering",
    issuer: "Simplilearn",
    icon: "📝"
  },
  {
    title: "Stock Market Professional Course",
    issuer: "GTF",
    icon: "📈"
  }
];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Education() {
  return (
    <Section id="education">
      <motion.div
        variants={itemVariants}
        className="flex items-center gap-4 mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          <span className="text-neon-green">03.</span> EDUCATION & CERTIFICATIONS
        </h2>
        <div className="h-px bg-gray-800 flex-1" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Education Column */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <GraduationCap className="text-neon-cyan" /> Education
          </h3>
          <div className="space-y-8 border-l-2 border-gray-800 ml-3 pl-8 relative">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative"
              >
                <span className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-gray-900 border-2 border-neon-cyan" />
                <div className="mb-1 text-sm font-mono text-neon-cyan flex items-center gap-2">
                  <Calendar size={14} /> {edu.year}
                </div>
                <h4 className="text-xl font-bold text-white">{edu.title}</h4>
                <p className="text-gray-400 font-mono text-sm mb-2">{edu.institution}</p>
                <p className="text-gray-500 text-sm">{edu.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Column */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Award className="text-neon-purple" /> Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-900/50 p-4 rounded-lg border border-gray-800 hover:border-neon-purple/50 transition-all hover:bg-gray-800/50"
              >
                <div className="text-2xl mb-2">{cert.icon}</div>
                <h4 className="text-white font-bold text-sm mb-1">{cert.title}</h4>
                <p className="text-gray-500 text-xs font-mono">{cert.issuer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
