import Link from "next/link";
import { PageIntro, ToConfirm } from "@/components/legal";
import { pageMetadata } from "@/lib/metadata";
import { legal, site } from "@/lib/site";

export const metadata = pageMetadata(
  "Privacy Policy",
  "What the Percenty app collects, why, who else handles it, and how you can remove it.",
  "/privacy",
);

function SupportEmail() {
  return <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>;
}

function Collected({ title, why, children }: { title: string; why: string; children: React.ReactNode }) {
  return (
    <>
      <h3>{title}</h3>
      <p className="!mt-0">{children}</p>
      <p className="!mt-1 text-muted">
        <strong className="font-bold">Why:</strong> {why}
      </p>
    </>
  );
}

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-8 pb-8 md:px-8 md:pt-14">
      <PageIntro title="Privacy Policy" bubble="Take your time. I'm right here." mood="happy">
        <p className="mt-3 font-semibold text-muted">Last updated: {legal.lastUpdated}</p>
      </PageIntro>

      <div className="legal mt-8">
        <p>
          Percenty is a habit-building app for iPhone. Android is coming. This policy explains what the app collects, why, who else handles it, and how
          you can remove it. “We” means the people who run Percenty.
        </p>

        <div className="mt-6 rounded-2xl bg-sage p-5 sm:p-6">
          <p className="!mt-0 text-lg font-extrabold text-pine">The short version</p>
          <ul>
            <li>We collect what the app needs to work: your account details, your habits, and your notification settings.</li>
            <li>The app has no ads, no analytics tools, and no tracking across other companies&apos; apps or websites.</li>
            <li>Partners only see the habits you choose to share with them.</li>
            <li>We send email only for sign-up and password-reset codes, and for partner invitations you send.</li>
            <li>You can delete your account from inside the app at any time.</li>
          </ul>
        </div>

        <h2 id="who">Who runs Percenty</h2>
        <p>
          Percenty is run by {legal.operatorName || <ToConfirm>the full legal name of the person or company responsible for this data</ToConfirm>}
          , based in {legal.operatorLocation}. You can reach us at <SupportEmail />.
        </p>

        <h2 id="collect">What we collect, and why</h2>

        <Collected title="Account details" why="to sign you in, and to show your name to the partners you connect with.">
          Your name as you typed it, your email address, a username we generate from the part of your email before the @, and when you last
          signed in. If you sign up with an email and password, we store the password only as a bcrypt hash. To keep you signed in, we also
          keep a hashed copy of your sign-in token.
        </Collected>

        <Collected title="Google and Apple sign-in" why="to confirm it's you, and to link that sign-in to your Percenty account.">
          If you continue with Google or Apple, we receive your name and email address when the provider shares them, plus an ID for your
          account with that provider. We never see your Google or Apple password. If you use Apple&apos;s Hide My Email, we receive the relay
          address instead. For Apple sign-in we also keep a token that lets us revoke Percenty&apos;s access when you delete your account.
        </Collected>

        <Collected
          title="Email verification and password reset"
          why="to confirm that an email address is yours before we create an account for it, and to let you reset a forgotten password."
        >
          When you sign up with an email, we hold your name, email address, hashed password, time zone, and language until you enter the code we
          email you, along with a hashed copy of that code. Entering it is what creates your account. Codes expire after 15 minutes and stop
          working after 5 wrong tries. A password reset works the same way: we email a code and keep a hashed copy of it with your account.
        </Collected>

        <Collected title="Habits and progress" why="this is the app: it's how your habits, streaks, and calendar work.">
          Your goals, habits, tiny versions, identities, emojis, schedules, reminder times, rewards, milestones, habit stacks, the days you log,
          the days you miss, and your streaks.
        </Collected>

        <Collected title="Partners and invitations" why="to run accountability partnerships, and to let you stay in control of them.">
          Who you partner with, the email address you enter to invite someone, any promise you write, encouragement you send, and the people
          you block. If you invite someone who doesn&apos;t have an account, we keep the address you entered so the invite can find them if they
          sign up with it, for up to {legal.unclaimedInviteKeptFor}.
        </Collected>

        <Collected title="Invitation emails" why="so the person you invite finds out about the invitation.">
          When you invite someone, we send one email to the address you entered. It says your name and the habit&apos;s name, and asks them to
          open Percenty, or to sign up with that address, to see the invitation. If they don&apos;t have an account, it also links to Percenty on the
          App Store. It doesn&apos;t include your email address, your goal, or your
          promise. If the person already has an account, they also get the invitation in the app and as a push notification, and the email is a
          copy.
        </Collected>

        <Collected title="Invite links" why="so you can invite someone without typing their address.">
          When you invite someone with a link, we create a random code for that invitation. Anyone who opens the link sees your first name and
          whether it is a partner invite or a challenge, nothing else. We don&apos;t ask for your friend&apos;s contact details: you send the
          link yourself. The code is deleted when the invitation is accepted or taken back, or a day after it expires (7 days). Our web host
          sees the address of the page that was opened, as for any page of this site.
        </Collected>

        <Collected title="Challenges" why="to run a race between two partners on dates they choose, and to show its result and your record.">
          The challenges you send or accept: the habit&apos;s name and emoji, the dates, the bet if you add one (one of ours or your own words),
          who joined, each person&apos;s days in the race and the time they showed up, the result, and the nudges you send and receive. The
          reminder time you set for a challenge stays private to you.
        </Collected>

        <Collected title="Reports" why="so a report can be reviewed.">
          If you report someone, we store who you reported, the reason you picked, and any details you added.
        </Collected>

        <Collected title="Device and notification data" why="to send reminders and partner updates to the right device, at the right local time, in your language.">
          A push notification token for each device that allows notifications, whether the device is iOS or Android, a random ID the app creates
          for each install, your time zone, your language, your notification settings and quiet hours, and your in-app notification history.
        </Collected>

        <Collected
          title="App version and use"
          why="to help when you ask for support, to know who an app update would affect, and to improve the app."
        >
          The version of the app you use, whether it&apos;s on iOS or Android, and the last day you used it. From the information on this page
          we also work out totals, such as how many people check in each week or which reminders are followed by a check-in.
        </Collected>

        <Collected title="Feedback and support" why="to answer you and improve the app.">
          Suggestions you send in the app, the optional reason you give when deleting your account, and any emails you send us.
        </Collected>

        <Collected title="Technical logs" why="to keep the service running and diagnose problems.">
          Our server keeps rolling technical logs, which are overwritten as they fill up. Your IP address is used to connect you to the server,
          and we don&apos;t store IP addresses in our database.
        </Collected>

        <h3>What we don&apos;t collect</h3>
        <p className="!mt-0">
          The app doesn&apos;t ask for your precise location, contacts, or photos, and doesn&apos;t use an advertising identifier. It contains no
          advertising or analytics tools, and it doesn&apos;t track you across other companies&apos; apps or websites. We don&apos;t sell your
          personal data.
        </p>

        <h2 id="partners">What your partners can see</h2>
        <p>
          A partnership is for one habit, and it starts only when the other person accepts. Before they accept, they see your name, the
          habit&apos;s name, and any promise you added. Once they accept, they can see:
        </p>
        <ul>
          <li>Your name and email address</li>
          <li>That habit&apos;s name, emoji, goal, tiny version, and schedule</li>
          <li>Your current streak and streak milestones for that habit</li>
          <li>The days you logged it, whether each was the tiny version or the full habit, and recent missed days</li>
          <li>Any promise you agreed to</li>
        </ul>
        <p>
          They&apos;re told the morning after you miss a planned day, and after 2 missed days in a row they&apos;re nudged to check in. They
          don&apos;t see your other habits, your rewards, or your identities. If the partnership ends, they still see your name on it, but no
          longer your email address. All of this works the same way in reverse when you support someone else.
        </p>
        <p>
          <strong>In a challenge.</strong> A challenge is a race on one habit with a partner, over dates you choose, and it starts only when they accept.
          Before they accept, they see your name, the habit&apos;s name and emoji, and the bet. Once it starts, they can see:
        </p>
        <ul>
          <li>
            The days you showed up during the race, with the full habit or the 2-minute version, and which days were days off or paused
          </li>
          <li>The time you showed up each day, in your own time</li>
          <li>Your 2-minute version, and whether you changed it that day</li>
          <li>The score, the result, your record of challenges against each other, the bet, and the nudges you send them</li>
        </ul>
        <p>
          They don&apos;t see your reminder time or your other habits. Either of you can leave at any time: the challenge then ends for both of
          you, with no winner, and your habits stay. Ending the partnership, blocking the other person, or deleting your account ends it for
          both too.
        </p>
        <p>
          Either of you can end a partnership at any time, and you can block or report someone from the Together tab. If you reach out to a
          friend, the app opens a draft in WhatsApp or your phone&apos;s share sheet. Percenty doesn&apos;t send or see that message, and that
          app&apos;s own privacy policy applies.
        </p>
        <p>
          If someone invited you: you&apos;ll have received one email, at the address they entered, from Percenty on their behalf. We keep that
          address with the invitation and don&apos;t add it to a mailing list. If you don&apos;t sign up with that address, the invitation and
          the address are deleted {legal.unclaimedInviteKeptFor} after it was sent, or sooner if the person who invited you takes it back. To
          have it removed before then, email <SupportEmail />.
        </p>

        <h2 id="providers">Who else handles your data</h2>
        <ul>
          <li>
            <strong>DigitalOcean</strong> hosts our server and database.
          </li>
          <li>
            <strong>Resend</strong> sends our emails: sign-up and password-reset codes, and partner invitations. It receives the recipient&apos;s
            email address and the content of the message.
          </li>
          <li>
            <strong>Expo</strong> receives your push token and the text of each notification, and passes them on for delivery.
          </li>
          <li>
            <strong>Apple and Google</strong> deliver push notifications to your device. If you sign in with one of them, they also confirm
            your sign-in.
          </li>
          <li>
            <strong>Vercel</strong> hosts this website, and handles standard request data such as IP addresses when you visit it.
          </li>
        </ul>
        <p>
          Notification text can include a habit&apos;s name, a partner&apos;s name, a challenge&apos;s score, or its bet. We may also disclose information when the law requires it,
          or when it&apos;s needed to protect people&apos;s rights and safety.
        </p>

        <h2 id="retention">How long we keep it</h2>
        <p>
          We keep your data while your account is active. Challenges and nudges are kept until your account is deleted, so your record with a
          partner stays right. When you delete your account, it&apos;s removed as described on the{" "}
          <Link href="/delete-account">account deletion page</Link>. After that:
        </p>
        <ul>
          <li>
            We keep a small deletion record for 90 days: a one-way hash of your email address, an internal account ID, the date, and the reason
            if you gave one.
          </li>
          <li>Suggestions you sent in the app are kept, with the link to your account removed.</li>
          <li>Reports you filed, and reports about you, are removed.</li>
          <li>
            When we act on an account, report, or suggestion, for example when we export or delete an account on request, we keep a note of
            what was done and when for one year. Once an account is deleted, the note is no longer linked to it.
          </li>
          <li>
            An invitation emailed to someone without an account is deleted, with the address, {legal.unclaimedInviteKeptFor} after it was
            sent if nobody answers it, or about a day after it&apos;s taken back. When an invitation is declined or a partnership ends, we
            remove the email address that was typed for it.
          </li>
          <li>
            If you start signing up but never enter the code, the details you entered are deleted automatically about 24 hours after we last
            emailed you a code.
          </li>
          <li>
            Backups: {legal.backupRetention || <ToConfirm>whether database backups are taken, and how long they are kept</ToConfirm>}
          </li>
        </ul>

        <h2 id="rights">Your choices and rights</h2>
        <p>In the app, you can:</p>
        <ul>
          <li>Change your name and password in Settings, under Name &amp; password</li>
          <li>Edit or delete any habit, under Manage Habits on the Home tab</li>
          <li>Turn notifications on or off, and set quiet hours, in Settings under Notifications</li>
          <li>End partnerships, and block or report people, from the Together tab</li>
          <li>
            <Link href="/delete-account">Delete your account</Link>
          </li>
        </ul>
        <p>
          Depending on where you live, you may also have the right to access, correct, delete, or export your data, and to object to or restrict
          certain processing. To make a request, email <SupportEmail />. We&apos;ll answer {legal.requestResponseTime}.
        </p>
        <p>
          If you think we&apos;ve mishandled your data, you can complain to the data protection authority where you live, such as the CNIL in
          France. We&apos;d appreciate the chance to put it right first, so please email us too.
        </p>
        <p>
          If you&apos;re in the EEA or UK, we rely on these legal bases: performing our contract with you, our legitimate interests (such as
          security and preventing abuse), your consent where it&apos;s required (such as push notifications), and legal obligations.
        </p>

        <h2 id="transfers">Where your data is stored</h2>
        <p>
          Our server is hosted by DigitalOcean{legal.hostingRegion ? ` in ${legal.hostingRegion}` : ""}. Our providers may process data in other
          countries, so your data may be handled outside the country you live in.
          {legal.transferSafeguards ? ` ${legal.transferSafeguards}` : ""}
        </p>
        <p>
          The app also keeps a copy of some of your own data on your phone, in its private storage, so it can open and show your day without a
          connection: your name and email address, your habits and what you logged in the last {legal.phoneCopyLogWindow}, your progress
          totals, and what the Together tab shows (your partners&apos; names, the habits you share and their recent days, invitations, and
          people you blocked). The app replaces this copy each time it reaches our server, and doesn&apos;t send it anywhere else. It&apos;s
          removed when you sign out, when your session ends, or when someone else signs in on that phone, and a copy that hasn&apos;t been
          updated for {legal.phoneCopyMaxAge} is thrown away. Deleting the app removes it too.
        </p>
        <p>
          A habit you log with no connection waits on your phone until the app can send it to our server. If your session ends before it is
          sent, it stays on the phone for {legal.unsentLogsKeptFor}, so you can sign back in and send it. Signing out yourself removes it.
          With each log the app also sends the time you made it, which we keep with that day. If a partner was already told you missed a
          day you had logged in time, it lets us tell them you didn&apos;t.
        </p>

        <h2 id="security">Security</h2>
        <p>
          The app talks to our server over HTTPS, passwords are stored only as bcrypt hashes, and the database isn&apos;t published to the
          internet. No system is perfectly secure, so we can&apos;t promise that yours will never be exposed. If something goes wrong, email{" "}
          <SupportEmail />.
        </p>

        <h2 id="children">Children</h2>
        <p>
          Percenty isn&apos;t meant for children under 13, or under the minimum age where they live. When you create an account, with an
          email address, Google, or Apple, you confirm that you&apos;re at least 13. We don&apos;t ask for your birthday. If you believe a
          child has created an account, email <SupportEmail /> and we&apos;ll delete it.
        </p>

        <h2 id="website">This website</h2>
        <p>This website doesn&apos;t use cookies or analytics, and it loads its fonts from its own server.</p>

        <h2 id="changes">Changes to this policy</h2>
        <p>If we change this policy, we&apos;ll post the new version here and update the date at the top.</p>

        <h2 id="contact">Contact</h2>
        <p>
          Questions or requests: <SupportEmail />
          <br />
          {legal.operatorLocation}
        </p>
      </div>
    </article>
  );
}
