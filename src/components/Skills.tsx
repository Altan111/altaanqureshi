import React from 'react';
import { motion } from 'motion/react';
import { Code, Database, Terminal, Cpu, Globe, Lock, Server, Wrench } from 'lucide-react';

const skills = [
  {
    category: "Frontend Development",
    icon: <Globe className="text-neon-cyan" />,
    items: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Responsive Design"]
  },
  {
    category: "Backend Development",
    icon: <Server className="text-neon-purple" />,
    items: ["Node.js", "Express.js", "REST APIs", "API Integration", "Auth & Authorization"]
  },
  {
    category: "Database",
    icon: <Database className="text-blue-500" />,
    items: ["MongoDB", "Mongoose", "Database Design"]
  },
  {
    category: "AI & Automation",
    icon: <Cpu className="text-neon-green" />,
    items: ["ChatGPT Advanced", "Prompt Engineering", "Workflow Automation", "AI Tools Integration", "LLM Optimization"]
  },
  {
    category: "Developer Tools",
    icon: <Terminal className="text-yellow-500" />,
    items: ["Git", "GitHub", "VS Code", "Vercel", "Postman"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-black/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            <span className="text-neon-green">02.</span> SKILLS
          </h2>
          <div className="h-px bg-gray-800 flex-1" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-900/50 border border-gray-800 p-6 rounded-xl hover:border-neon-green/50 transition-colors group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gray-800 rounded-lg group-hover:bg-gray-700 transition-colors">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-bold font-display text-white">{skill.category}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1 bg-gray-800/50 text-gray-300 text-sm font-mono rounded border border-gray-700 hover:text-neon-green hover:border-neon-green/30 transition-all cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
