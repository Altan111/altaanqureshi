import React from 'react';
import { motion } from 'motion/react';
import { User, Cpu, Shield, Code } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            <span className="text-neon-green">01.</span> ABOUT ME
          </h2>
          <div className="h-px bg-gray-800 flex-1" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-gray-300 text-lg leading-relaxed"
          >
            <p>
              <span className="text-neon-green font-mono">Hello World!</span> I'm Altaan Qureshi, a Full Stack Developer & AI Tools Expert.
            </p>
            <p>
              I specialize in building scalable web applications and designing AI-based workflow automations. My expertise lies in prompt engineering, modern web technologies, and creating intelligent digital solutions.
            </p>
            <p>
              I leverage the power of AI to enhance productivity and build smart systems. My focus is on delivering high-quality Full Stack solutions and integrating cutting-edge AI tools into real-world applications.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="flex items-center gap-3 text-sm font-mono text-neon-cyan">
                <Code size={18} />
                <span>Full Stack Dev</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-mono text-neon-cyan">
                <Cpu size={18} />
                <span>AI Automation</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-mono text-neon-cyan">
                <User size={18} />
                <span>Prompt Eng.</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-mono text-neon-cyan">
                <Shield size={18} />
                <span>Workflow Auto</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <div className="relative z-10 bg-gray-900 p-2 rounded-lg border border-gray-800 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Image container */}
              <div className="aspect-[4/5] bg-gray-800 rounded overflow-hidden relative group">
                 <div className="absolute inset-0 bg-neon-green/10 group-hover:bg-transparent transition-colors duration-300 z-10" />
                 <img 
                   src="/altaan.png" 
                   alt="Altaan Qureshi" 
                   className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                   onError={(e) => {
                     // Fallback if image is not found
                     (e.target as HTMLImageElement).src = "https://picsum.photos/seed/altaan/800/1000";
                   }}
                 />
              </div>
            </div>
            <div className="absolute inset-0 border-2 border-neon-green rounded-lg transform translate-x-4 translate-y-4 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
