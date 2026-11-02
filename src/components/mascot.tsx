import Image from "next/image";
import excited from "@/assets/mascot/excited_char.png";
import happy from "@/assets/mascot/happy_char.png";
import rest from "@/assets/mascot/rest_char.png";
import sleep from "@/assets/mascot/sleep_char.png";

const art = { excited, happy, rest, sleep };

export type Mood = keyof typeof art;

interface MascotProps {
  mood: Mood;
  className?: string;
  // The art is decoration almost everywhere, so it stays out of the accessibility tree unless given a description
  alt?: string;
  sizes?: string;
  preload?: boolean;
}

export function Mascot({ mood, className, alt = "", sizes = "260px", preload }: MascotProps) {
  return <Image src={art[mood]} alt={alt} className={className} sizes={sizes} preload={preload} />;
}
