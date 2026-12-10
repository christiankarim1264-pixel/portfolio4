import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Christian Karim",
};

// Shown for any address that doesn't exist on the site (a typo, or an old or broken link).
export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-content">
        <div className="about-label">
          <span />
          ERROR 404
        </div>

        <h1>
          Page not
          <br />
          <span>found.</span>
        </h1>

        <p>
          The page you&apos;re looking for doesn&apos;t exist. It may have
          moved, or the link may have a typo.
        </p>

        <Link href="/" className="not-found-home">
          Back home
        </Link>
      </div>
    </main>
  );
}
