import { Suspense } from "react";
import Image from "next/image";
import WaitlistForm from "@/components/WaitlistForm";
import WaitlistCounter from "@/components/WaitlistCounter";
import FadeInSection from "@/components/FadeInSection";

interface PageProps {
  searchParams: Promise<{ ref?: string }>;
}

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams;
  const referredBy = params.ref || null;

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center px-6 py-20 relative">
        {/* Logo - top left corner */}
        <a
          href="/"
          className="absolute top-6 left-6 transition-opacity hover:opacity-80"
        >
          <Image
            src="/logo.png"
            alt="Fotoa"
            width={80}
            height={32}
            priority
          />
        </a>

        {/* Instagram handle - top right corner */}
        <a
          href="https://instagram.com/fotoa.app"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-6 right-6 text-tiny text-gray transition-colors hover:text-black"
        >
          @fotoa.app
        </a>

        <div className="max-w-2xl w-full text-center space-y-8">
          <div className="space-y-4">
            <h1 className="font-serif text-display">Effortless dumps.</h1>
            <p className="text-subhead text-gray max-w-md mx-auto">
              AI-curated for your taste. Film-inspired. Instant export.
            </p>
          </div>

          <div className="flex justify-center">
            <WaitlistForm referredBy={referredBy} />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-gray animate-bounce"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* Waitlist Counter Section */}
      <section className="py-16 px-6 flex justify-center">
        <Suspense fallback={null}>
          <WaitlistCounter />
        </Suspense>
      </section>

      {/* Visual Showcase Section */}
      <FadeInSection>
        <section className="py-section px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    {/* Before */}
                    <div className="space-y-2">
                      <div className="aspect-square bg-neutral-100" />
                      <p className="text-tiny text-gray">Before</p>
                    </div>
                    {/* After */}
                    <div className="space-y-2">
                      <div className="aspect-square bg-neutral-200" />
                      <p className="text-tiny text-gray">After</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Features Section */}
      <FadeInSection delay={100}>
        <section className="py-section px-6">
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
              <div className="space-y-3">
                <h3 className="font-serif text-headline">Intelligent selection</h3>
                <p className="text-small text-gray">
                  AI picks your best shots from hundreds.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-headline">Film-inspired processing</h3>
                <p className="text-small text-gray">
                  Subtle filters that feel analog.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-headline">Instagram-native export</h3>
                <p className="text-small text-gray">
                  Ready for your carousel. One tap.
                </p>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Pricing Section */}
      <FadeInSection delay={200}>
        <section className="py-section px-6">
          <div className="max-w-xl mx-auto text-center space-y-8">
            <div className="space-y-6">
              <div className="space-y-1">
                <p className="font-serif text-headline">First 3 dumps</p>
                <p className="text-subhead text-gray">Free</p>
              </div>

              <div className="w-12 h-px bg-neutral-200 mx-auto" />

              <div className="space-y-1">
                <p className="font-serif text-headline">Per dump</p>
                <p className="text-subhead text-gray">$2.99</p>
              </div>

              <div className="w-12 h-px bg-neutral-200 mx-auto" />

              <div className="space-y-1">
                <p className="font-serif text-headline">Unlimited</p>
                <p className="text-subhead text-gray">$6.99/month</p>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-neutral-100">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-8">
              <a
                href="/"
                className="transition-opacity hover:opacity-80"
              >
                <Image
                  src="/logo.png"
                  alt="Fotoa"
                  width={64}
                  height={26}
                />
              </a>
              <a
                href="https://instagram.com/fotoa.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-small text-gray transition-colors hover:text-black"
              >
                @fotoa.app
              </a>
              <a
                href="/privacy"
                className="text-small text-gray transition-colors hover:text-black"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className="text-small text-gray transition-colors hover:text-black"
              >
                Terms of Service
              </a>
            </div>

            <p className="text-tiny text-gray">
              &copy; {new Date().getFullYear()} Fotoa
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
