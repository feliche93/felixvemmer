import { createFileRoute, Link } from "@tanstack/react-router"
import { pageHead, SITE } from "../lib/site"

export const Route = createFileRoute("/privacy")({
  head: () => pageHead({ path: "/privacy", title: "Privacy", noindex: true }),
  component: Privacy,
})

function Privacy() {
  return (
    <main data-page="ok" className="page pt-16 sm:pt-24">
      <h1 className="text-5xl sm:text-7xl">Privacy</h1>
      <div className="prose mt-10 max-w-[42rem]">
        <p>
          Felix Vemmer runs this site and is responsible for the data on it. You find the address in
          the <Link to="/impressum">Impressum</Link>.
        </p>
        <h2>Reading</h2>
        <p>
          You can read everything without an account. The site is on my own server at Hetzner in the
          EU, behind Cloudflare, which protects it from attacks. Both process your IP address to
          deliver the page (Art. 6(1)(f) GDPR). Your browser remembers whether you prefer light or
          dark; that never leaves your device.
        </p>
        <h2>Statistics</h2>
        <p>
          I count visits with Rybbit, which runs on my own server and sets no cookies. I see which
          pages are read, from which country and on which kind of device, not who you are (Art.
          6(1)(f) GDPR).
        </p>
        <h2>Accounts and the guestbook</h2>
        <p>
          If you sign in, I store your email address, your name if Google sends it, and your
          sessions with the IP address and browser they started from. A cookie keeps you signed in.
          I need this to provide the account (Art. 6(1)(b) GDPR). Sign-in emails are sent through
          Amazon SES. If you choose Google, Google learns that you signed in here.
        </p>
        <p>
          Guestbook notes are public, with the name you type in. You can delete each note, and{" "}
          <Link to="/account">your whole account</Link>, at any time. Everything goes at once;
          copies in encrypted backups follow within 12 months.
        </p>
        <h2>Videos and pictures from other sites</h2>
        <p>
          YouTube videos only load after you click on them. From then on, YouTube's privacy policy
          applies. A few older posts show pictures that your browser loads from the sites they
          belong to, which then see your IP address.
        </p>
        <h2>Links to Amazon</h2>
        <p>
          Links with a * on the <Link to="/hardware">hardware page</Link> carry my Amazon partner
          tag. Once you click one, Amazon's privacy policy applies, and Amazon knows that you came
          from here. Nothing is sent to Amazon before that.
        </p>
        <h2>Your rights</h2>
        <p>
          You can ask me what I store about you, have it corrected or deleted, get a copy, restrict
          its use, or object to it: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. You can also
          complain to a data protection authority, for example the one in Berlin.
        </p>
      </div>
    </main>
  )
}
