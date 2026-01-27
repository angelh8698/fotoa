import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="text-small text-gray transition-colors hover:text-black mb-12 inline-block"
        >
          &larr; Back
        </Link>

        <h1 className="font-serif text-headline mb-8">Terms of Service</h1>

        <div className="space-y-6 text-body text-gray">
          <p>Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>

          <section className="space-y-3">
            <h2 className="text-black font-medium">Waitlist</h2>
            <p>
              By joining the Fotoa waitlist, you agree to receive email communications about our launch
              and product updates. You can unsubscribe at any time.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-black font-medium">Referral Program</h2>
            <p>
              Each waitlist member receives a unique referral link. Referrals must be genuine sign-ups.
              We reserve the right to disqualify referrals that appear fraudulent.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-black font-medium">Future Service</h2>
            <p>
              Pricing and features mentioned on this page reflect our current plans and may change
              before launch. Waitlist members will be notified of any significant changes.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-black font-medium">Contact</h2>
            <p>
              Questions about these terms? Reach out via Instagram at{" "}
              <a
                href="https://instagram.com/fotoa.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black underline"
              >
                @fotoa.app
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
