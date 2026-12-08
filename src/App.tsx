import { useState } from "react";
import { ArrowRight, Gavel, Trophy, Users, Zap } from "lucide-react";

type Mode = "official" | "custom";

export default function App() {
  const [mode, setMode] = useState<Mode>("custom");
  const [teamCount, setTeamCount] = useState(4);

  const playerPoolSize = Math.max(80, 20 * teamCount);

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="/" aria-label="Auction XI home">
          <span className="brand-mark"><Gavel size={19} /></span>
          <span>AUCTION<span className="brand-accent">XI</span></span>
        </a>
        <span className="topbar-tag"><span className="status-dot" /> EARLY ACCESS BUILD</span>
      </header>

      <section className="hero">
        <div className="eyebrow"><Zap size={14} /> YOUR LEAGUE. YOUR LEGACY.</div>
        <h1>Build your team.<br /><span>Own the auction.</span></h1>
        <p className="hero-copy">
          Gather your friends, enter the auction room and build a franchise
          capable of lifting the championship trophy.
        </p>

        <div className="setup-card">
          <div className="card-heading">
            <div>
              <span className="section-kicker">01 / CREATE YOUR LEAGUE</span>
              <h2>Choose your format</h2>
            </div>
            <span className="step-label">SETUP</span>
          </div>

          <div className="mode-switch" role="group" aria-label="League format">
            <button className={mode === "custom" ? "mode-option active" : "mode-option"} onClick={() => setMode("custom")}>
              <span className="mode-icon"><Users size={18} /></span>
              <span><strong>Custom League</strong><small>2–20 teams · Your rules</small></span>
            </button>
            <button className={mode === "official" ? "mode-option active" : "mode-option"} onClick={() => setMode("official")}>
              <span className="mode-icon"><Trophy size={18} /></span>
              <span><strong>Official IPL Mode</strong><small>Season-specific rules & teams</small></span>
            </button>
          </div>

          {mode === "custom" ? (
            <div className="team-config">
              <div className="config-label">
                <span>Number of franchises</span>
                <strong>{teamCount} <small>TEAMS</small></strong>
              </div>
              <input
                aria-label="Number of teams"
                type="range"
                min="2"
                max="20"
                value={teamCount}
                onChange={(event) => setTeamCount(Number(event.target.value))}
              />
              <div className="range-labels"><span>2 teams</span><span>20 teams</span></div>
              <div className="pool-preview">
                <div><span>PLAYER POOL TARGET</span><strong>{playerPoolSize}</strong></div>
                <p>Minimum 20 players per franchise, with an 80-player floor.</p>
              </div>
            </div>
          ) : (
            <div className="official-note">
              Official mode will use a verified season dataset and that season's published auction rules.
              No custom team count or invented player records.
            </div>
          )}

          <button className="primary-button" onClick={() => window.alert("League setup is the next development milestone. No room has been created yet.")}>
            Explore Auction XI <ArrowRight size={18} />
          </button>
          <p className="disclaimer">Preview interface · Multiplayer rooms and auction engine are not connected yet.</p>
        </div>

        <div className="feature-row">
          <div><Gavel size={17} /><span>Live bidding</span></div>
          <div><Users size={17} /><span>Friends & AI owners</span></div>
          <div><Trophy size={17} /><span>3D championship</span></div>
        </div>
      </section>

      <footer>AUCTION XI <span>·</span> BUILD YOUR DYNASTY</footer>
    </main>
  );
}