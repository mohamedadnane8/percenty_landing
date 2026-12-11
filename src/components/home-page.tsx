import homeScreen from "@/assets/screens/home.png";
import inviteScreen from "@/assets/screens/invite.png";
import progressScreen from "@/assets/screens/progress.png";
import rewardScreen from "@/assets/screens/reward.png";
import sessionFullScreen from "@/assets/screens/session-full.png";
import sessionOfferScreen from "@/assets/screens/session-offer.png";
import sessionTimerScreen from "@/assets/screens/session-timer.png";
import togetherAliveScreen from "@/assets/screens/together-alive.png";
import togetherNoticeScreen from "@/assets/screens/together-notice.png";
import { ChallengeRaceDemo } from "@/components/challenge-race-demo";
import { Piece } from "@/components/confetti";
import { GetBar } from "@/components/get-bar";
import { Heatmap } from "@/components/heatmap";
import { Mascot } from "@/components/mascot";
import { Phone } from "@/components/phone";
import { SpeechBubble } from "@/components/speech-bubble";
import { StoreButtons } from "@/components/store-buttons";
import { StoreQr } from "@/components/store-qr";
import { PageCampaign } from "@/components/page-campaign";
import { TinyHabitDemo } from "@/components/tiny-habit-demo";
import { appStoreLink, type Campaign, showChallenges, site } from "@/lib/site";

// The home page, in both versions of the hero test: `/` (version A) and `/b` (version B, which adds the try-it card).
// src/proxy.ts sends about half the visits to `/` to `/b`. Only the hero's `aside` differs, so the test measures the card.

// The app itself. No rating: Google only accepts ratings collected on this site, not copied from the App Store.
// No FAQPage either: Google stopped showing FAQ results in May 2026.
const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  "@id": `${site.url}/#app`,
  name: site.name,
  alternateName: site.longName,
  description: site.summary,
  url: `${site.url}/`,
  image: `${site.url}/icon.png`,
  applicationCategory: "LifestyleApplication",
  applicationSubCategory: "Habit tracker",
  // Android joins when the Google Play link is set
  operatingSystem: site.googlePlayUrl ? "iOS, Android" : "iOS",
  inLanguage: ["en", "fr"],
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  ...(site.appStoreUrl ? { installUrl: site.appStoreUrl } : {}),
  publisher: { "@id": `${site.url}/#organization` },
};

// The plain answer to "what is Percenty?", right under the hero, where search engines and assistants look first
function WhatIsPercenty() {
  return (
    <section aria-labelledby="what-is" className="mx-auto max-w-3xl px-5 pb-4 md:px-8">
      <h2 id="what-is" className="text-2xl font-black tracking-tight text-pine md:text-3xl">
        What is Percenty?
      </h2>
      <p className="mt-3 text-xl leading-relaxed text-pretty text-muted">{site.summary}</p>
    </section>
  );
}

function SectionHeading({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <h2 id={id} className={`text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.04] font-black tracking-tight text-balance ${className}`}>
      {children}
    </h2>
  );
}

