import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Search } from 'lucide-react';
import ResumeModal from './ResumeModal';
import SearchModal from './SearchModal';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showResume, setShowResume] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard shortcut for search (Cmd/Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowSearch(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', number: '01' },
    { name: 'Skills', href: '#skills', number: '02' },
    { name: 'Education', href: '#education', number: '03' },
    { name: 'Projects', href: '#projects', number: '04' },
    { name: 'Contact', href: '#contact', number: '05' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          scrolled ? 'bg-black/80 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-neon-green font-bold text-2xl font-mono tracking-tighter"
          >
            &lt;AQ /&gt;
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-sm font-mono text-gray-300 hover:text-neon-green transition-colors group"
              >
                <span className="text-neon-green mr-1">{link.number}.</span>
                {link.name}
              </motion.a>
            ))}

            <div className="h-6 w-px bg-gray-800 mx-2" />

            <motion.button
              onClick={() => setShowSearch(true)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="p-2 text-gray-400 hover:text-neon-green transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </motion.button>

            <motion.button
              onClick={() => setShowResume(true)}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="px-4 py-2 border border-neon-green text-neon-green text-sm font-mono rounded hover:bg-neon-green/10 transition-colors cursor-pointer"
              aria-label="Open Resume"
            >
              Resume
            </motion.button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={() => setShowSearch(true)}
              className="text-gray-400 hover:text-neon-green"
            >
              <Search size={24} />
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-neon-green">
              {isOpen ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            className="fixed inset-0 top-0 left-0 w-full h-screen bg-black/95 z-30 flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-mono text-gray-300 hover:text-neon-green"
              >
                <span className="text-neon-green block text-sm mb-1 text-center">{link.number}.</span>
                {link.name}
              </a>
            ))}
            <button
              onClick={() => {
                setIsOpen(false);
                setShowResume(true);
              }}
              className="px-8 py-3 border border-neon-green text-neon-green text-lg font-mono rounded hover:bg-neon-green/10 transition-colors mt-4"
            >
              Resume
            </button>
          </motion.div>
        )}
      </nav>

      <ResumeModal isOpen={showResume} onClose={() => setShowResume(false)} />
      <SearchModal isOpen={showSearch} onClose={() => setShowSearch(false)} />
    </>
  );
}
