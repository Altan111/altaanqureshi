import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Terminal as TerminalIcon, X, Minus, Square } from 'lucide-react';

export default function Terminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Array<{ type: 'input' | 'output', content: string }>>([
    { type: 'output', content: 'Welcome to AltaanOS Terminal v1.0.0' },
    { type: 'output', content: 'Type "help" to see available commands.' }
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const handleCommand = (cmd: string) => {
    const cleanCmd = cmd.trim().toLowerCase();
    let output = '';

    switch (cleanCmd) {
      case 'help':
        output = `Available commands:
  help            - Show this help message
  about           - Display profile info
  skills          - List technical skills
  projects        - View key projects
  certifications  - List earned certifications
  contact         - Show contact details
  github          - Open GitHub profile
  clear           - Clear terminal screen`;
        break;
      case 'about':
        output = `Altaan Qureshi
Full Stack Developer | AI Tools & ChatGPT Expert | Prompt Engineer
Passionate about building scalable digital solutions and AI automation.`;
        break;
      case 'skills':
        output = `Frontend: HTML, CSS, JavaScript, React.js
Backend: Node.js, Express.js, MongoDB
AI & Tools: ChatGPT, Prompt Engineering, AI Workflow Automation
Security: Cyber Security Fundamentals`;
        break;
      case 'projects':
        output = `1. Full Stack Web Project (React, Node.js, MongoDB)
2. AI Automation Workflows (ChatGPT, Python)
3. Portfolio Website (React, Three.js)`;
        break;
      case 'certifications':
        output = `• Google Professional Cyber Security
• Be10X AI Tools Mastery
• Be10X AI Fundamentals
• Simplilearn Prompt Engineering
• Udemy Full Stack Development`;
        break;
      case 'contact':
        output = `Email: altaanqureshi756@gmail.com
LinkedIn: linkedin.com/in/altaan-qureshi
Phone: 843-305-2331`;
        break;
      case 'github':
        output = 'Opening GitHub profile...';
        window.open('https://github.com/Altan111', '_blank');
        break;
      case 'clear':
        setHistory([]);
        return;
      default:
        output = `Command not found: ${cleanCmd}. Type "help" for available commands.`;
    }

    setHistory(prev => [
      ...prev, 
      { type: 'input', content: cmd },
      { type: 'output', content: output }
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleCommand(input);
    setInput('');
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  return (
    <section className="py-20 px-4 bg-black/90">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#0c0c0c] border border-gray-800 rounded-lg overflow-hidden shadow-2xl font-mono text-sm md:text-base"
        >
          {/* Terminal Header */}
          <div className="bg-gray-900 px-4 py-2 flex items-center justify-between border-b border-gray-800">
            <div className="flex items-center gap-2 text-gray-400">
              <TerminalIcon size={16} />
              <span>altaan@portfolio: ~</span>
            </div>
            <div className="flex items-center gap-2">
              <Minus size={16} className="text-gray-500 hover:text-white cursor-pointer" />
              <Square size={14} className="text-gray-500 hover:text-white cursor-pointer" />
              <X size={16} className="text-gray-500 hover:text-red-500 cursor-pointer" />
            </div>
          </div>

          {/* Terminal Body */}
          <div 
            className="p-6 h-[400px] overflow-y-auto custom-scrollbar"
            onClick={() => inputRef.current?.focus()}
          >
            {history.map((entry, i) => (
              <div key={i} className="mb-2">
                {entry.type === 'input' ? (
                  <div className="flex items-center gap-2 text-neon-green">
                    <span>➜</span>
                    <span>~</span>
                    <span className="text-white">{entry.content}</span>
                  </div>
                ) : (
                  <div className="text-gray-300 whitespace-pre-wrap ml-6">{entry.content}</div>
                )}
              </div>
            ))}
            
            <form onSubmit={handleSubmit} className="flex items-center gap-2 text-neon-green mt-2">
              <span>➜</span>
              <span>~</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="bg-transparent border-none outline-none text-white flex-1 focus:ring-0"
                autoFocus
              />
            </form>
            <div ref={bottomRef} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
