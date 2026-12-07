import Link from "next/link";
import deleteScreen from "@/assets/screens/delete-account.png";
import settingsScreen from "@/assets/screens/settings.png";
import { PageIntro, ToConfirm } from "@/components/legal";
import { Phone } from "@/components/phone";
import { pageMetadata } from "@/lib/metadata";
import { legal, site } from "@/lib/site";

export const metadata = pageMetadata(
  "Delete Your Account",
  "How to delete your Percenty account in the app or by email, what is removed, and what is kept.",
  "/delete-account",
);

export default function DeleteAccountPage() {
  const mailto = `mailto:${site.supportEmail}?subject=${encodeURIComponent("Account Deletion Request")}`;
  const dataMailto = `mailto:${site.supportEmail}?subject=${encodeURIComponent("Data Deletion Request")}`;

  return (
    <article className="mx-auto max-w-3xl px-5 pt-8 pb-8 md:px-8 md:pt-14">
      <PageIntro title="Delete your account" bubble="Sorry to see you go." mood="sleep">
        <p className="mt-4 text-xl leading-relaxed text-pretty text-muted">
          You can delete your Percenty account from inside the app at any time, without contacting anyone. It can&apos;t be undone.
        </p>
      </PageIntro>

      <div className="legal mt-8">
        <h2 id="in-app" className="!mt-0">
          In the app
        </h2>
        <ol>
          <li>Open Percenty, tap your profile picture at the top right of <strong>Home</strong>, then <strong>Settings</strong>.</li>
          <li>Scroll to the bottom and tap <strong>Delete account</strong>.</li>
          <li>Tell us why, if you&apos;d like to. This is optional.</li>
          <li>Type <strong>DELETE</strong> and tap <strong>Delete Account</strong>.</li>
          <li>Tap <strong>Delete</strong> in the confirmation message.</li>
        </ol>
        <p>Your account is removed as soon as you confirm, and you&apos;re signed out. Uninstalling the app does not delete your account.</p>

        <div className="mt-8 grid max-w-md grid-cols-2 gap-4 sm:gap-6">
          <figure>
            <Phone src={settingsScreen} alt="Settings in Percenty, with Delete account as the last item." sizes="(max-width: 640px) 45vw, 210px" className="rounded-[2rem] p-1.5 [&>img]:rounded-[1.6rem]" />
            <figcaption className="mt-3 text-sm leading-snug font-semibold text-muted">Delete account is the last item in Settings.</figcaption>
          </figure>
          <figure>
            <Phone src={deleteScreen} alt="The Delete Account screen, with an optional reason and a field to type DELETE." sizes="(max-width: 640px) 45vw, 210px" className="rounded-[2rem] p-1.5 [&>img]:rounded-[1.6rem]" />
            <figcaption className="mt-3 text-sm leading-snug font-semibold text-muted">Type DELETE to confirm.</figcaption>
          </figure>
        </div>

        <h2 id="by-email">Without the app</h2>
        <p>
          If you can&apos;t get into the app, email <a href={mailto}>{site.supportEmail}</a> from the address on your account, with the subject{" "}
          <strong>Account Deletion Request</strong>. Tell us you want your account deleted. We&apos;ll check that the account is yours and delete
          it {legal.emailDeletionTimeline}.
        </p>

        <h2 id="removed">What is removed</h2>
        <ul>
          <li>Your profile and sign-in details, including any linked Google or Apple sign-in</li>
          <li>Your habits, habit stacks, logged days, streaks, rewards, and milestones</li>
          <li>Your partnerships and any promises attached to them</li>
          <li>Your side of any challenge: your days in it, the nudges you sent and received, and a bet you wrote in your own words</li>
          <li>Your notifications, notification settings, and device push tokens</li>
          <li>People you blocked, and reports you filed or that were filed about you</li>
          <li>The copy of your data the app keeps on your phone, when the app signs you out</li>
        </ul>
        <p>
          Any challenge you&apos;re in ends for both of you, with no winner, and the other person isn&apos;t notified. They keep their own side
          of it: its name, its dates and their own days. Once they delete their account too, nothing of the challenge is left.
        </p>
        <p>
          Your partners are told that a partnership has ended, and your name is removed from the notifications they&apos;ve received. If you signed
          in with Apple, we also ask Apple to revoke Percenty&apos;s access. If you signed in with Google, you can remove Percenty from your Google
          Account&apos;s connected apps.
        </p>

        <h2 id="kept">What is kept</h2>
        <ul>
          <li>
            <strong>A deletion record, for 90 days:</strong> a one-way hash of your email address (not the address itself), an internal account ID,
            the date, and the reason if you gave one. It lets us match a later support request to a deletion, and it&apos;s removed automatically
            after 90 days.
          </li>
          <li>
            <strong>A note of our own actions, for one year:</strong> if we acted on your account, for example by deleting it at your request,
            we keep what was done and when. It is no longer linked to your account.
          </li>
          <li>
            <strong>Suggestions you sent in the app,</strong> with the link to your account removed. If one contains personal details you want
            gone, email us.
          </li>
          <li>
            <strong>Backups:</strong> {legal.backupRetention || <ToConfirm>whether database backups are taken, and how long they are kept</ToConfirm>}
          </li>
        </ul>
        <p>We may also keep limited records where the law requires it.</p>

        <h2 id="delete-data">Delete some of your data without deleting your account</h2>
        <p>
          In the Percenty app you can delete individual habits (and their logged days and streaks), end partnerships, and remove blocks at any
          time.
        </p>
        <p>
          To delete any other data, email <a href={dataMailto}>{site.supportEmail}</a> from the address on your account with the subject{" "}
          <strong>Data Deletion Request</strong> and tell us what you want removed. We&apos;ll handle it {legal.emailDeletionTimeline}.
        </p>

        <h2 id="after">Afterwards</h2>
        <p>
          A deleted account and its data can&apos;t be restored, but you&apos;re welcome to create a new account at any time. For more detail, see
          the <Link href="/privacy">Privacy Policy</Link>, or get in touch through <Link href="/support">Support</Link>.
        </p>
      </div>
    </article>
  );
}
