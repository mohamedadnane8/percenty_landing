"use client";

import { getImageProps } from "next/image";
import { useEffect, useId, useState } from "react";
import excitedArt from "@/assets/mascot/excited_char.png";
import { FIRST_GOALS, type FirstGoal } from "@/lib/first-habits";
import { site } from "@/lib/site";
import { Mascot } from "./mascot";
import { SpeechBubble } from "./speech-bubble";
import { AndroidComing, useDevice } from "./store-buttons";

// "Or try it first": the visitor picks one of the onboarding goals, one of its habits, and optionally a friend's first name,
// and sees their first habit ready to start. Behaviour and look from the landing board (planning/designs/landing, Main and Desktop).
// Nothing typed leaves the page: no request, no storage, and the name never goes into a link or the invite text.
//
// Wording: the goal and habit prompts, "On busy days", the result title and the mascot's line are the app's onboarding strings
// (OnePercent_MobileApp/src/localization/translations/en.json). The rest is from the board, still Adnane's to confirm.

// founder/marketing.md §4.3, the invite message. Fixed text: it never carries anything the visitor typed.
const inviteText = `I'm starting a tiny habit and I'd rather not do it alone. Do it with me on Percenty? It's free: ${site.url}`;

// The app's onboarding.save.speech, with its line break
const cheer = "I'll be cheering\nyou on! 🎉";

const NAME_MAX = 30;

// The result's mascot, at the size it is shown
const MASCOT_SIZES = "92px";

type InviteState = "idle" | "copied" | "manual";

// The new habit's first week, starting today: the weekday letters only, since every day is still empty
function weekFrom(start: number) {
  const letter = new Intl.DateTimeFormat("en", { weekday: "narrow" });
  return Array.from({ length: 7 }, (_, offset) => {
    const day = new Date(start);
    day.setDate(day.getDate() + offset);
    return letter.format(day);
  });
}

interface TryItCardProps {
  // The App Store link "Start it in Percenty" opens, with the page's campaign tag
  storeHref: string;
  // The page shows its App Store QR code next to the card on computers (StoreButtons does). The result is then a short
  // one inside the card that points at the code, as on the Desktop board, instead of the phone's full result with a
  // button a computer can't install from: the hero then fits about one screen.
  besideQr?: boolean;
  className?: string;
}

