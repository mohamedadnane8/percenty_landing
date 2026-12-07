"use client";

import { useState } from "react";
import { Mascot, type Mood } from "./mascot";
import { SpeechBubble } from "./speech-bubble";

// A small working copy of a challenge race: you against Sara on one habit, Monday to Sunday. The wording is the app's
// own, from the challenges strings. "Skip to the end of the week" is the demo's.
type Step = "day" | "logged" | "result";

// D shown up, X missed, O today and still open, U still to come. A race draws the full habit and the 2-minute version
// alike, as the app does, since both score one point.
const looks = {
  D: "bg-heat-full",
  X: "bg-heat-missed",
  O: "ring-2 ring-hint ring-inset",
  U: "ring-[1.5px] ring-hint/25 ring-inset",
};

type Day = keyof typeof looks;

interface Scene {
  you: Day[];
  sara: Day[];
  pill: string;
  ahead?: boolean;
  dayLine: string;
  mood: Mood;
  bubble: string;
  action: string;
  next: Step;
}

const days = (letters: string) => [...letters] as Day[];

const scenes: Record<Step, Scene> = {
  day: {
    you: days("DDDOUUU"),
    sara: days("DXDDUUU"),
    pill: "Tied",
    dayLine: "Day 4 of 7",
    mood: "happy",
    bubble: "Sara showed up today, so it's 3–3. Your move!",
    action: "Read one page",
    next: "logged",
  },
  logged: {
    you: days("DDDDUUU"),
    sara: days("DXDDUUU"),
    pill: "Ahead by 1",
    ahead: true,
    dayLine: "Day 4 of 7",
    mood: "excited",
    bubble: "4–3! You're back ahead of Sara.",
    action: "Skip to the end of the week",
    next: "result",
  },
  result: {
    you: days("DDDDDXD"),
    sara: days("DXDDDDX"),
    pill: "Finished",
    dayLine: "You beat Sara this week",
    mood: "excited",
    bubble: "You won the week!",
    action: "Rematch",
    next: "day",
  },
};

const moods: Mood[] = ["happy", "excited"];

const scored = (day: Day) => day === "D";

// One point for each day shown up, full or 2-minute alike
const score = (lane: Day[]) => lane.filter(scored).length;

const grid = "grid grid-cols-[2.75rem_repeat(7,minmax(0,1fr))_1.625rem] items-center gap-[5px] sm:grid-cols-[3rem_repeat(7,minmax(0,1fr))_1.75rem] sm:gap-1.5";

// The app's tick on a day shown up (Eva's checkmark-outline, as RaceLanes draws it)
function Tick() {
  return (
    <svg viewBox="0 0 24 24" className="size-[0.9375rem] fill-white">
      <path d="M9.86 18a1 1 0 0 1-.73-.32l-4.86-5.17a1 1 0 1 1 1.46-1.37l4.12 4.39 8.41-9.2a1 1 0 1 1 1.48 1.34l-9.14 10a1 1 0 0 1-.73.33z" />
    </svg>
  );
}

function Lane({ name, lane, before, trailing }: { name: string; lane: Day[]; before: Day[]; trailing: boolean }) {
  return (
    <div className={grid}>
      <span className="text-sm font-extrabold sm:text-base">{name}</span>
      {lane.map((day, index) => (
        // A day that fills during the demo pops in. The key changes with the day, so it pops once.
        <span
          key={`${index}${day}`}
          className={`grid h-[1.875rem] place-items-center rounded-[9px] sm:h-[2.125rem] ${looks[day]} ${scored(day) && day !== before[index] ? "pop" : ""}`}
        >
          {scored(day) && <Tick />}
        </span>
      ))}
      <span className={`text-right text-lg font-black sm:text-xl ${trailing ? "text-muted" : "text-pine"}`}>{score(lane)}</span>
    </div>
  );
}

export function ChallengeRaceDemo() {
  const [step, setStep] = useState<Step>("day");
  const scene = scenes[step];
  const mine = score(scene.you);
  const theirs = score(scene.sara);

  return (
    <div className="rounded-[1.75rem] bg-white px-4 pt-4 pb-[1.125rem] shadow-lift sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <p className="font-black text-pine sm:text-lg">
          <span aria-hidden="true">📖 </span>Read 20 pages
        </p>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-sm font-extrabold ${scene.ahead ? "bg-note text-note-ink" : "bg-sand text-pine"}`}>
          {scene.pill}
        </span>
      </div>
      <p className="mt-0.5 text-sm text-muted">{scene.dayLine}</p>

      {/* For the eye. The score below says the same to a screen reader. */}
      <div aria-hidden="true">
        <div className={`${grid} mt-3 text-center text-[0.6875rem] font-extrabold text-muted sm:text-xs`}>
          <span />
          {["M", "T", "W", "T", "F", "S", "S"].map((letter, index) => (
            <span key={index}>{letter}</span>
          ))}
          <span />
        </div>
        <div className="mt-2 flex flex-col gap-2">
          <Lane name="You" lane={scene.you} before={scenes.day.you} trailing={mine < theirs} />
          <Lane name="Sara" lane={scene.sara} before={scenes.day.sara} trailing={theirs < mine} />
        </div>
      </div>
      <p role="status" className="sr-only">{`You ${mine}, Sara ${theirs}`}</p>

      {/* Room for the longest line, three lines on the narrowest phones, so the button stays put from step to step */}
      <div className="mt-4 flex min-h-[6.5rem] items-end gap-2 max-[359px]:min-h-[7.5rem]">
        <div className="relative size-[4.75rem] shrink-0 sm:size-[5.25rem]">
          {moods.map((mood) => (
            <Mascot
              key={mood}
              mood={mood}
              sizes="110px"
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${
                mood === scene.mood ? "opacity-100" : "opacity-0"
              } ${mood === "excited" ? "scale-[1.3]" : ""}`}
            />
          ))}
        </div>
        <div aria-live="polite" className="mb-7 min-w-0">
          <SpeechBubble key={step} tone="cream" className="pop">
            {scene.bubble}
          </SpeechBubble>
        </div>
      </div>

      {/* The bet, then who owes it. Both are the same height. */}
      <div aria-live="polite" className="mt-2.5">
        {step === "result" ? (
          <p className="flex min-h-11 items-center justify-between gap-3 rounded-2xl bg-note px-3.5 py-2 text-note-ink">
            <span className="font-extrabold">Sara owes you</span>
            <span className="text-[1.0625rem] font-black">
              <span aria-hidden="true">☕ </span>A coffee
            </span>
          </p>
        ) : (
          <p className="flex min-h-11 items-center rounded-xl bg-note px-3 py-2 text-sm text-note-ink sm:text-[0.9375rem]">
            <span>
              <span aria-hidden="true">☕ </span>The one behind buys a coffee
            </span>
          </p>
        )}
      </div>

      {/* One button through all three steps, so keyboard focus stays on it */}
      <button
        type="button"
        onClick={() => setStep(scene.next)}
        className={`mt-3 min-h-13 w-full rounded-full px-3 py-2.5 text-[1.0625rem] transition hover:-translate-y-0.5 ${
          step === "result" ? "bg-sage font-extrabold text-pine" : "bg-forest font-black text-white"
        }`}
      >
        {scene.action}
      </button>
    </div>
  );
}