// `aside` is where another version of the page can put something of its own: under the button on phones and tablets,
// and in the screenshot's place from lg, top-aligned so a card that grows as it is used doesn't move the headline. Not
// from md like the screenshot: the column there is under 320 px, narrower than a phone.
function Hero({ campaign, aside }: { campaign: Campaign; aside?: React.ReactNode }) {
  const storeLink = appStoreLink(campaign);

  return (
    <section aria-labelledby="hero-title" className="relative overflow-x-clip">
      <div
        className={`mx-auto grid max-w-6xl items-center gap-12 px-5 pt-8 pb-16 md:gap-8 md:px-8 md:pt-14 md:pb-24 ${
          aside ? "lg:grid-cols-[1.35fr_1fr] lg:items-start lg:pt-6" : "md:grid-cols-[1.35fr_1fr]"
        }`}
      >
        <div>
          <h1
            id="hero-title"
            className="text-[clamp(2.25rem,11vw,5.25rem)] leading-[1.04] font-black tracking-tight text-pine md:text-[clamp(2.75rem,5.8vw,4.5rem)]"
          >
            <span className="block whitespace-nowrap">One tiny habit.</span>
            <span className="block whitespace-nowrap">One friend.</span>
            <span className="block whitespace-nowrap">That&apos;s the plan.</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-pretty text-muted md:mt-6 md:text-[1.3125rem]">
            {site.name} is a free habit tracker for iPhone. Every habit has a 2-minute version for busy days, and a friend who checks in
            after {site.checkInAfterDays} missed days in a row.
          </p>
          <StoreButtons id="hero-store" appStoreHref={storeLink} qr={<StoreQr href={storeLink} />} className="mt-6 md:mt-8" />
          <p className="mt-3 text-center text-sm text-muted sm:text-left md:text-base">Free · English and French</p>
        </div>

        {aside && (
          <div id="hero-aside" className="md:max-w-[29.375rem] lg:col-start-2 lg:row-start-1 lg:max-w-none">
            {aside}
          </div>
        )}

        <div className={`relative mx-auto w-full max-w-[21rem] md:max-w-[23rem] ${aside ? "lg:hidden" : ""}`}>
          <div className="absolute top-[6%] left-1/2 aspect-square w-[118%] -translate-x-1/2 rounded-full bg-sand" aria-hidden="true" />
          <Piece shape="star" color="yellow" className="-top-2 left-0 size-9" />
          <Piece shape="triangle" color="blue" className="top-[18%] -right-3 size-8 md:-right-10" delay={1.2} />
          <Piece shape="star" color="pink" className="top-[46%] -right-1 size-6 md:-right-14" delay={2.4} />
          <Piece shape="circle" color="yellow" className="top-[34%] -left-2 size-5 md:-left-10" delay={3.1} />
          <Piece shape="circle" color="pink" className="bottom-[26%] -right-1 size-4 md:-right-6" delay={0.6} />

          <Phone
            src={homeScreen}
            alt="The Percenty home screen. The mascot says “You're someone who fuels your body well. Drink one glass is coming up.” above today's habits, each with its time, streak and a Start button."
            preload={!aside}
            className="relative mx-auto w-[84%]"
          />

          <div className="absolute -bottom-6 -left-2 flex items-end lg:-left-24">
            <Mascot mood="happy" sizes="170px" className="w-32 lg:w-44" alt="Percenty's green triangle mascot, waving." preload={!aside} />
            <SpeechBubble tone="white" className="mb-20 -ml-3 whitespace-nowrap lg:mb-28">
              You did it! 🌱
            </SpeechBubble>
          </div>
        </div>
      </div>
    </section>
  );
}

const sessionSteps = [
  {
    src: sessionTimerScreen,
    title: "Start small",
    body: "Tap Start, and a 2-minute timer keeps you company.",
    alt: "A Percenty session for the tiny version, Drink one glass. The mascot says “I've got the clock.” inside a 2-minute timer ring.",
  },
  {
    src: sessionOfferScreen,
    title: "Then decide",
    body: "Up for the full version? Keep going, or call it a day.",
    alt: "After the tiny version, the mascot says “There you are!” and asks “Up for the full version?” of Drink 2L of water, with buttons for Keep going and I'm good for today.",
  },
  {
    src: sessionFullScreen,
    title: "Go all the way, if you like",
    body: "No rush. Stop whenever it's enough for today.",
    alt: "A session for the full habit, Drink 2L of water. The mascot says “Take your time. I'm right here.”, with buttons for I did it and I'm good for today.",
  },
];

