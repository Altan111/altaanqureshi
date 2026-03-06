import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function BootScreen({ onComplete }: { onComplete: () => void }) {
  const [lines, setLines] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const bootSequence = [
    "System Booting...",
    "Initializing Portfolio...",
    "Loading AI Modules...",
    "Access Granted"
  ];

  useEffect(() => {
    let delay = 0;
    bootSequence.forEach((line, index) => {
      delay += Math.random() * 300 + 100;
      setTimeout(() => {
        setLines(prev => [...prev, line]);
        if (index === bootSequence.length - 1) {
          setTimeout(() => {
            setIsComplete(true);
            setTimeout(onComplete, 1000);
          }, 800);
        }
      }, delay);
    });
  }, []);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="fixed inset-0 bg-black z-[100] flex items-center justify-center font-mono text-neon-green p-10"
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-full max-w-2xl">
            {lines.map((line, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-2"
              >
                <span className="text-gray-500 mr-4">[{new Date().toLocaleTimeString()}]</span>
                <span className="text-neon-green">{line}</span>
              </motion.div>
            ))}
            <motion.div
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-3 h-5 bg-neon-green inline-block ml-2 align-middle"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
