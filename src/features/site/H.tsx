export default function Home() {
  const collections = ["Hiuna Khomlui", "Khristen Madui Lui", "Luisan"];

  const features = [
    "Easy and smooth navigation",
    "Clean and distraction-free design",
    "Works across mobile and desktop",
    "No tracking — your privacy is respected",
  ];

  return (
    <main className="bg-bg text-ink min-h-screen font-sans">
      <div className="max-w-reading xs:px-6 xs:py-16 mx-auto space-y-12 px-4 py-12">
        {/* Hero Section */}
        <header className="space-y-5 text-center">
          {/* Brand Logo */}
          <img
            src="/Webapp/icons/icon-192.png"
            alt="Thiucham Logo"
            className="drop-shadow-logo mx-auto h-16 w-16 object-contain"
          />

          <div className="space-y-2">
            <span className="rounded-pill bg-accent/20 text-caption text-ink inline-block px-3 py-1 tracking-wide uppercase">
              Thiucham
            </span>
            <h1 className="text-h1 text-ink xs:text-title">
              Your Digital Liangmai Song Book
            </h1>
          </div>

          {/* Primary & Secondary Action Buttons */}
          <div className="xs:flex-row flex flex-col items-center justify-center gap-3 pt-2">
            <a
              href="app/"
              target="_blank"
              rel="noreferrer"
              className="rounded-pill bg-brand text-h5 text-brand-ink shadow-card ease-snappy hover:bg-brand-hover xs:w-auto w-full px-6 py-3 transition-colors duration-200"
            >
              Open from Browser
            </a>

            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="rounded-pill border-border bg-surface text-h5 text-ink ease-snappy hover:bg-surface-hover xs:w-auto w-full border px-6 py-3 transition-colors duration-200"
            >
              Download Android APK
            </a>
          </div>
        </header>

        {/* About Section */}
        <section className="rounded-card border-border bg-surface shadow-card xs:p-8 space-y-4 border p-6">
          <h2 className="text-h2 text-ink">About Thiucham</h2>

          <p className="text-body text-ink-muted leading-relaxed">
            Thiucham began on August 14th, 2024 with a heartfelt goal to make
            Liangmai Christian song lyrics easily accessible through a simple
            and meaningful application.
          </p>

          <p className="text-body text-ink-muted leading-relaxed">
            Today, Thiucham continues to grow as a modern web app, offering a
            smoother and more reliable experience for everyone.
          </p>
        </section>

        {/* Song Collections & Features Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Song Collections */}
          <section className="rounded-card border-border bg-surface shadow-card space-y-4 border p-6">
            <h2 className="text-h3 text-ink flex items-center gap-2">
              <span
                className="rounded-pill bg-accent h-2 w-2"
                aria-hidden="true"
              />
              Song Collections
            </h2>

            <ul className="space-y-2.5">
              {collections.map((collection) => (
                <li
                  key={collection}
                  className="rounded-card border-border bg-bg text-h5 text-ink ease-snappy hover:bg-surface-hover border px-4 py-3 transition-colors duration-150"
                >
                  {collection}
                </li>
              ))}
            </ul>
          </section>

          {/* Features */}
          <section className="rounded-card border-border bg-surface shadow-card space-y-4 border p-6">
            <h2 className="text-h3 text-ink flex items-center gap-2">
              <span
                className="rounded-pill bg-brand h-2 w-2"
                aria-hidden="true"
              />
              Features
            </h2>

            <ul className="text-body text-ink-muted space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span
                    className="rounded-pill bg-accent mt-2 h-1.5 w-1.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Contact & Footer Section */}
        <footer className="rounded-card border-border bg-surface space-y-4 border p-6 text-center">
          <div className="space-y-1">
            <h2 className="text-h4 text-ink">Contact Info</h2>
            <p className="text-small text-ink-muted">
              Email:{" "}
              <a
                href="mailto:thiuchamlyricsliangmai@gmail.com"
                className="text-brand hover:text-brand-hover underline underline-offset-4 transition-colors"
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
              className="rounded-pill bg-accent text-h6 text-accent-ink ease-snappy hover:bg-accent-hover inline-block px-5 py-2.5 transition-colors duration-200"
            >
              Leave a Review
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
