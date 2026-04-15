'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap');

        :root {
          --black: #0a0010;
          --deep: #0f0020;
          --violet-darkest: #1a0035;
          --violet-dark: #2d0060;
          --violet: #6a0dad;
          --violet-mid: #8b2be2;
          --violet-bright: #b44eff;
          --violet-glow: #d080ff;
          --pixel-white: #e8d5ff;
          --pixel-gold: #ffcc00;
          --pixel-teal: #00ffcc;
          --pixel-red: #ff3366;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }

        body {
          background-color: var(--black);
          color: var(--pixel-white);
          font-family: 'Press Start 2P', monospace;
          image-rendering: pixelated;
          overflow-x: hidden;
        }

        body::before {
          content: '';
          position: fixed;
          inset: 0;
          background: repeating-linear-gradient(
            0deg, transparent, transparent 2px,
            rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px
          );
          pointer-events: none;
          z-index: 9999;
        }

        /* NAV */
        nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          background: var(--black);
          border-bottom: 4px solid var(--violet-mid);
          padding: 12px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 0 20px rgba(106,13,173,0.6);
        }

        .nav-logo {
          font-size: 10px;
          color: var(--violet-glow);
          text-shadow: 0 0 8px var(--violet-bright), 2px 2px 0 var(--violet-dark);
          letter-spacing: 2px;
        }

        .nav-links {
          display: flex;
          gap: 24px;
          list-style: none;
        }

        .nav-links a {
          font-family: 'VT323', monospace;
          font-size: 20px;
          color: var(--violet-bright);
          text-decoration: none;
          letter-spacing: 1px;
          transition: color 0.1s;
        }

        .nav-links a:hover { color: var(--pixel-gold); }

        .nav-btn {
          font-family: 'Press Start 2P', monospace;
          font-size: 8px;
          background: var(--violet);
          color: #fff;
          border: 0;
          padding: 10px 16px;
          cursor: pointer;
          clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
          box-shadow: 4px 4px 0 var(--violet-darkest);
          transition: transform 0.1s, box-shadow 0.1s;
          text-decoration: none;
          display: inline-block;
        }

        .nav-btn:hover {
          transform: translate(-2px, -2px);
          box-shadow: 6px 6px 0 var(--violet-darkest);
          background: var(--violet-mid);
        }

        /* HERO */
        #hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 120px 32px 60px;
          position: relative;
          background:
            radial-gradient(ellipse 80% 60% at 50% 40%, rgba(106,13,173,0.25) 0%, transparent 70%),
            var(--black);
          text-align: center;
          overflow: hidden;
        }

        #hero::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(106,13,173,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(106,13,173,0.07) 1px, transparent 1px);
          background-size: 32px 32px;
          pointer-events: none;
        }

        .hero-eyebrow {
          font-family: 'VT323', monospace;
          font-size: 18px;
          color: var(--pixel-teal);
          letter-spacing: 4px;
          margin-bottom: 20px;
          animation: blink 1.2s step-end infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        .portal-sprite {
          width: 160px;
          height: 160px;
          margin: 0 auto 32px;
          animation: float 3s ease-in-out infinite;
        }

        .portal-sprite svg {
          width: 100%;
          height: 100%;
          filter: drop-shadow(0 0 18px var(--violet-bright)) drop-shadow(0 0 40px var(--violet));
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        .hero-title {
          font-size: clamp(14px, 3vw, 28px);
          line-height: 1.8;
          color: var(--pixel-white);
          text-shadow: 3px 3px 0 var(--violet-dark), 0 0 20px var(--violet-bright), 0 0 40px var(--violet);
          margin-bottom: 16px;
          animation: fadeInDown 0.8s ease both;
        }

        .hero-title span { color: var(--violet-glow); display: block; }

        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .hero-sub {
          font-family: 'VT323', monospace;
          font-size: 22px;
          color: var(--violet-bright);
          max-width: 600px;
          margin: 0 auto 40px;
          line-height: 1.6;
          animation: fadeInDown 1s 0.2s ease both;
        }

        .hero-cta-group {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
          animation: fadeInDown 1s 0.4s ease both;
        }

        .btn-primary {
          font-family: 'Press Start 2P', monospace;
          font-size: 9px;
          background: var(--violet-mid);
          color: #fff;
          border: 0;
          padding: 14px 24px;
          cursor: pointer;
          clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
          box-shadow: 6px 6px 0 var(--violet-darkest), 0 0 20px rgba(139,43,226,0.4);
          text-decoration: none;
          display: inline-block;
          transition: transform 0.1s, box-shadow 0.1s;
        }

        .btn-primary:hover {
          transform: translate(-3px, -3px);
          box-shadow: 9px 9px 0 var(--violet-darkest), 0 0 30px rgba(180,78,255,0.6);
        }

        .btn-secondary {
          font-family: 'Press Start 2P', monospace;
          font-size: 9px;
          background: transparent;
          color: var(--violet-bright);
          border: 4px solid var(--violet-mid);
          padding: 10px 22px;
          cursor: pointer;
          clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
          box-shadow: 4px 4px 0 var(--violet-dark);
          text-decoration: none;
          display: inline-block;
          transition: transform 0.1s, box-shadow 0.1s;
        }

        .btn-secondary:hover {
          background: rgba(106,13,173,0.3);
          transform: translate(-3px,-3px);
          box-shadow: 7px 7px 0 var(--violet-dark);
        }

        .scroll-hint {
          position: absolute;
          bottom: 28px;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'VT323', monospace;
          font-size: 16px;
          color: var(--violet-mid);
          animation: bounce 1.5s infinite;
          letter-spacing: 2px;
        }

        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }

        /* STATS */
        .stats-bar {
          background: var(--violet-darkest);
          border-top: 4px solid var(--violet-mid);
          border-bottom: 4px solid var(--violet-mid);
          padding: 24px 32px;
          display: flex;
          justify-content: center;
          gap: 64px;
          flex-wrap: wrap;
        }

        .stat-item { text-align: center; }

        .stat-num {
          font-size: 24px;
          color: var(--pixel-gold);
          text-shadow: 2px 2px 0 #664400;
          display: block;
        }

        .stat-label {
          font-family: 'VT323', monospace;
          font-size: 18px;
          color: var(--violet-bright);
          margin-top: 4px;
          display: block;
        }

        /* SECTIONS */
        section { padding: 80px 32px; }

        .section-title {
          font-size: clamp(12px, 2vw, 18px);
          color: var(--violet-glow);
          text-align: center;
          margin-bottom: 8px;
          text-shadow: 2px 2px 0 var(--violet-dark), 0 0 16px var(--violet-bright);
        }

        .section-bar {
          width: 80px; height: 4px;
          background: var(--violet-mid);
          margin: 0 auto 48px;
          box-shadow: 0 0 12px var(--violet-bright);
        }

        .section-sub {
          font-family: 'VT323', monospace;
          font-size: 20px;
          color: var(--violet-bright);
          text-align: center;
          margin-bottom: 48px;
          margin-top: -36px;
        }

        /* FEATURES */
        #features {
          background:
            radial-gradient(ellipse 70% 50% at 50% 80%, rgba(45,0,96,0.3) 0%, transparent 70%),
            var(--deep);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 24px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .feature-card {
          background: var(--violet-darkest);
          border: 4px solid var(--violet-dark);
          padding: 28px 24px;
          position: relative;
          box-shadow: 6px 6px 0 rgba(0,0,0,0.5);
          transition: transform 0.15s, box-shadow 0.15s, border-color 0.15s;
          clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
        }

        .feature-card:hover {
          transform: translate(-4px, -4px);
          box-shadow: 10px 10px 0 rgba(0,0,0,0.5);
          border-color: var(--violet-bright);
        }

        .feature-icon { font-size: 32px; display: block; margin-bottom: 16px; }
        .feature-title { font-size: 9px; color: var(--violet-glow); margin-bottom: 12px; line-height: 1.6; }
        .feature-desc { font-family: 'VT323', monospace; font-size: 17px; color: #c8a8e8; line-height: 1.5; }

        /* LORE */
        .lore-box {
          background: var(--violet-darkest);
          border: 4px solid var(--violet-mid);
          padding: 40px;
          position: relative;
          box-shadow: 8px 8px 0 rgba(0,0,0,0.5);
          clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
          max-width: 860px;
          margin: 0 auto;
        }

        .lore-text { font-family: 'VT323', monospace; font-size: 20px; line-height: 1.8; color: #d8b8f8; }
        .lore-text strong { color: var(--violet-glow); font-family: 'Press Start 2P', monospace; font-size: 10px; }

        /* RULES */
        .rules-list { max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px; }

        .rule-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          background: var(--violet-darkest);
          border-left: 8px solid var(--violet-mid);
          padding: 16px 20px;
          box-shadow: 4px 4px 0 rgba(0,0,0,0.4);
          transition: border-color 0.15s, transform 0.15s;
        }

        .rule-item:hover { border-color: var(--violet-glow); transform: translateX(4px); }
        .rule-num { font-size: 8px; color: var(--pixel-gold); min-width: 28px; }
        .rule-text { font-family: 'VT323', monospace; font-size: 19px; color: #d0b0f0; line-height: 1.5; }

        /* RANKS */
        .ranks-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          max-width: 1000px;
          margin: 0 auto;
        }

        .rank-card {
          text-align: center;
          padding: 28px 16px;
          background: var(--violet-darkest);
          border: 4px solid var(--violet-dark);
          box-shadow: 6px 6px 0 rgba(0,0,0,0.5);
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
          transition: transform 0.15s;
        }

        .rank-card:hover { transform: translateY(-6px); }
        .rank-badge { font-size: 36px; display: block; margin-bottom: 12px; }
        .rank-name { font-size: 8px; color: var(--violet-glow); display: block; margin-bottom: 8px; }
        .rank-desc { font-family: 'VT323', monospace; font-size: 16px; color: #a880d0; line-height: 1.4; }

        /* JOIN */
        #join {
          background:
            radial-gradient(ellipse 90% 80% at 50% 50%, rgba(106,13,173,0.35) 0%, transparent 70%),
            var(--deep);
          text-align: center;
          padding: 100px 32px;
        }

        .join-title { font-size: clamp(14px, 3vw, 24px); color: var(--pixel-white); text-shadow: 3px 3px 0 var(--violet-dark); margin-bottom: 16px; }
        .join-sub { font-family: 'VT323', monospace; font-size: 22px; color: var(--violet-bright); margin-bottom: 40px; }

        .join-portal {
          font-size: 64px;
          display: block;
          margin: 0 auto 32px;
          animation: portal-spin 6s linear infinite;
        }

        @keyframes portal-spin {
          0% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.1); }
          100% { transform: rotate(360deg) scale(1); }
        }

        /* FOOTER */
        footer {
          background: var(--black);
          border-top: 4px solid var(--violet-dark);
          padding: 32px;
          text-align: center;
        }

        .footer-logo { font-size: 9px; color: var(--violet-mid); margin-bottom: 12px; }

        .footer-links {
          display: flex;
          justify-content: center;
          gap: 24px;
          flex-wrap: wrap;
          margin-bottom: 16px;
          list-style: none;
        }

        .footer-links a { font-family: 'VT323', monospace; font-size: 18px; color: var(--violet-bright); text-decoration: none; }
        .footer-links a:hover { color: var(--pixel-gold); }
        .footer-copy { font-family: 'VT323', monospace; font-size: 16px; color: var(--violet-dark); }

        .px-divider {
          width: 100%; height: 8px;
          background: repeating-linear-gradient(
            90deg, var(--violet-dark) 0px, var(--violet-dark) 8px,
            transparent 8px, transparent 16px
          );
          opacity: 0.5;
        }

        @media (max-width: 600px) {
          nav { padding: 10px 16px; }
          .nav-links { display: none; }
          .stats-bar { gap: 32px; }
        }
      `}</style>

      {/* NAV */}
      <nav>
        <span className="nav-logo">⬡ T.O.P.M.</span>
        <ul className="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#lore">Lore</a></li>
          <li><a href="#rules">Rules</a></li>
          <li><a href="#ranks">Ranks</a></li>
        </ul>
        <Link href="/auth" className="nav-btn">JOIN NOW</Link>
      </nav>

      {/* HERO */}
      <section id="hero">
        <p className="hero-eyebrow">▓▓▓ WELCOME, TRAVELER ▓▓▓</p>

        <div className="portal-sprite">
          <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
            <rect x="64" y="0" width="32" height="8" fill="#8b2be2"/>
            <rect x="32" y="8" width="32" height="8" fill="#8b2be2"/>
            <rect x="96" y="8" width="32" height="8" fill="#8b2be2"/>
            <rect x="16" y="16" width="16" height="16" fill="#6a0dad"/>
            <rect x="128" y="16" width="16" height="16" fill="#6a0dad"/>
            <rect x="8" y="32" width="8" height="32" fill="#6a0dad"/>
            <rect x="144" y="32" width="8" height="32" fill="#6a0dad"/>
            <rect x="0" y="64" width="8" height="32" fill="#8b2be2"/>
            <rect x="152" y="64" width="8" height="32" fill="#8b2be2"/>
            <rect x="8" y="96" width="8" height="32" fill="#6a0dad"/>
            <rect x="144" y="96" width="8" height="32" fill="#6a0dad"/>
            <rect x="16" y="128" width="16" height="16" fill="#6a0dad"/>
            <rect x="128" y="128" width="16" height="16" fill="#6a0dad"/>
            <rect x="32" y="144" width="32" height="8" fill="#8b2be2"/>
            <rect x="96" y="144" width="32" height="8" fill="#8b2be2"/>
            <rect x="64" y="152" width="32" height="8" fill="#8b2be2"/>
            <rect x="40" y="24" width="80" height="8" fill="#b44eff"/>
            <rect x="24" y="40" width="8" height="80" fill="#b44eff"/>
            <rect x="128" y="40" width="8" height="80" fill="#b44eff"/>
            <rect x="40" y="128" width="80" height="8" fill="#b44eff"/>
            <rect x="32" y="32" width="96" height="96" fill="#1a0035" opacity="0.9"/>
            <rect x="56" y="48" width="48" height="8" fill="#d080ff" opacity="0.7"/>
            <rect x="48" y="56" width="8" height="48" fill="#d080ff" opacity="0.7"/>
            <rect x="104" y="56" width="8" height="48" fill="#d080ff" opacity="0.7"/>
            <rect x="56" y="104" width="48" height="8" fill="#d080ff" opacity="0.7"/>
            <rect x="64" y="64" width="32" height="32" fill="#b44eff" opacity="0.5"/>
            <rect x="72" y="72" width="16" height="16" fill="#ffffff" opacity="0.9"/>
            <rect x="20" y="52" width="4" height="4" fill="#ffcc00"/>
            <rect x="136" y="52" width="4" height="4" fill="#ffcc00"/>
            <rect x="20" y="104" width="4" height="4" fill="#00ffcc"/>
            <rect x="136" y="104" width="4" height="4" fill="#00ffcc"/>
          </svg>
        </div>

        <h1 className="hero-title">
          THE ORDER OF<br/>
          <span>PORTAL MAGES</span>
        </h1>
        <p className="hero-sub">A Discord guild for arcane adventurers, pixel artists, and those who dare step through the void.</p>

        <div className="hero-cta-group">
          <Link href="/auth" className="btn-primary">⚔ ENTER THE PORTAL</Link>
          <a href="#lore" className="btn-secondary">📜 READ LORE</a>
        </div>

        <p className="scroll-hint">▼ SCROLL ▼</p>
      </section>

      {/* STATS */}
      <div className="stats-bar">
        <div className="stat-item"><span className="stat-num">1,337+</span><span className="stat-label">MEMBERS</span></div>
        <div className="stat-item"><span className="stat-num">24/7</span><span className="stat-label">ONLINE</span></div>
        <div className="stat-item"><span className="stat-num">50+</span><span className="stat-label">CHANNELS</span></div>
        <div className="stat-item"><span className="stat-num">∞</span><span className="stat-label">PORTALS</span></div>
      </div>

      <div className="px-divider"></div>

      {/* FEATURES */}
      <section id="features">
        <h2 className="section-title">GUILD FEATURES</h2>
        <p className="section-sub"></p>
        <div className="section-bar"></div>
        <div className="features-grid">
          {[
            { icon: '🎮', title: 'PIXEL ART EVENTS', desc: 'Weekly pixel art contests, art showcases, and community collab canvases. Earn XP and rare roles.' },
            { icon: '⚔️', title: 'ARCANE TOURNAMENTS', desc: "Seasonal PvP events and trivia battles. Prove your worth among the Order's finest mages." },
            { icon: '🤖', title: 'MAGIC BOTS', desc: 'Custom Discord bots for leveling, quests, economy, and portal summons. Powered by the arcane API.' },
            { icon: '📚', title: 'LORE ARCHIVES', desc: 'Deep world-building channels. Contribute to the ever-growing canon of the portal dimension.' },
            { icon: '🎵', title: 'CHIPTUNE LOUNGE', desc: 'Voice channels with curated chiptune & lo-fi streams. Study, chill, or game to 8-bit beats.' },
            { icon: '🌀', title: 'PORTAL NETWORK', desc: 'Cross-server events and partnerships. Travel between allied guilds through our portal network.' },
          ].map((f) => (
            <div className="feature-card" key={f.title}>
              <span className="feature-icon">{f.icon}</span>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="px-divider"></div>

      {/* LORE */}
      <section id="lore" style={{ background: 'var(--black)' }}>
        <h2 className="section-title">SERVER LORE</h2>
        <p className="section-sub"></p>
        <div className="section-bar"></div>
        <div className="lore-box">
          <p className="lore-text">
            Long before the first pixel was drawn, the <strong>ORDER OF PORTAL MAGES</strong> existed as whispers between dimensions.<br/><br/>
            In the ancient epoch of the Void Schism, seven archmages discovered rifts in the fabric of reality — doorways to worlds unseen. They forged a pact, binding their power into a single sigil: the <strong>ETERNAL PORTAL</strong>.<br/><br/>
            Centuries passed. The Order grew. Warriors, scholars, tricksters, and dreamers — all welcomed, all tested. To wear the badge of a Portal Mage is to stand at the edge of the known and leap willingly into the unknown.<br/><br/>
            <strong>Will you answer the call?</strong>
          </p>
        </div>
      </section>

      <div className="px-divider"></div>

      {/* RULES */}
      <section id="rules" style={{ background: 'var(--deep)' }}>
        <h2 className="section-title">GUILD CODEX</h2>
        <p className="section-sub"></p>
        <div className="section-bar"></div>
        <div className="rules-list">
          {[
            ['#01', 'Treat all members with respect. Harassment, hate speech, or toxicity will result in immediate removal.'],
            ['#02', 'No spam, excessive pinging, or self-promotion without permission from a guild officer.'],
            ['#03', 'Keep content in the correct channels. Misplaced posts may be purged by the Arcane Moderators.'],
            ['#04', 'NSFW content is strictly forbidden. This is a realm for all ages of mages.'],
            ['#05', "Follow Discord's Terms of Service and Community Guidelines at all times."],
            ['#06', 'What happens in the portal, stays in the portal. No drama leaking. We settle disputes internally.'],
          ].map(([num, text]) => (
            <div className="rule-item" key={num}>
              <span className="rule-num">{num}</span>
              <span className="rule-text">{text}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="px-divider"></div>

      {/* RANKS */}
      <section id="ranks" style={{ background: 'var(--black)' }}>
        <h2 className="section-title">MAGE RANKS</h2>
        <p className="section-sub"></p>
        <div className="section-bar"></div>
        <div className="ranks-grid">
          {[
            { badge: '🔮', name: 'APPRENTICE', desc: 'New arrivals. Welcome to the Order. Learn the ways of the portal.' },
            { badge: '⚗️', name: 'INITIATE', desc: 'Active members who have proven loyalty and joined the community.' },
            { badge: '🌀', name: 'CONJURER', desc: 'Regulars with XP and contributions. Access to restricted archives.' },
            { badge: '⚡', name: 'ARCANIST', desc: 'Veteran mages. Event organizers. Voice of the community.' },
            { badge: '👁️', name: 'PORTAL SAGE', desc: 'Elite masters. Guild council members. Shapers of the Order.' },
          ].map((r) => (
            <div className="rank-card" key={r.name}>
              <span className="rank-badge">{r.badge}</span>
              <span className="rank-name">{r.name}</span>
              <span className="rank-desc">{r.desc}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="px-divider"></div>

      {/* JOIN CTA */}
      <section id="join">
        <span className="join-portal">🌀</span>
        <h2 className="join-title">THE PORTAL AWAITS</h2>
        <p className="join-sub">Step through and join thousands of mages across the void. Your adventure begins now.</p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/auth" className="btn-primary">⚡ JOIN DISCORD</Link>
          <a href="#features" className="btn-secondary">★ LEARN MORE</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p className="footer-logo">⬡ THE ORDER OF PORTAL MAGES ⬡</p>
        <ul className="footer-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#lore">Lore</a></li>
          <li><a href="#rules">Rules</a></li>
          <li><a href="#ranks">Ranks</a></li>
          <li><a href="#join">Join</a></li>
        </ul>
        <p className="footer-copy">© 2025 THE ORDER OF PORTAL MAGES · ALL RIGHTS RESERVED · MADE WITH ✨ PIXEL MAGIC</p>
      </footer>
    </>
  );
}
