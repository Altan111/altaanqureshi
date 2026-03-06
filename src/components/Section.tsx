import React from "react";

type SectionProps = {
  title?: string;
  children: React.ReactNode;
};

export default function Section({ title, children }: SectionProps) {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      {title && (
        <h2 className="text-3xl font-bold mb-12 text-center text-indigo-400">
          {title}
        </h2>
      )}

      {children}
    </section>
  );
}