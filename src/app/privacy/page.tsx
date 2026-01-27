import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="text-small text-gray transition-colors hover:text-black mb-12 inline-block"
        >
          &larr; Back
        </Link>

        <h1 className="font-serif text-headline mb-8">Privacy Policy</h1>

        <div className="space-y-6 text-body text-gray">
          <p>Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>

          <section className="space-y-3">
            <h2 className="text-black font-medium">Information We Collect</h2>
            <p>
              When you join our waitlist, we collect your email address and generate a unique referral code for you.
              We also track referral relationships to reward users who share Fotoa with friends.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-black font-medium">How We Use Your Information</h2>
            <p>
              Your email address is used solely to notify you when Fotoa launches and to send occasional updates
              about our progress. We do not sell or share your information with third parties.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-black font-medium">Data Storage</h2>
            <p>
              Your data is stored securely using industry-standard encryption. We retain your information
              only as long as necessary to provide our services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-black font-medium">Contact</h2>
            <p>
              Questions about this policy? Reach out via Instagram at{" "}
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
