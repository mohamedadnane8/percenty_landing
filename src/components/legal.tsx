import { Mascot, type Mood } from "./mascot";
import { SpeechBubble } from "./speech-bubble";

// A fact nobody has verified yet. It is deliberately loud, so it cannot be mistaken for a real statement.
// Filling in the matching value in lib/site.ts makes the note disappear.
export function ToConfirm({ children }: { children: React.ReactNode }) {
  return (
    <mark className="rounded-md bg-note px-1.5 py-0.5 font-bold text-note-ink ring-1 ring-note-ink/25">
      [To confirm: {children}]
    </mark>
  );
}

export function PageIntro({
  title,
  bubble,
  mood,
  children,
}: {
  title: string;
  bubble: string;
  mood: Mood;
  children?: React.ReactNode;
}) {
  return (
    <header>
      <div className="flex items-end">
        <SpeechBubble tail="right" className="mb-14 -mr-2 sm:mb-20">
          {bubble}
        </SpeechBubble>
        <Mascot mood={mood} sizes="130px" className="w-24 shrink-0 sm:w-32" preload />
      </div>
      <h1 className="mt-2 text-[clamp(2.5rem,6vw,3.75rem)] leading-[1.04] font-black tracking-tight text-balance text-pine">{title}</h1>
      {children}
    </header>
  );
}
