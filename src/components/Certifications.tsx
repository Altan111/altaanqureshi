import React from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle, ExternalLink } from 'lucide-react';

const certifications = [
  {
    title: "Google Professional Cyber Security Certificate",
    issuer: "Google",
    date: "2024",
    icon: <Award className="text-blue-400" />
  },
  {
    title: "AI Tools Workshop Mastery",
    issuer: "Be10X",
    date: "2024",
    icon: <Award className="text-neon-green" />
  },
  {
    title: "AI Fundamentals & Ecosystem Mastery",
    issuer: "Be10X",
    date: "2024",
    icon: <Award className="text-neon-green" />
  },
  {
    title: "Prompt Engineering",
    issuer: "Simplilearn",
    date: "2024",
    icon: <Award className="text-yellow-400" />
  },
  {
    title: "Full Stack Web Development",
    issuer: "Udemy",
    date: "2023",
    icon: <Award className="text-purple-400" />
  },
  {
    title: "Cyber Security Assignment",
    issuer: "Learntube.ai",
    date: "2024",
    icon: <Award className="text-red-400" />
  },
  {
    title: "Stock Market Professional Course",
    issuer: "GTF",
    date: "2024",
    icon: <Award className="text-green-400" />
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 px-4 bg-black/80 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-neon-green/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-cyan/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            <span className="text-neon-green">05.</span> CERTIFICATIONS
          </h2>
          <div className="h-px bg-gray-800 flex-1" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-900/50 border border-gray-800 p-6 rounded-lg hover:border-neon-green/50 transition-all group flex items-start gap-4"
            >
              <div className="p-3 bg-gray-800 rounded-lg group-hover:bg-gray-700 transition-colors">
                {cert.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-neon-green transition-colors">{cert.title}</h3>
                <p className="text-gray-400 font-mono text-sm mt-1">{cert.issuer} • {cert.date}</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-neon-green/70">
                  <CheckCircle size={14} />
                  <span>Verified Credential</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
