import React from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-neon-green font-mono mb-4">05. What's Next?</p>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Get In Touch</h2>
          
          <div className="bg-gray-900/80 border border-neon-green/30 p-8 rounded-xl mb-12 max-w-3xl mx-auto relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-neon-green/50" />
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-neon-green/10 rounded-full blur-3xl group-hover:bg-neon-green/20 transition-all duration-500" />
            
            <p className="text-gray-300 text-lg leading-relaxed text-left font-mono">
              <span className="text-neon-green">root@altaan:~$</span> I am a Full Stack Developer and AI Tools Expert dedicated to building efficient, scalable, and intelligent digital solutions.
              <br /><br />
              With a strong command over modern web technologies and advanced AI workflows, I help businesses and teams automate processes, optimize performance, and deploy robust applications. My focus is strictly on delivering high-impact results using Code and AI.
              <br /><br />
              If you need a developer who understands the intersection of Full Stack Engineering and Artificial Intelligence, let's connect.
              <br /><br />
              <span className="text-white font-bold">Ready to build the future. System Online.</span>
            </p>
          </div>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-12">
            Whether you have a question, a project idea, or just want to say hi, my inbox is always open!
          </p>

          <div className="mt-12 flex justify-center items-center gap-6 md:gap-10 flex-wrap">
            <a
              href="mailto:altaanqureshi756@gmail.com"
              className="group p-5 bg-gray-900/80 rounded-full border border-gray-700 hover:border-neon-green hover:shadow-[0_0_25px_rgba(0,255,65,0.5)] hover:-translate-y-1 transition-all duration-300"
              aria-label="Email"
            >
              <Mail size={32} className="text-gray-400 group-hover:text-neon-green group-hover:drop-shadow-[0_0_10px_rgba(0,255,65,0.8)] transition-all duration-300" />
            </a>

            <a
              href="https://www.linkedin.com/in/altaan-qureshi"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 bg-gray-900/80 rounded-full border border-gray-700 hover:border-neon-purple hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:-translate-y-1 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={32} className="text-gray-400 group-hover:text-neon-purple group-hover:drop-shadow-[0_0_10px_rgba(168,85,247,0.8)] transition-all duration-300" />
            </a>

            <a
              href="https://github.com/Altan111"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 bg-gray-900/80 rounded-full border border-gray-700 hover:border-neon-green hover:shadow-[0_0_25px_rgba(0,255,65,0.5)] hover:-translate-y-1 transition-all duration-300"
              aria-label="GitHub"
            >
              <Github size={32} className="text-gray-400 group-hover:text-neon-green group-hover:drop-shadow-[0_0_10px_rgba(0,255,65,0.8)] transition-all duration-300" />
            </a>

            <a
              href="tel:8433052331"
              className="group p-5 bg-gray-900/80 rounded-full border border-gray-700 hover:border-neon-purple hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:-translate-y-1 transition-all duration-300"
              aria-label="Phone"
            >
              <Phone size={32} className="text-gray-400 group-hover:text-neon-purple group-hover:drop-shadow-[0_0_10px_rgba(168,85,247,0.8)] transition-all duration-300" />
            </a>
          </div>
        </motion.div>
      </div>

      <footer className="mt-20 text-center text-gray-600 text-sm font-mono">
        <p>Designed & Built by Altaan Qureshi</p>
        <p className="mt-2">© {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </section>
  );
}
