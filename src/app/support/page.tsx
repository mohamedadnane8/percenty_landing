import Link from "next/link";
import { Mascot } from "@/components/mascot";
import { SpeechBubble } from "@/components/speech-bubble";
import { pageMetadata } from "@/lib/metadata";
import { legal, site } from "@/lib/site";

export const metadata = pageMetadata(
  "Help and FAQ",
  "Answers about Percenty, the free habit tracker for iPhone: tiny habits, accountability partners, missed days, French, Android, and how to reach us.",
  "/support",
);

// Each answer stands on its own, in plain words, because assistants quote one answer at a time.
// Only what the current build does: check the app before adding a feature here.
const faqs: { question: string; answer: React.ReactNode }[] = [
  {
    question: "What is Percenty?",
    answer: <p>{site.summary}</p>,
  },
  {
    question: "Is Percenty free?",
    answer: (
      <p>
        Yes. Percenty is free to download and use, with no ads, and inviting a friend as your accountability partner is free too. Your friend
        needs their own free Percenty account.
      </p>
    ),
  },
  {
    question: "How is Percenty different from other habit trackers?",
    answer: (
      <p>
        Most habit trackers count what you did. Percenty is built to help you keep going: every habit has a tiny version that still counts on a
        busy day, and a friend can be your accountability partner, cheering you on and checking in when you slip. There are no leaderboards and
        no public feed, so you&apos;re never ranked against anyone.
      </p>
    ),
  },
  {
    question: "How do I create a habit?",
    answer: (
      <>
        <p>On the Home tab, tap the + button. You&apos;ll go through four short steps:</p>
        <ol>
          <li>
            <strong>Your habit:</strong> your goal, the action you&apos;ll repeat, its tiny version, an emoji, and your identity.
          </li>
          <li>
            <strong>Find your rhythm:</strong> every day or the days you pick, plus a reminder time.
          </li>
          <li>
            <strong>Make it rewarding:</strong> optional rewards and milestones.
          </li>
          <li>
            <strong>Someone in your corner:</strong> optionally invite a friend as your accountability partner.
          </li>
        </ol>
      </>
    ),
  },
  {
    question: "What is a tiny habit?",
    answer: (
      <p>
        It&apos;s the smallest possible way to start, so small it still works on a busy day. If your habit is “Read 20 pages”, the tiny version
        might be “Read one page”. If it&apos;s “Run for 20 minutes”, it might be “Put on running shoes”. Once you&apos;ve shown up, you can stop
        there or keep going.
      </p>
    ),
  },
  {
    question: "Does completing the tiny version count toward my streak?",
    answer: (
      <p>
        Yes. Every time you complete a habit on a scheduled day, your streak grows, and the tiny version counts. Completing the full habit makes
        that day a deeper shade of green in your progress calendar.
      </p>
    ),
  },
  {
    question: "What happens when I miss a day?",
    answer: (
      <>
        <p>
          Nothing dramatic. You can still log yesterday until the next morning, so a late evening counts. After that, a scheduled day with nothing
          logged counts as missed: that habit&apos;s current streak starts again from zero, and your best streak is kept. Days the habit isn&apos;t
          scheduled never count as missed.
        </p>
        <p>
          If a friend supports that habit, they hear about it the next morning, and after {site.checkInAfterDays} missed days in a row they get a
          gentle prompt to check in on you.
        </p>
      </>
    ),
  },
  {
    question: "How do accountability partners work?",
    answer: (
      <>
        <p>
          You can invite a friend to support a specific habit. Add one in the last step of creating a habit, or from the Together tab. Your friend
          gets one email from Percenty about the invite. If they&apos;re new, it links to Percenty on the{" "}
          <a href={site.appStoreUrl}>App Store</a>, and they see your invite once they sign up with the email address you invited.
        </p>
        <p>
          Newer versions of the app can also give you an invite link to send yourself, in a message or as a QR code to scan in person. A link
          works once and lasts 7 days. If your friend sees &ldquo;This invite isn&apos;t open anymore&rdquo;, it was already used, taken back, or
          its 7 days ran out. Ask the person who sent it for a new link: it takes them a few seconds. If you sent it, open Invitations sent in the
          Together tab to share it again or make a new one.
        </p>
        <p>
          Once they accept, they can see that habit&apos;s streak, celebrate your milestones, and hear the next morning if you miss a scheduled
          day. After {site.checkInAfterDays} missed days in a row, they get a gentle prompt to check in. You can also make a little promise between yourselves, like
          buying them a coffee. No money goes through the app.
        </p>
        <p>
          Either of you can end the partnership anytime, and you can block or report someone from the Together tab. The{" "}
          <Link href="/privacy#partners">Privacy Policy</Link> lists exactly what partners can see.
        </p>
      </>
    ),
  },
  {
    question: "Can I change my habit schedule?",
    answer: (
      <p>
        Yes. On the Home tab, open Manage Habits and edit the habit. Its second step, “Edit your rhythm”, lets you change the days and the reminder
        time.
      </p>
    ),
  },
  {
    question: "How do rewards work?",
    answer: (
      <p>
        When you create or edit a habit, you can choose a treat for completing the full habit, and milestones with rewards for showing up several
        days in a row. They&apos;re all optional and all your own choice. Percenty reminds you of your reward when you earn it, and enjoying it is
        up to you.
      </p>
    ),
  },
  {
    question: "How do I change my reminders?",
    answer: (
      <p>
        Each habit has its own reminder time, which you can edit under Manage Habits. In Settings, under Notifications, you can turn habit reminders
        and partner updates on or off and set quiet hours. Partner updates wait until quiet hours end, while reminders you set yourself still come at
        their time.
      </p>
    ),
  },
  {
    question: "Is Percenty available in French?",
    answer: (
      <p>
        Yes. The app is in English and French. It opens in English: to switch, go to the Settings tab, tap Language and choose French. This
        website is in English for now.
      </p>
    ),
  },
  {
    question: "Is Percenty on Android?",
    answer: site.googlePlayUrl ? (
      <p>
        Yes. Get it on <a href={site.googlePlayUrl}>Google Play</a>, or on the <a href={site.appStoreUrl}>App Store</a> for iPhone.
      </p>
    ) : (
      <p>
        Not yet. Percenty is on iPhone for now. When the Android version is out, the buttons on this site will link to Google Play.
      </p>
    ),
  },
  {
    question: "I can't sign in. What should I do?",
    answer: (
      <p>
        If you signed up with Google or Apple, use that same button on the sign-in screen. If you&apos;ve forgotten your password, tap “Forgot
        password?” on the sign-in screen: we&apos;ll email you a code to choose a new one. Still stuck? Email us from the address on your account
        and we&apos;ll help.
      </p>
    ),
  },
  {
    question: "Can I use the app offline?",
    answer: <p>Not yet. Percenty needs an internet connection to load your habits and save your progress.</p>,
  },
  {
    question: "Who makes Percenty?",
    answer: (
      <p>
        Percenty is built by {legal.operatorName}, an independent developer in {legal.operatorLocation}. Questions, ideas and bug reports sent to{" "}
        <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> reach the person who builds the app.
      </p>
    ),
  },
  {
    question: "How do I delete my account?",
    answer: (
      <p>
        Go to the Settings tab, scroll to the bottom, and tap Delete account. The{" "}
        <Link href="/delete-account">account deletion page</Link> has every step, what is removed, and what to do if you can&apos;t get into the app.
      </p>
    ),
  },
];

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-8 pb-8 md:px-8 md:pt-14">
      <header>
        <div className="flex items-end">
          <SpeechBubble tail="right" className="mb-14 -mr-2 sm:mb-20">
            I&apos;m right here.
          </SpeechBubble>
          <Mascot mood="happy" sizes="130px" className="w-24 shrink-0 -scale-x-100 sm:w-32" preload />
        </div>
        <h1 className="mt-2 text-[clamp(2.75rem,7vw,4.25rem)] leading-[1.02] font-black tracking-tight text-pine">How can we help?</h1>
        <p className="mt-4 max-w-xl text-xl leading-relaxed text-pretty text-muted">
          Most answers are below. If yours isn&apos;t, send us a note. You can also tap Contact Us in the app, under Settings.
        </p>
      </header>

      <section aria-labelledby="contact" className="mt-8 rounded-[1.75rem] bg-forest p-6 text-cream on-forest sm:p-8">
        <h2 id="contact" className="text-2xl font-black">
          Email us
        </h2>
        <a href={`mailto:${site.supportEmail}`} className="mt-1 inline-block text-xl font-extrabold break-all underline underline-offset-4 sm:text-2xl">
          {site.supportEmail}
        </a>
        <p className="mt-3 text-cream">To help us help you, write from the address on your account and tell us which phone you use.</p>
      </section>

      <section aria-labelledby="faq" className="mt-12">
        <h2 id="faq" className="text-3xl font-black tracking-tight text-pine md:text-4xl">
          Common questions
        </h2>
        <div className="legal mt-5 divide-y divide-pine/10 border-y border-pine/10">
          {faqs.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg leading-snug font-extrabold text-pine [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-sage text-xl leading-none text-forest transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="pb-5 [&>:first-child]:mt-0">{faq.answer}</div>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="more" className="mt-12">
        <h2 id="more" className="text-3xl font-black tracking-tight text-pine md:text-4xl">
          Your data and your account
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Link href="/privacy" className="rounded-2xl bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
            <span className="block text-xl font-extrabold text-pine">Privacy Policy</span>
            <span className="mt-1 block text-muted">What Percenty collects, why, and who else handles it.</span>
          </Link>
          <Link href="/delete-account" className="rounded-2xl bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
            <span className="block text-xl font-extrabold text-pine">Delete your account</span>
            <span className="mt-1 block text-muted">In Settings, at the bottom. Here&apos;s every step and what is removed.</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
