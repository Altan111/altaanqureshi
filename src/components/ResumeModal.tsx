import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-white text-gray-900 rounded-lg shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header / Toolbar */}
            <div className="flex justify-between items-center p-4 bg-gray-100 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-700">Resume Preview</h2>
              <div className="flex gap-2">
                <button 
                  onClick={() => window.print()} 
                  className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors text-sm"
                >
                  <Download size={16} /> Print / Save PDF
                </button>
                <button 
                  onClick={onClose}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Resume Content - Scrollable */}
            <div className="overflow-y-auto p-8 md:p-12 print:p-0" id="resume-content">
              {/* Header */}
              <header className="flex flex-col md:flex-row justify-between items-start md:items-center border-b-4 border-gray-900 pb-6 mb-8 gap-6">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-900 shrink-0">
                    <img 
                      src="/altaan.png" 
                      alt="Altaan Qureshi" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </div>
                  <div>
                    <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight text-gray-900">Altaan Qureshi</h1>
                    <h2 className="text-xl md:text-2xl text-orange-500 font-bold uppercase mt-1">Full Stack Developer</h2>
                  </div>
                </div>
                <div className="mt-4 md:mt-0 flex flex-col items-start md:items-end gap-1 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <span>843-305-2331</span>
                    <Phone size={14} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span>altaanqureshi756@gmail.com</span>
                    <Mail size={14} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span>github.com/Altan111</span>
                    <Github size={14} />
                  </div>
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="md:col-span-1 space-y-8">
                  <section>
                    <h3 className="text-xl font-bold uppercase border-b-2 border-gray-900 pb-1 mb-3">Profile</h3>
                    <p className="text-sm leading-relaxed text-gray-700">
                      Entry-level Full Stack Developer & AI Tools (ChatGPT) Expert with hands-on project experience in web development and AI-based workflow automation. Skilled in prompt engineering, modern web technologies, and building scalable digital solutions. Passionate about using AI to improve productivity and create smart automation systems.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-xl font-bold uppercase border-b-2 border-gray-900 pb-1 mb-3">Education</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-bold text-sm">Diploma in Computer Science & Engineering</h4>
                        <p className="text-xs text-gray-600">PK Polytechnic</p>
                        <p className="text-xs text-gray-500">July 2023 – June 2026 (Pursuing)</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-sm">Intermediate (12th)</h4>
                        <p className="text-xs text-gray-600">UP Board</p>
                        <p className="text-xs text-gray-500">2023</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-sm">High School (10th)</h4>
                        <p className="text-xs text-gray-600">UP Board</p>
                        <p className="text-xs text-gray-500">2021</p>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-xl font-bold uppercase border-b-2 border-gray-900 pb-1 mb-3">Languages</h3>
                    <ul className="text-sm text-gray-700 list-disc list-inside">
                      <li>Hindi</li>
                      <li>English</li>
                    </ul>
                  </section>
                </div>

                {/* Right Column */}
                <div className="md:col-span-2 space-y-8">
                  <section>
                    <h3 className="text-xl font-bold uppercase border-b-2 border-gray-900 pb-1 mb-3">Skills</h3>
                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                      <ul className="list-disc list-inside space-y-1">
                        <li>HTML5 / CSS3</li>
                        <li>JavaScript / React.js</li>
                        <li>Node.js / Express.js</li>
                        <li>MongoDB</li>
                        <li>REST APIs</li>
                      </ul>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Git / GitHub / VS Code</li>
                        <li>Prompt Engineering</li>
                        <li>ChatGPT Automation</li>
                        <li>Cyber Security Basics</li>
                        <li>AI Workflow Automation</li>
                      </ul>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-xl font-bold uppercase border-b-2 border-gray-900 pb-1 mb-3">Certifications</h3>
                    <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                      <li>AI Tools Workshop Mastery – Be10X</li>
                      <li>AI Fundamentals & Ecosystem Mastery – Be10X</li>
                      <li>Google Professional Cyber Security</li>
                      <li>Full Stack Web Development – Udemy</li>
                      <li>Prompt Engineering – Simplilearn</li>
                      <li>Stock Market Professional Course – GTF</li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-xl font-bold uppercase border-b-2 border-gray-900 pb-1 mb-3">Work Experience</h3>
                    
                    <div className="mb-6">
                      <h4 className="font-bold text-lg">Full Stack Web Project</h4>
                      <ul className="list-disc list-inside mt-2 text-sm text-gray-700 space-y-1">
                        <li>Developed responsive web applications using React and Node.js</li>
                        <li>Created REST APIs and integrated MongoDB database</li>
                        <li>Implemented authentication and CRUD functionality</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-bold text-lg">AI Automation Projects</h4>
                      <ul className="list-disc list-inside mt-2 text-sm text-gray-700 space-y-1">
                        <li>Designed AI-based workflow automation using ChatGPT</li>
                        <li>Created structured prompts for content and productivity systems</li>
                        <li>Built AI tools for task automation and efficiency improvement</li>
                      </ul>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-xl font-bold uppercase border-b-2 border-gray-900 pb-1 mb-3">References</h3>
                    <p className="text-sm text-gray-700">Available upon request.</p>
                  </section>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
