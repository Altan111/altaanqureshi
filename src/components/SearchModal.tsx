import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowRight, Command } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(portfolioData);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.trim() === '') {
      setResults(portfolioData);
    } else {
      const lowerQuery = query.toLowerCase();
      const filtered = portfolioData.filter(item => 
        item.title.toLowerCase().includes(lowerQuery) || 
        item.content.toLowerCase().includes(lowerQuery) ||
        item.category.toLowerCase().includes(lowerQuery)
      );
      setResults(filtered);
    }
  }, [query]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: -20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: -20 }}
          className="w-full max-w-2xl bg-black border border-neon-green/50 rounded-lg shadow-[0_0_30px_rgba(0,255,65,0.2)] overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          {/* Search Header */}
          <div className="flex items-center gap-3 p-4 border-b border-neon-green/30 bg-neon-green/5">
            <Search className="text-neon-green w-5 h-5" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search skills, projects, details..."
              className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-500 font-mono text-lg"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button 
              onClick={onClose}
              className="p-1 hover:bg-white/10 rounded transition-colors"
            >
              <div className="text-xs font-mono text-gray-500 border border-gray-700 rounded px-2 py-1 flex items-center gap-1">
                <span>ESC</span>
              </div>
            </button>
          </div>

          {/* Results List */}
          <div className="max-h-[60vh] overflow-y-auto custom-scrollbar p-2">
            {results.length > 0 ? (
              <div className="space-y-1">
                {results.map((item) => (
                  <a
                    key={item.id}
                    href={item.link}
                    onClick={onClose}
                    className="flex items-start gap-4 p-3 rounded hover:bg-neon-green/10 group transition-colors border border-transparent hover:border-neon-green/20"
                  >
                    <div className="mt-1 text-neon-green/70 group-hover:text-neon-green transition-colors">
                      <item.icon size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-mono font-bold text-white group-hover:text-neon-green transition-colors">
                          {item.title}
                        </h3>
                        <span className="text-[10px] px-1.5 py-0.5 rounded border border-gray-700 text-gray-400 font-mono uppercase">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 line-clamp-2">
                        {item.content}
                      </p>
                    </div>
                    <div className="self-center opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0">
                      <ArrowRight size={16} className="text-neon-green" />
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-gray-500 font-mono">
                <p>No results found for "{query}"</p>
                <p className="text-sm mt-2">Try searching for "React", "Email", or "Education"</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-neon-green/20 bg-black/50 flex justify-between items-center text-xs text-gray-500 font-mono">
            <div className="flex gap-4">
              <span>Search System v1.0</span>
              <span className="text-neon-green">● Online</span>
            </div>
            <div>
              {results.length} results found
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
