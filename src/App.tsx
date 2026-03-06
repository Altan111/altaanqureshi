import React, { Suspense, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';
import Background3D from './components/Background3D';
import BootScreen from './components/BootScreen';
import Certifications from './components/Certifications';
import Terminal from './components/Terminal';
import GithubStats from './components/GithubStats';

export default function App() {
  const [bootComplete, setBootComplete] = useState(false);

  return (
    <div className="relative min-h-screen">
      {!bootComplete && <BootScreen onComplete={() => setBootComplete(true)} />}
      
      <div className={`transition-opacity duration-1000 ${bootComplete ? 'opacity-100' : 'opacity-0'}`}>
        <div className="scanline" />
        <Navbar />
        
        <main>
          <Suspense fallback={<div className="h-screen w-full bg-black" />}>
            <Background3D />
          </Suspense>
          
          <Hero />
          <Terminal />
          <About />
          <Skills />
          <Education />
          <Projects />
          <GithubStats />
          <Certifications />
          <Contact />
        </main>

        <Chatbot />
      </div>
    </div>
  );
}
