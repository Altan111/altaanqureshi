import { useEffect, useState } from "react";

export default function BootScreen({ onFinish }) {
  const lines = [
    "System Booting...",
    "Initializing Portfolio...",
    "Loading AI Modules...",
    "Access Granted"
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < lines.length) {
      setTimeout(() => setIndex(index + 1), 1200);
    } else {
      setTimeout(onFinish, 1000);
    }
  }, [index]);

  return (
    <div className="fixed inset-0 bg-black text-green-400 font-mono flex items-center justify-center">
      <div>
        {lines.slice(0, index).map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    </div>
  );
}