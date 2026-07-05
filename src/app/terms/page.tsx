import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — OpenPalette",
  description:
    "Terms of service for OpenPalette — a local-first, open-source color studio released under the MIT License.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-28 sm:py-32 space-y-10">
      <section>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
          Terms of Service
        </h1>
        <p className="mt-4 text-sm text-[var(--text-muted)]">
          Last updated: July 4, 2026
        </p>
      </section>

      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-bold">1. Acceptance of Terms</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            By using OpenPalette, you agree to these Terms of Service. If you
            do not agree, do not use the application. OpenPalette is a
            local-first color studio provided at no cost and without warranty.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold">2. License</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            OpenPalette is open-source software released under the{" "}
            <a
              href="https://github.com/sparshsam/openpalette/blob/main/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent)] transition-colors"
            >
              MIT License
            </a>
            . You are free to use, copy, modify, merge, publish, distribute,
            sublicense, and/or sell copies of the software, provided that the
            copyright notice and permission notice are included in all copies or
            substantial portions of the software.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold">3. No Warranty</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            OpenPalette is provided &ldquo;as is,&rdquo; without warranty of
            any kind, express or implied, including but not limited to the
            warranties of merchantability, fitness for a particular purpose, and
            noninfringement. The software runs entirely in your browser and does
            not transmit data to any server.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold">4. Data Responsibility</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            All data created within OpenPalette is stored locally in your
            browser&#39;s{" "}
            <code className="text-[var(--text-primary)]">localStorage</code>.
            You are solely responsible for backing up any palettes or
            configurations you wish to preserve. No data is stored on any
            server, and the application cannot recover data that has been
            cleared from your browser.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold">5. Service Availability</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            OpenPalette is an offline-first application. Once loaded, the core
            functionality does not depend on network connectivity or server
            availability. The application may be updated, modified, or
            discontinued at any time without notice.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold">6. User Conduct</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            You agree not to misuse OpenPalette for any unlawful purpose or in
            any way that could damage, disable, overburden, or impair the
            application or its infrastructure. Since the application is
            client-side only, misuse is limited to your own device.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold">7. Changes to Terms</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            These terms may be updated from time to time. The &ldquo;Last
            updated&rdquo; date at the top of this page will reflect the most
            recent revision. Continued use of OpenPalette after changes
            constitutes acceptance of the updated terms.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold">8. Contact</h2>
          <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">
            For questions about these terms, please open an issue on{" "}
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
