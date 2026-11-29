export default function Home() {
  const collections = [
    "Hiuna Khomlui",
    "Khristen Madui Lui",
    "Luisan",
  ];

  const features = [
    "Easy and smooth navigation",
    "Clean and distraction-free design",
    "Works across mobile and desktop",
    "No tracking — your privacy is respected",
  ];

  return (
    <main className="min-h-screen bg-bg text-ink font-sans">
      <div className="max-w-reading mx-auto px-4 py-12 xs:px-6 xs:py-16 space-y-12">
        
        {/* Hero Section */}
        <header className="text-center space-y-5">
          {/* Brand Logo */}
          <img
            src="/Webapp/icons/icon-192.png"
            alt="Thiucham Logo"
            className="w-16 h-16 mx-auto object-contain drop-shadow-logo"
          />

          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-pill bg-accent/20 text-ink text-caption tracking-wide uppercase">
              Thiucham
            </span>
            <h1 className="text-h1 xs:text-title text-ink">
              Your Digital Liangmai Song Book
            </h1>
          </div>

          {/* Primary & Secondary Action Buttons */}
          <div className="pt-2 flex flex-col xs:flex-row items-center justify-center gap-3">
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="w-full xs:w-auto px-6 py-3 rounded-pill bg-brand text-brand-ink text-h5 hover:bg-brand-hover transition-colors duration-200 ease-snappy shadow-card"
            >
              Open from Browser
            </a>

            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="w-full xs:w-auto px-6 py-3 rounded-pill bg-surface text-ink border border-border text-h5 hover:bg-surface-hover transition-colors duration-200 ease-snappy"
            >
              Download Android APK
            </a>
          </div>
        </header>

        {/* About Section */}
        <section className="p-6 xs:p-8 rounded-card bg-surface border border-border shadow-card space-y-4">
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Song Collections */}
          <section className="p-6 rounded-card bg-surface border border-border shadow-card space-y-4">
            <h2 className="text-h3 text-ink flex items-center gap-2">
              <span className="w-2 h-2 rounded-pill bg-accent" aria-hidden="true" />
              Song Collections
            </h2>

            <ul className="space-y-2.5">
              {collections.map((collection) => (
                <li
                  key={collection}
                  className="px-4 py-3 rounded-card bg-bg border border-border text-h5 text-ink hover:bg-surface-hover transition-colors duration-150 ease-snappy"
                >
                  {collection}
                </li>
              ))}
            </ul>
          </section>

          {/* Features */}
          <section className="p-6 rounded-card bg-surface border border-border shadow-card space-y-4">
            <h2 className="text-h3 text-ink flex items-center gap-2">
              <span className="w-2 h-2 rounded-pill bg-brand" aria-hidden="true" />
              Features
            </h2>

            <ul className="space-y-3 text-body text-ink-muted">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-pill bg-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Contact & Footer Section */}
        <footer className="p-6 rounded-card bg-surface border border-border text-center space-y-4">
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
              className="inline-block px-5 py-2.5 rounded-pill bg-accent text-accent-ink text-h6 hover:bg-accent-hover transition-colors duration-200 ease-snappy"
            >
              Leave a Review
            </a>
          </div>
        </footer>

      </div>
    </main>
  );
}
