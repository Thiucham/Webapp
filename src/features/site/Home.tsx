export default function Home() {
  const collections = ["Hiuna Khomlui", "Khristen Madui Lui", "Luisan"];

  const features = [
    "Easy and smooth navigation",
    "Clean and distraction-free design",
    "Works across mobile and desktop",
    "No tracking — your privacy is respected",
  ];

  return (
    <main className="min-h-screen bg-bg font-sans text-ink">
      <div className="mx-auto max-w-reading space-y-12 px-4 py-12 xs:px-6 xs:py-16">
        {/* Hero Section */}
        <header className="space-y-5 text-center">
          {/* Brand Logo */}
          <img
            src="/Webapp/icons/icon-192.png"
            alt="Thiucham Logo"
            className="mx-auto h-16 w-16 object-contain drop-shadow-logo"
          />

          <div className="space-y-2">
            <span className="inline-block rounded-pill bg-accent/20 px-3 py-1 text-caption tracking-wide text-ink uppercase">
              Thiucham
            </span>
            <h1 className="text-h1 text-ink xs:text-title">
              Your Digital Liangmai Song Book
            </h1>
          </div>

          {/* Primary & Secondary Action Buttons */}
          <div className="flex flex-col items-center justify-center gap-3 pt-2 xs:flex-row">
            <a
              href="app/"
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-pill bg-brand px-6 py-3 text-h5 text-brand-ink shadow-card transition-colors duration-200 ease-snappy hover:bg-brand-hover xs:w-auto"
            >
              Open from Browser
            </a>

            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-pill border border-border bg-surface px-6 py-3 text-h5 text-ink transition-colors duration-200 ease-snappy hover:bg-surface-hover xs:w-auto"
            >
              Download Android APK
            </a>
          </div>
        </header>

        {/* About Section */}
        <section className="space-y-4 rounded-card border border-border bg-surface p-6 shadow-card xs:p-8">
          <h2 className="text-h2 text-ink">About Thiucham</h2>

          <p className="text-body leading-relaxed text-ink-muted">
            Thiucham began on August 14th, 2024 with a heartfelt goal to make
            Liangmai Christian song lyrics easily accessible through a simple
            and meaningful application.
          </p>

          <p className="text-body leading-relaxed text-ink-muted">
            Today, Thiucham continues to grow as a modern web app, offering a
            smoother and more reliable experience for everyone.
          </p>
        </section>

        {/* Song Collections & Features Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Song Collections */}
          <section className="space-y-4 rounded-card border border-border bg-surface p-6 shadow-card">
            <h2 className="flex items-center gap-2 text-h3 text-ink">
              <span
                className="h-2 w-2 rounded-pill bg-accent"
                aria-hidden="true"
              />
              Song Collections
            </h2>

            <ul className="space-y-2.5">
              {collections.map((collection) => (
                <li
                  key={collection}
                  className="rounded-card border border-border bg-bg px-4 py-3 text-h5 text-ink transition-colors duration-150 ease-snappy hover:bg-surface-hover"
                >
                  {collection}
                </li>
              ))}
            </ul>
          </section>

          {/* Features */}
          <section className="space-y-4 rounded-card border border-border bg-surface p-6 shadow-card">
            <h2 className="flex items-center gap-2 text-h3 text-ink">
              <span
                className="h-2 w-2 rounded-pill bg-brand"
                aria-hidden="true"
              />
              Features
            </h2>

            <ul className="space-y-3 text-body text-ink-muted">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-pill bg-accent"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Contact & Footer Section */}
        <footer className="space-y-4 rounded-card border border-border bg-surface p-6 text-center">
          <div className="space-y-1">
            <h2 className="text-h4 text-ink">Contact Info</h2>
            <p className="text-small text-ink-muted">
              Email:{" "}
              <a
                href="mailto:thiuchamlyricsliangmai@gmail.com"
                className="text-brand underline underline-offset-4 transition-colors hover:text-brand-hover"
              >
                thiuchamlyricsliangmai@gmail.com
              </a>
            </p>
          </div>

          <div>
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-pill bg-accent px-5 py-2.5 text-h6 text-accent-ink transition-colors duration-200 ease-snappy hover:bg-accent-hover"
            >
              Leave a Review
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