export function TryItCard({ storeHref, besideQr = false, className = "" }: TryItCardProps) {
  const [goalKey, setGoalKey] = useState<FirstGoal["key"] | null>(null);
  const [habitKey, setHabitKey] = useState<string | null>(null);
  // Read when the habit is picked, in the click, so rendering never reads the clock
  const [weekStart, setWeekStart] = useState(0);
  const [name, setName] = useState("");
  const [invite, setInvite] = useState<InviteState>("idle");

  // Null until the page has hydrated, which is before anyone can pick a habit
  const device = useDevice();
  const compact = besideQr && device === "computer";
  // On Android the App Store can't install anything: Google Play once it's listed, until then the "coming" line
  const startHref = device === "android" ? site.googlePlayUrl : storeHref;

  // The result's mascot is fetched once the page is idle, so using the card sends no request at all and the result
  // shows complete. Same file and sizes as the <Mascot> below, so the browser reuses it. Not a <link rel=preload>:
  // Chrome warns about a preload the page doesn't show within seconds. The short result has no mascot, so none then.
  const warmMascot = device !== null && !compact;
  useEffect(() => {
    if (!warmMascot) return;
    const warm = () => {
      const { props } = getImageProps({ src: excitedArt, alt: "", sizes: MASCOT_SIZES });
      const image = new Image();
      image.sizes = props.sizes ?? "";
      image.srcset = props.srcSet ?? "";
      image.src = props.src;
    };
    if (typeof window.requestIdleCallback === "function") {
      const handle = window.requestIdleCallback(warm, { timeout: 4000 });
      return () => window.cancelIdleCallback(handle);
    }
    const handle = window.setTimeout(warm, 1500);
    return () => window.clearTimeout(handle);
  }, [warmMascot]);

  const id = useId();
  const ids = {
    title: `${id}-title`,
    goals: `${id}-goals`,
    habits: `${id}-habits`,
    habitsHint: `${id}-habits-hint`,
    friend: `${id}-friend`,
    friendHint: `${id}-friend-hint`,
    result: `${id}-result`,
  };

  const goal = FIRST_GOALS.find((each) => each.key === goalKey);
  const habit = goal?.habits.find((each) => each.key === habitKey);
  const friend = name.trim().replace(/\s+/g, " ");
  const n = site.checkInAfterDays;

  function pickGoal(key: FirstGoal["key"]) {
    if (key === goalKey) return;
    setGoalKey(key);
    setHabitKey(null);
    setInvite("idle");
  }

  function pickHabit(key: string) {
    setHabitKey(key);
    setWeekStart(Date.now());
  }

  async function sendInvite() {
    if (typeof navigator.share === "function" && (!navigator.canShare || navigator.canShare({ text: inviteText }))) {
      try {
        await navigator.share({ text: inviteText });
        return;
      } catch (error) {
        // Closing the share sheet is a choice, not a failure
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(inviteText);
      setInvite("copied");
    } catch {
      setInvite("manual");
    }
  }

  const friendLine = friend ? (
    <>
      <b>With {friend}</b> · {friend} sees your days, cheers you on, and checks in after {n} missed days in a row.
    </>
  ) : (
    <>
      <b>With a friend</b> · they see your days, cheer you on, and check in after {n} missed days in a row.
    </>
  );

  const inviteButton = friend && (
    <>
      <button
        type="button"
        onClick={sendInvite}
        className={`flex w-full items-center justify-center rounded-full px-5 py-2 text-center font-extrabold break-words text-cream ring-2 ring-cream/70 transition ring-inset hover:bg-cream/10 ${
          compact ? "mt-3 min-h-11 text-[15px]" : "mt-2.5 min-h-13 text-base"
        }`}
      >
        Send {friend} the invite
      </button>
      <div role="status" className="text-center text-sm font-bold">
        {invite === "copied" && <p className="mt-2">Copied</p>}
        {invite === "manual" && (
          <div className="mt-3 text-left">
            <p>Copy this and send it to {friend}:</p>
            <p className="mt-1.5 rounded-xl bg-cream p-3 font-semibold text-pine select-all">{inviteText}</p>
          </div>
        )}
      </div>
    </>
  );

  return (
    <div className={`@container ${className}`}>
      <section
        aria-labelledby={ids.title}
        className={`rounded-[28px] bg-white px-[18px] pt-[22px] pb-6 text-pine shadow-lift @md:rounded-[32px] ${compact ? "@md:p-[22px]" : "@md:p-[26px]"}`}
      >
        <p id={ids.title} className="font-hand text-[22px] leading-tight text-forest @md:text-2xl">
          {/* "taps" is the word in the HTML. With a mouse or trackpad the second span shows "clicks" instead, from CSS. */}
          Or try it first, in 3 <span className="pointer-fine:hidden">taps</span>
          <span className="hidden pointer-fine:inline pointer-fine:before:content-['clicks']" />
        </p>

        <h2 id={ids.goals} className="mt-1 mb-3 text-[21px] leading-tight font-black @md:text-[22px]">
          What&apos;s one goal you have?
        </h2>
        <div role="group" aria-labelledby={ids.goals} className="grid grid-cols-2 gap-2">
          {FIRST_GOALS.map((each) => {
            const on = each.key === goalKey;
            return (
              <button
                key={each.key}
                type="button"
                aria-pressed={on}
                onClick={() => pickGoal(each.key)}
                className={`flex items-center gap-1.5 rounded-2xl px-3 text-left text-[15px] leading-tight font-extrabold transition @md:rounded-[14px] ${
                  compact ? "min-h-10 py-2" : "min-h-12 py-2.5"
                } ${on ? "bg-forest text-white" : "bg-sage text-pine hover:-translate-y-0.5"}`}
              >
                <span aria-hidden="true">{each.emoji}</span>
                {each.label}
              </button>
            );
          })}
        </div>

        {goal && (
          <>
            <h2
              id={ids.habits}
              className={`text-[21px] leading-tight font-black @md:text-[22px] ${compact ? "mt-4 mb-2" : "mt-[22px] @md:mt-5"}`}
            >
              Choose your first habit
            </h2>
            {/* Left to screen readers in the short layout, where every habit's busy-day line says it already */}
            <p id={ids.habitsHint} className={compact ? "sr-only" : "mt-0.5 mb-2.5 text-[15px] text-muted"}>
              Each one has an easy version for busy days.
            </p>
            <div role="group" aria-labelledby={ids.habits} aria-describedby={ids.habitsHint} className="flex flex-col gap-2">
              {goal.habits.map((each) => {
                const on = each.key === habitKey;
                return (
                  <button
                    key={each.key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => pickHabit(each.key)}
                    className={`flex min-h-15 items-center gap-3 rounded-2xl border-2 px-3 py-2.5 text-left transition @md:min-h-14 @md:rounded-[14px] ${
                      compact ? "@md:py-1.5" : "@md:py-2"
                    } ${on ? "border-forest bg-leaf-soft" : "border-transparent bg-cream-deep hover:border-forest/30"}`}
                  >
                    <span aria-hidden="true" className="text-2xl @md:text-[22px]">
                      {each.emoji}
                    </span>
                    <span>
                      <span className="block text-base leading-snug font-extrabold text-pine">{each.habit}</span>
                      <span className="block text-sm leading-snug text-muted">On busy days: {each.twoMinVersion}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {habit && (
          <>
            <label
              htmlFor={ids.friend}
              className={`mb-2 block text-[21px] leading-tight font-black @md:text-[22px] ${compact ? "mt-4" : "mt-[22px] @md:mt-5"}`}
            >
              Who would do it with you?
            </label>
            <input
              id={ids.friend}
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setInvite("idle");
              }}
              placeholder="A friend's first name"
              aria-describedby={ids.friendHint}
              maxLength={NAME_MAX}
              autoComplete="off"
              autoCapitalize="words"
              spellCheck={false}
              enterKeyHint="done"
              className="block min-h-[50px] w-full rounded-[14px] border-2 border-pine/55 bg-cream px-3.5 text-[17px] font-bold text-pine placeholder:font-semibold placeholder:text-muted focus:border-forest @md:min-h-12"
            />
            <p id={ids.friendHint} className="mt-1.5 text-[13px] text-muted">
              Optional. It stays on this page.
            </p>
          </>
        )}

        {habit && compact && (
          <section aria-labelledby={ids.result} className="on-forest mt-3 rounded-[20px] bg-forest p-3.5 text-cream">
            <h2 id={ids.result} className="text-lg leading-tight font-black">
              Your first habit is ready!
            </h2>
            {/* Its busy-day version is on the picked habit, just above */}
            <p className="mt-1 text-[15px] leading-snug font-black">
              <span aria-hidden="true">{habit.emoji}</span> {habit.habit}
            </p>
            <p className="mt-1 text-[15px] leading-snug break-words">{friendLine}</p>
            {/* The code is beside the card from lg (the hero's layout), and above it on a narrower window */}
            <p className="mt-2.5 text-sm font-extrabold text-leaf-soft">
              <span aria-hidden="true" className="lg:hidden">
                ↑{" "}
              </span>
              <span aria-hidden="true" className="hidden lg:inline">
                ←{" "}
              </span>
              Scan the code to start it on your iPhone
            </p>
            {inviteButton}
          </section>
        )}
      </section>

      {/* Said once when a habit is picked. Not the card itself, which would repeat on every letter of the name. */}
      <p aria-live="polite" className="sr-only">
        {habit ? `Your first habit is ready! ${habit.habit}. On busy days: ${habit.twoMinVersion}.` : ""}
      </p>

      {habit && !compact && (
        <section
          aria-labelledby={ids.result}
          className="on-forest mt-[18px] rounded-[28px] bg-forest px-[18px] pt-[18px] pb-[22px] text-cream @md:rounded-[32px] @md:p-[26px] @md:pt-5"
        >
          <div className="flex items-end gap-1">
            <Mascot mood="excited" sizes={MASCOT_SIZES} className="size-[92px] shrink-0 object-contain" />
            <SpeechBubble key={habit.key} tone="cream" className="pop mb-[46px] whitespace-pre-line">
              {cheer}
            </SpeechBubble>
          </div>

          <h2 id={ids.result} className="mt-1.5 mb-3 text-2xl leading-tight font-black">
            Your first habit is ready!
          </h2>

          <div className="rounded-[18px] bg-cream p-3.5 text-pine">
            <p className="text-lg leading-snug font-black">
              <span aria-hidden="true">{habit.emoji}</span> {habit.habit}
            </p>
            <p className="mt-2 rounded-xl bg-leaf-soft px-2.5 py-2 text-[15px] leading-snug">
              <b>On busy days</b> · {habit.twoMinVersion}
            </p>
            <p className="mt-2.5 text-[15px] leading-snug break-words">{friendLine}</p>
            <div aria-hidden="true" className="mt-3 grid grid-cols-7 gap-[5px] text-center text-[11px] font-extrabold text-muted">
              {weekFrom(weekStart).map((letter, index) => (
                <span key={index}>
                  {letter}
                  <span className={`mt-[3px] block aspect-square rounded-[6px] bg-heat-empty ${index === 0 ? "ring-2 ring-hint" : ""}`} />
                </span>
              ))}
            </div>
          </div>

          {startHref ? (
            <a
              href={startHref}
              className="mt-4 flex min-h-14 items-center justify-center rounded-full bg-cream px-5 text-center text-[17px] font-black text-pine transition hover:-translate-y-0.5"
            >
              Start it in Percenty
            </a>
          ) : (
            <AndroidComing className="mt-4 text-center text-[17px] leading-snug font-black" />
          )}

          {inviteButton}

          <p className="mt-3 text-center text-[13px] leading-snug text-leaf-soft">Nothing you typed is saved or sent.</p>
        </section>
      )}
    </div>
  );
}
