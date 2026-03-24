"use client";

interface SectionBorderProps {
  className?: string;
}

export default function SectionBorder({ className = "" }: SectionBorderProps) {
  return (
    <div
      className={`border-b border-dashed dark:border-white/6 border-black/6 ${className}`}
    />
  );
}
