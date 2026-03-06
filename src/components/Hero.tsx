import React, { useState } from "react";
import { motion } from "motion/react";
import { Typewriter } from "react-simple-typewriter";
import { ChevronDown, Terminal, Cpu, Shield, Download, ExternalLink } from "lucide-react";
import ResumeModal from "./ResumeModal";

export default function Hero() {
  const [showResume, setShowResume] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden px-6 bg-black"
    >
      {/* Grid background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f0_1px,transparent_1px),linear-gradient(to_bottom,#0f0_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">

        {/* LEFT TEXT */}
        <div className="text-left space-y-8 order-2 lg:order-1">

          {/* Status */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-3 px-4 py-2 border-l-4 border-green-400 bg-gray-900/80 font-mono text-green-400"
          >
            <span className="h-3 w-3 bg-green-400 rounded-full animate-pulse"></span>
            System_Status: Online
          </motion.div>

          {/* Title */}
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-mono text-gray-400">
              &gt; Initiating User Profile...
            </h2>

            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
              ALTAAN <br />
              <span className="text-green-400">QURESHI</span>
            </h1>

            <div className="h-12 flex items-center text-lg md:text-2xl font-mono text-green-400">
              <span className="mr-3">root@altaan:~$</span>
              <Typewriter
                words={[
                  "Full Stack Developer",
                  "AI Tools & ChatGPT Expert",
                  "Prompt Engineer",
                  "Cyber Security Fundamentals",
                ]}
                loop={0}
                cursor
                cursorStyle="_"
                typeSpeed={50}
                deleteSpeed={30}
                delaySpeed={1500}
              />
            </div>
          </div>

          {/* Description */}
          <div className="p-6 border border-gray-800 bg-gray-900/50 backdrop-blur-md">
            <p className="font-mono text-sm md:text-base text-gray-300 leading-relaxed">
              <span className="text-cyan-400">const mission =</span>{" "}
              <span className="text-yellow-400">
                "Building the future with Code & AI"
              </span>
              ;
              <br />
              <br />
              I fuse <b>Full Stack Engineering</b> with <b>AI systems</b> to
              build scalable and intelligent software solutions.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">

            <a
              href="#projects"
              className="px-6 py-3 border border-green-400 text-green-400 font-mono hover:bg-green-400 hover:text-black transition"
            >
              [ VIEW_PROJECTS ]
            </a>

            <a
              href="/resume.pdf"
              download
              className="px-6 py-3 border border-cyan-400 text-cyan-400 font-mono hover:bg-cyan-400/10 transition"
            >
              [ DOWNLOAD_RESUME ]
            </a>

            <a
              href="#contact"
              className="px-6 py-3 border border-gray-500 text-gray-300 font-mono hover:border-purple-400 hover:text-purple-400 transition"
            >
              [ CONTACT ]
            </a>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center lg:justify-end order-1 lg:order-2"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">

            <div className="absolute inset-0 border-2 border-dashed border-green-400/30 rounded-full animate-spin"></div>

            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-green-400 bg-black shadow-lg">

              <img
                src="/profile.jpg"
                alt="Altaan Qureshi"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://ui-avatars.com/api/?name=Altaan+Qureshi&background=000&color=00ff41&size=512";
                }}
              />

            </div>

            {/* Floating tags */}
            <div className="absolute top-2 -right-4 bg-black border border-green-400 text-green-400 px-3 py-1 text-xs font-mono flex items-center gap-1">
              <Cpu size={14} /> AI_CORE
            </div>

            <div className="absolute bottom-6 -left-6 bg-black border border-cyan-400 text-cyan-400 px-3 py-1 text-xs font-mono flex items-center gap-1">
              <Shield size={14} /> SECURE
            </div>

          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-green-400 flex flex-col items-center"
      >
        <span className="text-xs font-mono">Scroll_Down</span>
        <ChevronDown size={24} />
      </motion.div>

      <ResumeModal isOpen={showResume} onClose={() => setShowResume(false)} />
    </section>
  );
}
