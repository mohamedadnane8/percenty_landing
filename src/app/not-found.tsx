import { Mascot } from "@/components/mascot";
import { SpeechBubble } from "@/components/speech-bubble";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-16 text-center md:py-24">
      <SpeechBubble size="large" tail="none">
        Zzz...
      </SpeechBubble>
      <Mascot mood="sleep" sizes="220px" className="mt-2 w-52" />
      <h1 className="mt-4 text-4xl font-black tracking-tight text-pine">This page isn&apos;t here.</h1>
      {/* A page load, not next/link: see src/proxy.ts */}
      <a href="/" className="mt-6 rounded-full bg-pine px-6 py-3 font-extrabold text-cream transition hover:bg-forest">
        Back to Percenty
      </a>
    </div>
  );
}
