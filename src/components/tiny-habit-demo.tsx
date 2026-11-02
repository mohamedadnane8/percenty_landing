"use client";

import { useState } from "react";
import { Mascot, type Mood } from "./mascot";
import { SpeechBubble } from "./speech-bubble";

// A small working copy of the app's session flow. The wording is the app's own, from the habitSession strings.
type Step = "idle" | "tiny" | "enough" | "going" | "full";

const scenes: Record<Step, { mood: Mood; bubble: string }> = {
  idle: { mood: "rest", bubble: "Some days, one page is enough." },
  tiny: { mood: "happy", bubble: "You did it! 🌱" },
  enough: { mood: "rest", bubble: "Small steps count. See you soon 🌱" },
  going: { mood: "happy", bubble: "Take your time. I'm right here." },
  full: { mood: "excited", bubble: "You did the whole thing! 💚" },
};

const moods: Mood[] = ["rest", "happy", "excited"];

// The days before today in the same row: light is the tiny version, dark is the full habit
const week = ["bg-heat-full", "bg-heat-tiny", "bg-heat-full", "bg-heat-tiny", "bg-heat-tiny", "bg-heat-full"];

function ActionButton({ children, onClick, quiet }: { children: React.ReactNode; onClick: () => void; quiet?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-12 flex-1 rounded-full px-5 py-2.5 font-extrabold transition hover:-translate-y-0.5 ${
        quiet ? "bg-sage text-pine" : "bg-forest text-white"
      }`}
    >
      {children}
    </button>
  );
}

export function TinyHabitDemo() {
  const [step, setStep] = useState<Step>("idle");
  const scene = scenes[step];
  const loggedTiny = step === "tiny" || step === "enough" || step === "going";
  const today = step === "full" ? "bg-heat-full" : loggedTiny ? "bg-heat-tiny" : "bg-heat-empty";

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="flex items-end gap-1">
        <div className="relative size-32 shrink-0 sm:size-40">
          {moods.map((mood) => (
            <Mascot
              key={mood}
              mood={mood}
              sizes="160px"
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${
                mood === scene.mood ? "opacity-100" : "opacity-0"
              } ${mood === "excited" ? "scale-[1.3]" : ""}`}
            />
          ))}
        </div>
        <div aria-live="polite" className="mb-14 min-h-14 sm:mb-20">
          <SpeechBubble key={step} size="large" className="pop">
            {scene.bubble}
          </SpeechBubble>
        </div>
      </div>

      <div className="-mt-2 rounded-2xl bg-white p-5 shadow-lift sm:p-6">
        <div className="flex items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-cream text-2xl" aria-hidden="true">
            📖
          </span>
          <div>
            <p className="text-lg leading-snug font-extrabold">Read 20 pages</p>
            <p className="text-muted">Tiny version: Read one page</p>
            {step !== "idle" && (
              <p className="mt-2 inline-block rounded-xl bg-leaf-soft px-2 py-0.5 text-sm font-bold text-forest">
                {step === "full" ? "Full Done" : "Mini Done"}
              </p>
            )}
          </div>
        </div>

        <div className="mt-5 flex gap-1.5" aria-hidden="true">
          {week.map((fill, index) => (
            <span key={index} className={`aspect-square flex-1 rounded-[6px] ${fill}`} />
          ))}
          <span key={today} className={`pop aspect-square flex-1 rounded-[6px] ring-2 ring-[#6b7280] ${today}`} />
        </div>

        <div className="mt-5">
          {step === "idle" && (
            <div className="flex">
              <ActionButton onClick={() => setStep("tiny")}>Read one page</ActionButton>
            </div>
          )}
          {step === "tiny" && (
            <>
              <p className="mb-3 font-bold text-pine">Up for a little more?</p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <ActionButton onClick={() => setStep("going")}>Keep going</ActionButton>
                <ActionButton quiet onClick={() => setStep("enough")}>
                  I&apos;m good for today
                </ActionButton>
              </div>
            </>
          )}
          {step === "going" && (
            <div className="flex">
              <ActionButton onClick={() => setStep("full")}>I did it</ActionButton>
            </div>
          )}
          {(step === "enough" || step === "full") && (
            <div className="flex items-center justify-between gap-3">
              <p className="font-bold text-pine">{step === "full" ? "That's today, in dark green." : "That still counts toward your streak."}</p>
              <button
                type="button"
                onClick={() => setStep("idle")}
                className="shrink-0 rounded-full px-3 py-2 font-bold text-forest underline underline-offset-2"
              >
                Try again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
