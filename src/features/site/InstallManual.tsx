const INSTALL_URL = "app/";

const guides = [
  {
    id: "android",
    platform: "Android",
    browsers: "Chrome / Edge / Brave",
    steps: [
      <>
        Open{" "}
        <a
          href={INSTALL_URL}
          target="_blank"
          rel="noreferrer"
          className="text-brand underline underline-offset-4 hover:text-brand-hover transition-colors"
        >
          thiucham.github.io/Webapp
        </a>{" "}
        in <strong className="font-semibold text-ink">Chrome</strong>.
      </>,
      <>
        Tap the{" "}
        <strong className="font-semibold text-ink">
          three-dot menu (⋮)
        </strong>{" "}
        in the top-right corner of the browser.
      </>,
      <>
        Tap{" "}
        <strong className="font-semibold text-ink">
          Add to Home screen
        </strong>{" "}
        or <strong className="font-semibold text-ink">Install app</strong>, then
        confirm by tapping{" "}
        <strong className="font-semibold text-ink">Install</strong>.
      </>,
    ],
  },
  {
    id: "ios",
    platform: "iPhone & iPad",
    browsers: "Safari",
    steps: [
      <>
        Open{" "}
        <a
          href={INSTALL_URL}
          target="_blank"
          rel="noreferrer"
          className="text-brand underline underline-offset-4 hover:text-brand-hover transition-colors"
        >
          thiucham.github.io/Webapp
        </a>{" "}
        in <strong className="font-semibold text-ink">Safari</strong>.
      </>,
      <>
        Tap the <strong className="font-semibold text-ink">Share</strong> icon
        (the square with an arrow pointing up) at the bottom of the screen.
      </>,
      <>
        Scroll down and tap{" "}
        <strong className="font-semibold text-ink">Add to Home Screen</strong>,
        then tap <strong className="font-semibold text-ink">Add</strong> in the
        top-right corner.
      </>,
    ],
  },
  {
    id: "desktop",
    platform: "Desktop",
    browsers: "Chrome / Edge",
    steps: [
      <>
        Open{" "}
        <a
          href={INSTALL_URL}
          target="_blank"
          rel="noreferrer"
          className="text-brand underline underline-offset-4 hover:text-brand-hover transition-colors"
        >
          thiucham.github.io/Webapp
        </a>{" "}
        in Chrome or Edge.
      </>,
      <>
        Click the{" "}
        <strong className="font-semibold text-ink">Install icon</strong> on the
        right side of the address bar (or open the browser menu{" "}
        <strong className="font-semibold text-ink">⋮</strong> →{" "}
        <strong className="font-semibold text-ink">
          Cast, save, and share
        </strong>{" "}
        →{" "}
        <strong className="font-semibold text-ink">
          Install page as app
        </strong>
        ).
      </>,
      <>
        Click <strong className="font-semibold text-ink">Install</strong> to add
        Thiucham to your apps and desktop.
      </>,
    ],
  },
];

const notes = [
  {
    title: "Automatic updates",
    body: "Unlike an APK, the installed web app updates automatically whenever new songs or features are published—you never have to reinstall it.",
  },
  {
    title: "Use the main browser",
    body: "If you opened this link inside WhatsApp, Facebook, or Instagram's in-app browser, tap the menu and choose Open in Chrome or Open in Safari first, as in-app browsers do not support installing apps.",
  },
  {
    title: "Already on the app?",
    body: "If you are viewing this page inside Thiucham right now, just open your browser's menu directly without opening a new tab.",
  },
];

export default function InstallManual() {
  return (
    <main className="min-h-screen bg-bg text-ink font-sans">
      <div className="mx-auto max-w-reading px-4 py-10 sm:px-6 sm:py-14 space-y-10">
        {/* Hero Header */}
        <header className="rounded-card border border-border bg-surface p-6 sm:p-8 shadow-card space-y-4">
          <span className="inline-block rounded-pill bg-accent/15 px-3 py-1 text-caption font-medium uppercase tracking-wider text-ink">
            PWA Installation Guide
          </span>

          <div className="space-y-2">
            <h1 className="text-h1 sm:text-title text-ink">
              Install Thiucham App
            </h1>
            <p className="text-body leading-relaxed text-ink-muted">
              Thiucham works as an installable web app—no app store or APK
              download needed. Add it to your home screen for full-screen
              access and faster loading.
            </p>
          </div>

          <div className="pt-1">
            <a
              href={INSTALL_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-pill bg-brand px-6 py-3 text-h5 text-brand-ink shadow-card hover:bg-brand-hover transition-colors duration-200 ease-snappy"
            >
              Open Thiucham Web App
            </a>
          </div>
        </header>

        {/* Platform Guides */}
        <section aria-labelledby="platform-guides-heading" className="space-y-5">
          <h2 id="platform-guides-heading" className="text-h2 text-ink">
            How to Install on Your Device
          </h2>

          <div className="space-y-4">
            {guides.map((guide) => (
              <article
                key={guide.id}
                className="rounded-card border border-border bg-surface p-6 shadow-card space-y-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
                  <h3 className="text-h3 text-ink">{guide.platform}</h3>
                  <span className="rounded-pill bg-bg border border-border px-3 py-0.5 text-caption text-ink-muted">
                    {guide.browsers}
                  </span>
                </div>

                <ol className="space-y-3">
                  {guide.steps.map((step, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-body leading-relaxed text-ink-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-pill bg-accent/20 text-caption font-semibold text-ink tabular-nums"
                      >
                        {index + 1}
                      </span>
                      <span className="flex-1">{step}</span>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </section>

        {/* Helpful Notes */}
        <section
          aria-labelledby="good-to-know-heading"
          className="rounded-card border border-border bg-surface p-6 sm:p-8 shadow-card space-y-4"
        >
          <h2 id="good-to-know-heading" className="text-h2 text-ink">
            Good to Know
          </h2>

          <ul className="space-y-4">
            {notes.map((note) => (
              <li
                key={note.title}
                className="flex items-start gap-3 text-body leading-relaxed text-ink-muted"
              >
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-pill bg-accent"
                />
                <span>
                  <strong className="font-semibold text-ink">
                    {note.title}:
                  </strong>{" "}
                  {note.body}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
