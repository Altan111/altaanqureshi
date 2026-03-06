import React from 'react';
import { motion } from 'motion/react';
import { Github, GitCommit, BookOpen, ExternalLink } from 'lucide-react';

export default function GithubStats() {
  return (
    <section className="py-20 px-4 bg-black/80">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            <span className="text-neon-green">06.</span> GITHUB ACTIVITY
          </h2>
          <div className="h-px bg-gray-800 flex-1" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-gray-900/50 p-6 rounded-lg border border-gray-800 flex flex-col items-center justify-center text-center hover:border-neon-green/30 transition-colors"
            >
              <Github className="text-neon-green mb-3" size={32} />
              <h3 className="text-3xl font-bold text-white">15+</h3>
              <p className="text-gray-400 text-sm mt-1">Repositories</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gray-900/50 p-6 rounded-lg border border-gray-800 flex flex-col items-center justify-center text-center hover:border-neon-green/30 transition-colors"
            >
              <GitCommit className="text-neon-cyan mb-3" size={32} />
              <h3 className="text-3xl font-bold text-white">250+</h3>
              <p className="text-gray-400 text-sm mt-1">Commits</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="col-span-2 bg-gray-900/50 p-6 rounded-lg border border-gray-800 flex flex-col items-center justify-center text-center hover:border-neon-green/30 transition-colors"
            >
              <BookOpen className="text-purple-400 mb-3" size={32} />
              <h3 className="text-3xl font-bold text-white">Active</h3>
              <p className="text-gray-400 text-sm mt-1">Open Source Contributor</p>
            </motion.div>
          </div>

          {/* GitHub Graph (Simulated or Image) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gray-900/50 p-6 rounded-lg border border-gray-800 flex items-center justify-center"
          >
            {/* Using a placeholder for the contribution graph since we can't fetch live without a proxy/token easily in this static view */}
            <div className="w-full h-full flex flex-col gap-2">
               <div className="text-gray-400 text-sm mb-2 font-mono">Contribution Graph (Last Year)</div>
               <div className="flex-1 grid grid-cols-12 gap-1 opacity-50">
                 {Array.from({ length: 84 }).map((_, i) => (
                   <div 
                    key={i} 
                    className={`rounded-sm h-4 w-full ${
                      Math.random() > 0.7 ? 'bg-neon-green' : 
                      Math.random() > 0.4 ? 'bg-green-700' : 'bg-gray-800'
                    }`}
                   />
                 ))}
               </div>
               <div className="flex justify-between text-xs text-gray-500 mt-2 font-mono">
                 <span>Jan</span>
                 <span>Dec</span>
               </div>
            </div>
          </motion.div>
        </div>
        
        <div className="mt-8 text-center">
            <a 
              href="https://github.com/Altan111" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-neon-green hover:underline font-mono"
            >
              View Full Profile on GitHub <ExternalLink size={14} />
            </a>
        </div>
      </div>
    </section>
  );
}
