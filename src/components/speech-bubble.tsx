import type { ReactNode } from "react";

interface SpeechBubbleProps {
  children: ReactNode;
  // Which bottom corner is square, pointing at whoever is talking. Same shape as the app's SpeechBubble.
  tail?: "left" | "right" | "none";
  tone?: "sage" | "white" | "cream";
  size?: "default" | "large";
  className?: string;
}

const tones = {
  sage: "bg-sage",
  white: "bg-white shadow-card",
  cream: "bg-cream",
};

const tails = {
  left: "rounded-bl-none",
  right: "rounded-br-none",
  none: "",
};

export function SpeechBubble({ children, tail = "left", tone = "sage", size = "default", className = "" }: SpeechBubbleProps) {
  const text = size === "large" ? "px-5 py-3 text-2xl leading-7" : "px-4 py-2.5 text-xl leading-6";
  return (
    <p className={`inline-block rounded-[18px] font-hand text-[#272727] ${text} ${tones[tone]} ${tails[tail]} ${className}`}>
      {children}
    </p>
  );
}
