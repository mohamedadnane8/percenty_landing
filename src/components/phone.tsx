import Image, { type StaticImageData } from "next/image";

interface PhoneProps {
  src: StaticImageData;
  alt: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
}

// A real app screen in a simple device outline. The screenshot already includes the status bar and island.
export function Phone({ src, alt, className = "", sizes = "(max-width: 768px) 70vw, 320px", preload }: PhoneProps) {
  return (
    <div className={`rounded-[3rem] bg-ink p-[9px] shadow-phone ${className}`}>
      <Image src={src} alt={alt} sizes={sizes} quality={90} preload={preload} className="h-auto w-full rounded-[2.5rem]" />
    </div>
  );
}
