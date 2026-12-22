import Image from "next/image";

function ArrowDownIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="button-icon"
    >
      <path
        d="M10 2.75v9.5m0 0 3.75-3.75M10 12.25 6.25 8.5M3.5 13.25v2.5c0 .55.45 1 1 1h11c.55 0 1-.45 1-1v-2.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AndroidIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      className="platform-icon android-icon"
    >
      <path
        d="M9.3 11.4a7.1 7.1 0 0 1 13.4 0M7 13h18v9.4a1.6 1.6 0 0 1-1.6 1.6H8.6A1.6 1.6 0 0 1 7 22.4V13Zm3.2-5.8-1.5-2.3m13.1 2.3 1.5-2.3M3.8 14v7m24.4-7v7M11.5 24v3m9-3v3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r=".8" fill="currentColor" />
      <circle cx="20" cy="10" r=".8" fill="currentColor" />
    </svg>
  );
}

function WindowsIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="currentColor"
      className="platform-icon windows-icon"
    >
      <path d="M3.5 7.1 14 5.7v9.6H3.5V7.1Zm12.2-1.6L28.5 3.5v11.8H15.7V5.5ZM3.5 16.9H14v9.5L3.5 25v-8.1Zm12.2 0h12.8v11.6l-12.8-1.8V16.9Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="brand" href="#" aria-label="Tic Tac Toe home">
          <Image
            src="/gameimg.png"
            alt=""
            width={48}
            height={48}
            className="brand-image"
            priority
          />
          <span className="brand-name">Tic Tac Toe</span>
        </a>
        <a className="header-link" href="#downloads">
          Get the game <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            THE CLASSIC, READY TO PLAY
          </div>
          <h1 id="hero-title">
            A little strategy.
            <br />
            <span>A lot of fun.</span>
          </h1>
          <p className="hero-description">
            Make your move, outsmart your opponent, and claim the grid. Pick
            your device and jump into a quick game.
          </p>
          <a className="text-link" href="#downloads">
            Find your download <span aria-hidden="true">↓</span>
          </a>
          <div className="hero-note">
            <span className="note-line" />
            <span>Small game. Big rematch energy.</span>
          </div>
        </div>

        <div className="hero-art" aria-label="Tic Tac Toe game artwork">
          <div className="art-glow" />
          <div className="art-frame">
            <Image
              src="/gameimg.png"
              alt="Neon X and O game board"
              width={1024}
              height={1024}
              className="game-art-image"
              priority
            />
          </div>
          <div className="art-caption">
            <span className="caption-mark">✳</span>
            <span>
              <strong>Ready when you are</strong>
              <small>Choose a platform below</small>
            </span>
          </div>
        </div>
      </section>

      <section className="downloads-section" id="downloads" aria-labelledby="download-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker">YOUR MOVE</p>
            <h2 id="download-title">Choose your platform</h2>
          </div>
          <p className="section-description">
            One game, two ways to play.
            <br className="desktop-break" /> Pick your device to get started.
          </p>
        </div>

        <div className="download-grid">
          <article className="download-card android-card">
            <div className="card-topline">
              <div className="platform-badge">
                <AndroidIcon />
              </div>
              <span className="platform-label">MOBILE</span>
            </div>
            <div className="card-copy">
              <h3>Android</h3>
              <p>Take the next round with you. Download the Android app.</p>
            </div>
            <a
              className="download-button android-button"
              href="/downloads/tictactoe.apk"
              download
            >
              <span>Download for Android</span>
              <ArrowDownIcon />
            </a>
            <p className="file-note">APK file</p>
          </article>

          <article className="download-card windows-card">
            <div className="card-topline">
              <div className="platform-badge">
                <WindowsIcon />
              </div>
              <span className="platform-label">DESKTOP</span>
            </div>
            <div className="card-copy">
              <h3>Windows</h3>
              <p>Settle in for a rematch. Download the game for your PC.</p>
            </div>
            <a
              className="download-button windows-button"
              href="/downloads/tictactoe.zip"
              download
            >
              <span>Download for Windows</span>
              <ArrowDownIcon />
            </a>
            <p className="file-note">ZIP file</p>
          </article>
        </div>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#">
          <Image src="/gameimg.png" alt="" width={28} height={28} />
          <span>Tic Tac Toe</span>
        </a>
        <p>Made for one more round.</p>
      </footer>
    </main>
  );
}
