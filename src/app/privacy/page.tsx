import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — OpenPalette",
  description:
    "OpenPalette privacy policy — a local-first color studio with no tracking, no accounts, and no data collection.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-28 sm:py-32 space-y-10">
      <section>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-[var(--text-muted)]">
          Last updated: July 4, 2026
        </p>
      </section>

      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-bold">1. Our Commitment to Privacy</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            OpenPalette is built from the ground up as a local-first color
            studio. Your privacy is not an afterthought — it is the foundation
            of the application. No data about you, your palettes, or your usage
            ever leaves your device. There are no accounts, no servers, and no
            cloud dependencies.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold">2. Local-First Data Model</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            All data you create in OpenPalette — palette libraries, extraction
            history, theme preferences, and workspace state — is stored
            exclusively in your browser&#39;s{" "}
            <code className="text-[var(--text-primary)]">localStorage</code>.
            This data never transmits over a network and never reaches any
            server. It resides solely on your device and is accessible only to
            you.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold">3. No Cloud Features</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            OpenPalette does not offer cloud storage, sync, backup, or any
            server-side functionality. There are no accounts, no
            authentication, no user profiles, and no cloud APIs. The
            application is fully self-contained in your browser.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold">4. What We Collect</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            Nothing. OpenPalette makes no network requests for analytics,
            telemetry, crash reporting, or any form of data collection. No
            cookies are used. No tracking scripts are loaded. No personal
            information is requested, stored, or transmitted.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold">5. Third-Party Services</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            OpenPalette is hosted on{" "}
            <a
              href="https://vercel.com/legal/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent)] transition-colors"
            >
              Vercel
            </a>
            , which may process standard server logs (IP address, browser type,
            request timestamps) in accordance with their privacy policy. No
            application-level data is transmitted to Vercel or any other third
            party.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold">6. Data Deletion</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            Since all data is stored locally in your browser, you can delete it
            at any time by clearing your browser&#39;s local storage for
            OpenPalette. This can be done through your browser&#39;s developer
            tools or site settings panel. You may also use the &ldquo;Reset All
            Data&rdquo; option in the application&#39;s Settings tab.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold">7. Changes to This Policy</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            If this privacy policy is updated, the &ldquo;Last updated&rdquo;
            date at the top of this page will reflect the change. Material
            changes will also be noted in the application&#39;s release notes
            and changelog.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold">8. Contact</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            If you have questions about this privacy policy, please open an
            issue on{" "}
            <a
              href="https://github.com/sparshsam/openpalette"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent)] transition-colors"
            >
              GitHub
            </a>{" "}
            or email{" "}
            <a
              href="mailto:sparshsam@gmail.com"
              className="text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent)] transition-colors"
            >
              sparshsam@gmail.com
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
