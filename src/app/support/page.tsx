import Link from "next/link";
import { Mascot } from "@/components/mascot";
import { SpeechBubble } from "@/components/speech-bubble";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata(
  "Support",
  "Get help with Percenty: contact support, read common questions, and find account deletion and privacy information.",
  "/support",
);

const faqs: { question: string; answer: React.ReactNode }[] = [
  {
    question: "What is Percenty?",
    answer: (
      <p>
        Percenty is a habit-building app that helps you become the person you want to be, one small step at a time. Start with tiny actions,
        build consistency, celebrate your progress, and invite friends to grow alongside you.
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
    question: "How do accountability partners work?",
    answer: (
      <>
        <p>
          You can invite a friend to support a specific habit. Add one in the last step of creating a habit, or from the Together tab. Your friend
          needs a Percenty account using the email address you invited. The app doesn&apos;t email them, so if they&apos;re new you can share the
          invite yourself.
        </p>
        <p>
          Once they accept, they can see that habit&apos;s streak, celebrate your milestones, and hear the next morning if you miss a scheduled
          day. After 3 missed days in a row, they get a gentle prompt to check in. You can also make a little promise between yourselves, like
          buying them a coffee. The app never collects it.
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
    question: "I can't sign in. What should I do?",
    answer: (
      <p>
        If you signed up with Google or Apple, use that same button on the sign-in screen. Password reset isn&apos;t in the app yet, so if you&apos;ve
        forgotten your password, email us from the address on your account and we&apos;ll help.
      </p>
    ),
  },
  {
    question: "Can I use the app offline?",
    answer: <p>Not yet. Percenty needs an internet connection to load your habits and save your progress.</p>,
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
