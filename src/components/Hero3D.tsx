import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Text, OrbitControls, Float } from "@react-three/drei";

export default function Hero3D() {
  const [bootComplete, setBootComplete] = useState(false);
  const [lines, setLines] = useState<string[]>([]);

  const bootMessages = [
    "System Booting...",
    "Initializing Developer Portfolio...",
    "Loading AI Modules...",
    "Connecting Neural Interface...",
    "Access Granted"
  ];

  useEffect(() => {
    // Boot sound
    const bootSound = new Audio("/boot.mp3");
    bootSound.volume = 0.6;

    window.addEventListener(
      "click",
      () => {
        bootSound.play().catch(() => {});
      },
      { once: true }
    );

    // Boot animation text
    bootMessages.forEach((msg, i) => {
      setTimeout(() => {
        setLines((prev) => [...prev, msg]);
      }, i * 900);
    });

    // After boot complete
    setTimeout(() => {
      setBootComplete(true);

      // AI Voice Welcome
      const speech = new SpeechSynthesisUtterance(
        "Welcome to Altaan Qureshi developer portfolio"
      );

      speech.rate = 0.9;
      speech.pitch = 1;

      window.speechSynthesis.speak(speech);
    }, bootMessages.length * 900 + 1200);
  }, []);

  // Boot Screen
  if (!bootComplete) {
    return (
      <div className="fixed inset-0 bg-black text-green-400 font-mono flex items-center justify-center">
        <div>
          {lines.map((line, i) => (
            <p key={i} className="mb-2">
              {line}
            </p>
          ))}
        </div>
      </div>
    );
  }

  // 3D Hero Section
  return (
    <div style={{ height: "400px" }}>
      <Canvas>
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 2, 1]} />

        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <Text
            fontSize={1}
            color="#00ffff"
            anchorX="center"
            anchorY="middle"
          >
            Altaan Qureshi
          </Text>
        </Float>

        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}