function StartSmall() {
  return (
    <section aria-labelledby="start-small" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      {/* Top-aligned, so the demo grows downward instead of shifting the page as its steps change */}
      <div className="grid items-start gap-12 md:grid-cols-2 md:gap-16">
        <div className="rise">
          <SectionHeading id="start-small" className="text-pine">
            Big changes start with tiny actions.
          </SectionHeading>
          <p className="mt-5 text-xl leading-relaxed text-pretty text-muted">
            Every habit in Percenty comes in two sizes. Finish the tiny one and you&apos;ve already shown up. That&apos;s a win, and it
            counts toward your streak.
          </p>

          <dl className="mt-8 divide-y divide-pine/10 border-y border-pine/10">
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <dt className="font-bold text-muted">Full habit</dt>
              <dd className="text-2xl font-black text-pine">Read 20 pages</dd>
            </div>
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <dt className="font-bold text-muted">Tiny version</dt>
              <dd className="text-2xl font-black text-forest">Read one page</dd>
            </div>
          </dl>

          <p className="mt-6 text-lg text-pretty text-muted">
            Want to keep going? Great, Percenty celebrates that too. Done for today? That&apos;s fine as well. Try it:
          </p>
        </div>

        <div className="rise">
          <TinyHabitDemo />
        </div>
      </div>

      {/* Swipes sideways on phones, where three screens won't fit in a row */}
      <ol
        tabIndex={0}
        aria-label="How a session works in the app"
        className="rise -mx-5 mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pt-2 pb-10 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0 lg:gap-12"
      >
        {sessionSteps.map((step) => (
          <li key={step.title} className="w-[62vw] max-w-[15rem] shrink-0 snap-center md:mx-auto md:w-full md:max-w-[17rem]">
            <Phone src={step.src} alt={step.alt} sizes="(max-width: 768px) 62vw, 272px" />
            <h3 className="mt-6 text-xl leading-snug font-extrabold text-pine">{step.title}</h3>
            <p className="mt-1 text-lg leading-snug text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const friendHears = [
  {
    emoji: "🌤️",
    title: "When you miss a day",
    body: "Your friend gets a gentle heads-up the next morning.",
  },
  {
    emoji: "🎉",
    title: "When you're doing great",
    body: "They can celebrate your streaks and cheer you on.",
  },
  {
    emoji: "💚",
    title: "When you need support",
    body: "After 2 missed days in a row, we'll encourage them to check in.",
  },
  {
    emoji: "💬",
    title: "When you want to say hi",
    body: "One tap opens a friendly draft in WhatsApp or another app. The words are yours to send.",
  },
];

function Together() {
  return (
    <section aria-labelledby="together" className="on-forest mx-3 rounded-[2.5rem] bg-forest text-cream md:mx-6 md:rounded-[3.5rem]">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-5 md:px-8 md:pt-24 md:pb-8">
        <div className="rise mx-auto max-w-3xl text-center">
          <p className="mb-3 font-hand text-[1.75rem] leading-tight">Better habits, together.</p>
          <SectionHeading id="together">Good habits are better together.</SectionHeading>
          <p className="mt-5 text-xl leading-relaxed text-pretty text-cream">
            Invite a friend to a habit you care about. They cheer you on, and you can be there for them too.
          </p>
        </div>

        {/* Swipes sideways on phones. From tablet up, the three screens overlap on one stage. */}
        <div
          tabIndex={0}
          aria-label="Screens from the Together part of the app"
          className="rise -mx-5 mt-12 flex snap-x snap-mandatory items-start gap-5 overflow-x-auto px-5 pt-2 pb-10 [scrollbar-width:none] md:mx-0 md:justify-center md:gap-0 md:overflow-visible md:px-0 md:pb-12"
        >
          <Phone
            src={togetherAliveScreen}
            alt="The Together screen in Percenty. Friends sit in a row at the top, the mascot says “Sara and Omar showed up today. Your turn, Yasmine!”, and each friend's card shows their week, with a Celebrate button for a 7-day streak."
            sizes="(max-width: 768px) 62vw, 256px"
            className="order-2 w-[62vw] max-w-[16rem] shrink-0 snap-center md:order-none md:w-[14.5rem] md:translate-x-10 md:translate-y-10 md:-rotate-3 lg:w-[16rem] lg:translate-x-5"
          />
          <Phone
            src={inviteScreen}
            alt="The Invite a friend screen in Percenty. It says they'll see when you show up and hear from us if you miss a day. You pick who to invite and which habit they'll cheer on, and can add an optional fun promise."
            sizes="(max-width: 768px) 62vw, 288px"
            className="relative z-10 order-first w-[62vw] max-w-[16rem] shrink-0 snap-center md:order-none md:w-[16.5rem] md:max-w-none lg:w-[18rem]"
          />
          <Phone
            src={togetherNoticeScreen}
            alt="Friends' cards on the Together screen in Percenty. One reached 7 in a row with a Celebrate button, one has been quiet since Sunday with a Say hello button, and one is done today with a Cheer button."
            sizes="(max-width: 768px) 62vw, 256px"
            className="order-3 w-[62vw] max-w-[16rem] shrink-0 snap-center md:order-none md:w-[14.5rem] md:-translate-x-10 md:translate-y-10 md:rotate-3 lg:w-[16rem] lg:-translate-x-5"
          />
        </div>

        <ul className="rise mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {friendHears.map((item) => (
            <li key={item.title} className="flex gap-4 lg:block">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-cream text-2xl" aria-hidden="true">
                {item.emoji}
              </span>
              <div className="lg:mt-3">
                <h3 className="text-xl leading-snug font-extrabold">{item.title}</h3>
                <p className="mt-1 text-lg leading-snug text-cream">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="rise mt-14 rounded-[2rem] bg-cream p-6 text-pine md:rounded-[2.75rem] md:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[1.75rem] leading-tight font-black text-balance md:text-4xl">No leaderboards. No public feed. Just people in your corner.</p>
            <p className="mt-3 text-lg text-pretty text-muted">
              Add a little promise if you like, such as “I owe you a coffee ☕”. It&apos;s a promise between friends: no money goes through the app, and
              either of you can end a partnership anytime.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex items-end">
              <Mascot mood="happy" sizes="130px" className="w-24 shrink-0 md:w-32" />
              <SpeechBubble className="mb-14 -ml-2 md:mb-20">Hey, how have you been? 🌱</SpeechBubble>
            </div>
            <div className="flex items-end justify-end">
              <SpeechBubble tail="right" className="mb-14 -mr-2 md:mb-20">
                Thank you for the encouragement 💚
              </SpeechBubble>
              <Mascot mood="happy" sizes="130px" className="w-24 shrink-0 -scale-x-100 md:w-32" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// The challenge invitation's "How it works" and the bet's hint, in the app's words. "for that habit" stands in for the
// habit's name.
const challengeRules = [
  {
    title: "One point a day",
    body: "The full habit or the 2-minute version: both score. Whoever keeps more of their own plan wins, and a tie is a draw.",
  },
  {
    title: "Only this habit",
    body: "You see each other's days for that habit. Nothing else.",
  },
  {
    title: "Quiet by design",
    body: "Your reminder shows the score. At most one heads-up a day when the lead changes, then the result.",
  },
  {
    title: "The bet",
    body: "The one behind pays up, and a tie lets you both off. It stays between you two: no money goes through the app.",
  },
];

// Only with showChallenges (lib/site.ts). In both versions of the page, so the hero test stays fair.
function Challenges() {
  return (
    <section aria-labelledby="challenges" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      {/* On a computer the race sits beside the words. Narrower, it comes between the heading and the rules. */}
      <div className="grid gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,28.75rem)] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-14 lg:gap-y-8">
        <div className="rise">
          <p className="mb-1 font-hand text-2xl leading-tight text-forest md:text-[1.75rem]">Challenges</p>
          <SectionHeading id="challenges" className="text-pine">
            Race a friend to show up.
          </SectionHeading>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-pretty text-muted md:text-xl">
            One habit, each of you on your own days, for as long as you choose. Whoever keeps more of their own plan wins.
          </p>
        </div>

        <div className="rise -mx-2 sm:mx-auto sm:w-full sm:max-w-[28.75rem] lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ChallengeRaceDemo />
        </div>

        <div className="rise">
          <ul className="grid gap-x-7 gap-y-5 sm:grid-cols-2 lg:max-w-[38.75rem]">
            {challengeRules.map((rule) => (
              <li key={rule.title}>
                <h3 className="text-lg leading-snug font-black text-pine">{rule.title}</h3>
                <p className="mt-1 leading-snug text-pretty text-muted">{rule.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-[1.125rem] bg-sage px-4 py-3.5 leading-snug text-pretty text-pine lg:inline-block">
            Still no leaderboards. A challenge is between you and one friend.
          </p>
        </div>
      </div>
    </section>
  );
}

const identities = [
  { emoji: "📖", article: "a", word: "reader" },
  { emoji: "🏃", article: "a", word: "runner" },
  { emoji: "🎨", article: "an", word: "artist" },
];

function Identity() {
  return (
    <section aria-labelledby="identity" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <div className="grid items-center gap-12 md:grid-cols-[1fr_15rem] md:gap-10 lg:grid-cols-[1fr_21rem] lg:gap-16">
        <div className="rise">
          <SectionHeading id="identity" className="text-pine">
            Every small action shapes who you become.
          </SectionHeading>
          <p className="mt-5 max-w-xl text-xl leading-relaxed text-pretty text-muted">
            Don&apos;t just build habits. Become who you want to be. Give each habit an identity, and watch every small action add up to it.
          </p>

          <ul className="mt-9 space-y-3">
            {identities.map((identity) => (
              <li key={identity.word} className="flex items-center gap-4 text-[clamp(2rem,4.6vw,3.25rem)] leading-none font-black tracking-tight">
                <span className="grid size-[1.4em] shrink-0 place-items-center rounded-full bg-leaf-soft text-[0.72em]" aria-hidden="true">
                  {identity.emoji}
                </span>
                <span className="text-pine">
                  Become {identity.article} <span className="text-forest">{identity.word}</span>.
                </span>
              </li>
            ))}
          </ul>
        </div>

        <Phone
          src={progressScreen}
          alt="The Progress screen in Percenty. It counts 305 votes for who you're becoming since October 22, with a chart of the last 30 days, then lists identities such as Someone who protects their sleep and Someone who fuels my body well, each with its votes."
          className="rise mx-auto w-[72%] max-w-[19rem] md:w-full"
        />
      </div>
    </section>
  );
}

function Growth() {
  return (
    <section aria-labelledby="growth" className="mx-3 rounded-[2.5rem] bg-sage md:mx-6 md:rounded-[3.5rem]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-8 md:py-24">
        <div className="rise">
          <SectionHeading id="growth" className="text-pine">
            See how far you&apos;ve come.
          </SectionHeading>
          <p className="mt-5 text-xl leading-relaxed text-pretty text-muted">
            Watch your progress grow. Your calendar fills in as you show up. A tiny version turns a day light green, and the full habit turns it a deeper
            shade. Streaks and milestones keep count along the way.
          </p>
          <p className="mt-6 font-hand text-[1.75rem] leading-tight text-forest">
            The idea isn&apos;t to be perfect. It&apos;s to keep showing up, even when you can only do a little.
          </p>
        </div>
        <Heatmap className="rise mx-auto w-full max-w-md" />
      </div>
    </section>
  );
}

const rewards = [
  { label: "A treat for going all the way", value: "Favorite smoothie" },
  { label: "After 7 days in a row", value: "Play a game" },
];

function LittleWins() {
  return (
    <section aria-labelledby="wins" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <div className="grid items-center gap-12 md:grid-cols-[15rem_1fr] md:gap-10 lg:grid-cols-[21rem_1fr] lg:gap-16">
        <div className="rise relative order-2 mx-auto w-[72%] max-w-[19rem] md:order-1 md:w-full">
          <Phone src={rewardScreen} alt="A Percenty celebration screen. The mascot says “Nice work—you showed up!” above the reward this person chose: Favorite smoothie." />
        </div>

        <div className="rise order-1 md:order-2">
          <div className="flex items-end gap-1">
            <Mascot mood="excited" sizes="180px" className="-ml-4 w-36 md:w-44" />
            <SpeechBubble size="large" className="mb-16 md:mb-20">
              7 days of showing up! 🎉
            </SpeechBubble>
          </div>
          <SectionHeading id="wins" className="mt-2 text-pine">
            Celebrate the little wins.
          </SectionHeading>
          <p className="mt-5 text-xl leading-relaxed text-pretty text-muted">
            Pick your own rewards for finishing a full habit or reaching a streak milestone. Percenty celebrates with you and reminds you to
            enjoy them.
          </p>
          <dl className="mt-8 divide-y divide-pine/10 border-y border-pine/10">
            {rewards.map((reward) => (
              <div key={reward.label} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="font-bold text-muted">{reward.label}</dt>
                <dd className="text-2xl font-black text-pine">{reward.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

const weekdays = [
  { label: "Mon", on: true },
  { label: "Tue", on: false },
  { label: "Wed", on: true },
  { label: "Thu", on: false },
  { label: "Fri", on: true },
  { label: "Sat", on: true },
  { label: "Sun", on: false },
];

function Rhythm() {
  return (
    <section aria-labelledby="rhythm" className="mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
      <div className="rise grid items-center gap-8 border-t border-pine/10 pt-12 md:grid-cols-2 md:gap-16">
        <div>
          <h2 id="rhythm" className="text-3xl leading-tight font-black tracking-tight text-pine md:text-4xl">
            Find your rhythm.
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-pretty text-muted">
            Every day, or just the days that work for you. Set a reminder if it helps, and quiet hours when you need a break. Change it all
            whenever life changes.
          </p>
        </div>
        <div>
          <ul className="flex flex-wrap gap-2" aria-label="Example schedule: Monday, Wednesday, Friday, and Saturday">
            {weekdays.map((day) => (
              <li
                key={day.label}
                className={`grid size-12 place-items-center rounded-full text-sm font-extrabold ${day.on ? "bg-forest text-white" : "bg-cream-deep text-muted"}`}
              >
                {day.label}
              </li>
            ))}
          </ul>
          <p className="mt-4 font-hand text-2xl text-forest">Choose the days that work for you.</p>
        </div>
      </div>
    </section>
  );
}

function FinalCta({ campaign }: { campaign: Campaign }) {
  const storeLink = appStoreLink(campaign);

  return (
    <section
      id="download"
      aria-labelledby="final-cta"
      className="on-forest mx-3 scroll-mt-24 rounded-[2.5rem] bg-forest text-cream md:mx-6 md:rounded-[3.5rem]"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 md:grid-cols-[1fr_auto] md:px-8 md:py-20">
        <div>
          <SectionHeading id="final-cta">Your next chapter starts small.</SectionHeading>
          <p className="mt-4 text-xl leading-relaxed text-pretty text-cream">One tiny step today can become a lasting habit tomorrow.</p>
          <StoreButtons onForest appStoreHref={storeLink} qr={<StoreQr href={storeLink} />} className="mt-8" />
        </div>
        <div className="relative mx-auto flex items-end">
          <div className="grid size-48 place-items-center rounded-full bg-cream md:size-60">
            <Mascot mood="rest" sizes="190px" className="w-36 md:w-44" />
          </div>
          <SpeechBubble tone="cream" className="absolute -top-3 -right-3 whitespace-nowrap md:-right-6">
            Yay! Now I can rest!
          </SpeechBubble>
        </div>
      </div>
    </section>
  );
}

interface HomePageProps {
  // What this version counts its App Store downloads under: every App Store link, QR code and the header's link
  campaign: Campaign;
  // Version B's addition to the hero
  aside?: React.ReactNode;
}

export function HomePage({ campaign, aside }: HomePageProps) {
  return (
    <>
      <PageCampaign campaign={campaign} />
      <script
        type="application/ld+json"
        // Static, and built only from the values in lib/site.ts
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero campaign={campaign} aside={aside} />
      <WhatIsPercenty />
      <StartSmall />
      <Together />
      {showChallenges && <Challenges />}
      <Identity />
      <Growth />
      <LittleWins />
      <Rhythm />
      <FinalCta campaign={campaign} />
      <GetBar href={appStoreLink(campaign)} after="hero-store" before="download" clearOf={aside ? "hero-aside" : undefined} />
    </>
  );
}
