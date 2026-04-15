'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

// Base fallback user data for the dashboard UI
const baseUser = {
  username: 'PortalMage_XIII',
  discordTag: '#4269',
  discordId: '123456789012345678',
  avatar: null as string | null, // Discord avatar URL goes here
  banner: null as string | null,
  rank: 'CONJURER',
  rankBadge: '🌀',
  joinedAt: 'March 2025',
  xp: 4200,
  xpNext: 5000,
  status: 'online' as 'online' | 'idle' | 'dnd' | 'offline',
};

const STATUS_COLORS: Record<string, string> = {
  online:  '#00ff88',
  idle:    '#ffcc00',
  dnd:     '#ff3366',
  offline: '#555',
};

const STATUS_LABELS: Record<string, string> = {
  online:  'ONLINE',
  idle:    'IDLE',
  dnd:     'DO NOT DISTURB',
  offline: 'OFFLINE',
};

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const [copied, setCopied] = useState(false);

  const sessionUser = session?.user as any;
  const mockUser = {
    ...baseUser,
    username: sessionUser?.name ?? baseUser.username,
    discordTag: sessionUser?.tag ?? baseUser.discordTag,
    discordId: sessionUser?.id ?? baseUser.discordId,
    avatar: sessionUser?.image ?? baseUser.avatar,
  };

  const xpPercent = Math.round((mockUser.xp / mockUser.xpNext) * 100);

  const copyId = () => {
    navigator.clipboard.writeText(mockUser.discordId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const initials = mockUser.username.slice(0, 2).toUpperCase();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap');

        :root {
          --black:          #0a0010;
          --deep:           #0f0020;
          --violet-darkest: #1a0035;
          --violet-dark:    #2d0060;
          --violet:         #6a0dad;
          --violet-mid:     #8b2be2;
          --violet-bright:  #b44eff;
          --violet-glow:    #d080ff;
          --pixel-white:    #e8d5ff;
          --pixel-gold:     #ffcc00;
          --pixel-teal:     #00ffcc;
          --pixel-red:      #ff3366;
          --pixel-green:    #00ff88;
        }

        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html, body { min-height: 100%; background: var(--black); font-family: 'Press Start 2P', monospace; color: var(--pixel-white); overflow-x: hidden; }

        /* SCANLINES */
        body::before {
          content: ''; position: fixed; inset: 0;
          background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.12) 2px, rgba(0,0,0,0.12) 4px);
          pointer-events: none; z-index: 9999;
        }

        /* GRID BG */
        body::after {
          content: ''; position: fixed; inset: 0;
          background-image: linear-gradient(rgba(106,13,173,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(106,13,173,0.05) 1px, transparent 1px);
          background-size: 32px 32px; pointer-events: none; z-index: 0;
        }

        /* ── TOPBAR ── */
        .topbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          background: var(--black); border-bottom: 4px solid var(--violet-mid);
          padding: 12px 32px; display: flex; align-items: center; justify-content: space-between;
          box-shadow: 0 0 20px rgba(106,13,173,0.5);
        }

        .topbar-logo { font-size: 10px; color: var(--violet-glow); text-shadow: 0 0 8px var(--violet-bright), 2px 2px 0 var(--violet-dark); letter-spacing: 2px; text-decoration: none; }

        .topbar-right { display: flex; align-items: center; gap: 16px; }

        .topbar-user {
          display: flex; align-items: center; gap: 10px;
          font-family: 'VT323', monospace; font-size: 18px; color: var(--violet-bright);
        }

        .topbar-avatar {
          width: 32px; height: 32px;
          border: 2px solid var(--violet-mid);
          display: flex; align-items: center; justify-content: center;
          background: var(--violet-darkest);
          font-size: 12px; color: var(--violet-glow);
          font-family: 'Press Start 2P', monospace;
          position: relative;
        }

        .status-dot {
          width: 10px; height: 10px;
          position: absolute; bottom: -3px; right: -3px;
          border: 2px solid var(--black);
        }

        .logout-btn {
          font-family: 'Press Start 2P', monospace; font-size: 7px;
          background: transparent; color: var(--pixel-red);
          border: 2px solid var(--pixel-red); padding: 8px 12px;
          cursor: pointer; text-decoration: none; display: inline-block;
          transition: background 0.1s, color 0.1s;
          clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
        }
        .logout-btn:hover { background: var(--pixel-red); color: #fff; }

        /* ── PAGE ── */
        .dashboard {
          position: relative; z-index: 2;
          min-height: 100vh;
          padding: 100px 32px 60px;
          display: flex; flex-direction: column; align-items: center;
          gap: 32px;
        }

        .page-label {
          font-family: 'VT323', monospace; font-size: 18px;
          color: var(--violet-mid); letter-spacing: 4px;
          animation: blink 1.4s step-end infinite;
        }

        @keyframes blink { 0%,100% { opacity:1; } 50% { opacity:0; } }

        /* ── PROFILE CARD ── */
        .profile-card {
          width: 100%; max-width: 520px;
          background: var(--violet-darkest);
          border: 4px solid var(--violet-mid);
          box-shadow: 8px 8px 0 rgba(0,0,0,0.6), 0 0 40px rgba(106,13,173,0.2) inset;
          clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
          overflow: hidden;
          animation: fadeUp 0.6s ease both;
          position: relative;
        }

        @keyframes fadeUp { from { opacity:0; transform: translateY(24px); } to { opacity:1; transform: translateY(0); } }

        /* card corner label */
        .profile-card::before {
          content: '[ MAGE PROFILE ]';
          position: absolute; top: -13px; left: 24px;
          font-size: 8px; background: var(--black);
          padding: 0 8px; color: var(--pixel-gold); letter-spacing: 2px;
        }

        /* top accent */
        .profile-card::after {
          content: '';
          position: absolute; top: -4px; right: 48px;
          width: 60px; height: 4px; background: var(--violet-bright);
        }

        /* ── BANNER ── */
        .profile-banner {
          height: 100px;
          background: linear-gradient(135deg, #1a0035 0%, #2d0060 40%, #6a0dad 70%, #1a0035 100%);
          position: relative;
          overflow: hidden;
        }

        .profile-banner::before {
          content: '';
          position: absolute; inset: 0;
          background-image: linear-gradient(rgba(180,78,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(180,78,255,0.1) 1px, transparent 1px);
          background-size: 16px 16px;
        }

        /* pixel stars on banner */
        .banner-star {
          position: absolute;
          background: var(--pixel-gold);
          animation: twinkle 2s ease-in-out infinite;
        }

        @keyframes twinkle { 0%,100% { opacity:1; } 50% { opacity:0.2; } }

        /* ── AVATAR AREA ── */
        .avatar-area {
          padding: 0 28px;
          margin-top: -40px;
          display: flex;
          align-items: flex-end;
          gap: 16px;
          position: relative;
          z-index: 2;
        }

        .avatar-wrap {
          position: relative;
          width: 80px; height: 80px;
          flex-shrink: 0;
        }

        .avatar-frame {
          width: 80px; height: 80px;
          border: 4px solid var(--violet-mid);
          background: var(--deep);
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; color: var(--violet-glow);
          font-family: 'Press Start 2P', monospace;
          box-shadow: 4px 4px 0 rgba(0,0,0,0.5), 0 0 16px rgba(180,78,255,0.3);
          overflow: hidden;
          image-rendering: pixelated;
        }

        .avatar-frame img { width: 100%; height: 100%; object-fit: cover; image-rendering: pixelated; }

        .avatar-status {
          position: absolute; bottom: 2px; right: 2px;
          width: 16px; height: 16px;
          border: 3px solid var(--violet-darkest);
        }

        .avatar-rank-badge {
          position: absolute; top: -8px; left: -8px;
          width: 24px; height: 24px;
          background: var(--black);
          border: 2px solid var(--violet-mid);
          display: flex; align-items: center; justify-content: center;
          font-size: 12px;
        }

        .avatar-side {
          padding-bottom: 8px;
          flex: 1;
        }

        .username-row {
          display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
          margin-bottom: 6px;
        }

        .username {
          font-size: 11px; color: var(--pixel-white);
          text-shadow: 2px 2px 0 var(--violet-dark);
          line-height: 1.4;
        }

        .rank-pill {
          font-family: 'VT323', monospace; font-size: 14px;
          background: rgba(139,43,226,0.2);
          border: 2px solid var(--violet-mid);
          color: var(--violet-glow);
          padding: 2px 8px; letter-spacing: 1px;
        }

        .discord-tag {
          font-family: 'VT323', monospace; font-size: 18px;
          color: var(--violet-mid);
        }

        /* ── INFO BODY ── */
        .profile-body {
          padding: 20px 28px 28px;
          display: flex; flex-direction: column; gap: 20px;
        }

        /* DIVIDER */
        .px-divider {
          height: 4px;
          background: repeating-linear-gradient(90deg, var(--violet-dark) 0, var(--violet-dark) 6px, transparent 6px, transparent 12px);
        }

        /* INFO ROWS */
        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .info-box {
          background: var(--deep);
          border: 2px solid var(--violet-dark);
          padding: 12px 14px;
          position: relative;
          transition: border-color 0.15s;
        }

        .info-box:hover { border-color: var(--violet-bright); }

        .info-box-label {
          font-size: 7px; color: var(--violet-mid);
          letter-spacing: 1px; margin-bottom: 8px; display: block;
        }

        .info-box-value {
          font-family: 'VT323', monospace; font-size: 20px;
          color: var(--pixel-white); line-height: 1.2;
        }

        .info-box-value.gold { color: var(--pixel-gold); }
        .info-box-value.teal { color: var(--pixel-teal); }

        /* STATUS INDICATOR */
        .status-row {
          display: flex; align-items: center; gap: 8px;
        }

        .status-square {
          width: 12px; height: 12px; flex-shrink: 0;
        }

        /* DISCORD ID ROW */
        .id-row {
          background: var(--deep);
          border: 2px solid var(--violet-dark);
          padding: 12px 14px;
          display: flex; align-items: center; justify-content: space-between;
          gap: 12px;
          transition: border-color 0.15s;
        }

        .id-row:hover { border-color: var(--violet-bright); }

        .id-label { font-size: 7px; color: var(--violet-mid); letter-spacing: 1px; display: block; margin-bottom: 4px; }

        .id-value {
          font-family: 'VT323', monospace; font-size: 18px;
          color: #a880d0; letter-spacing: 1px;
        }

        .copy-btn {
          font-family: 'Press Start 2P', monospace; font-size: 7px;
          background: var(--violet-dark); color: var(--violet-bright);
          border: 2px solid var(--violet-mid); padding: 6px 10px;
          cursor: pointer; white-space: nowrap; flex-shrink: 0;
          clip-path: polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 5px 100%, 0 calc(100% - 5px));
          transition: background 0.1s, color 0.1s;
        }
        .copy-btn:hover { background: var(--violet-mid); color: #fff; }
        .copy-btn.copied { background: var(--pixel-green); color: #000; border-color: var(--pixel-green); }

        /* XP BAR */
        .xp-section { }

        .xp-header {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 8px;
        }

        .xp-label { font-size: 7px; color: var(--violet-mid); letter-spacing: 1px; }
        .xp-numbers { font-family: 'VT323', monospace; font-size: 18px; color: var(--pixel-gold); }

        .xp-track {
          height: 16px;
          background: var(--deep);
          border: 3px solid var(--violet-dark);
          position: relative;
          overflow: hidden;
        }

        .xp-fill {
          height: 100%;
          background: repeating-linear-gradient(
            90deg,
            var(--violet-mid) 0, var(--violet-mid) 8px,
            var(--violet-bright) 8px, var(--violet-bright) 16px
          );
          transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }

        .xp-fill::after {
          content: '';
          position: absolute; right: 0; top: 0; bottom: 0;
          width: 4px; background: #fff; opacity: 0.6;
          animation: xp-pulse 1s ease-in-out infinite;
        }

        @keyframes xp-pulse { 0%,100% { opacity:0.6; } 50% { opacity:0.1; } }

        .xp-percent {
          font-family: 'VT323', monospace; font-size: 15px;
          color: var(--violet-bright); text-align: right; margin-top: 4px;
        }

        /* ACTION BUTTONS */
        .action-row {
          display: flex; gap: 12px; flex-wrap: wrap;
        }

        .action-btn {
          flex: 1;
          font-family: 'Press Start 2P', monospace; font-size: 7px;
          background: var(--violet-dark); color: var(--violet-bright);
          border: 3px solid var(--violet-mid); padding: 12px 8px;
          cursor: pointer; text-align: center; text-decoration: none;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
          box-shadow: 4px 4px 0 rgba(0,0,0,0.4);
          transition: transform 0.1s, box-shadow 0.1s, background 0.1s;
          line-height: 1.6;
        }

        .action-btn:hover {
          transform: translate(-2px,-2px);
          box-shadow: 6px 6px 0 rgba(0,0,0,0.4);
          background: var(--violet-mid); color: #fff;
        }

        .action-btn:active { transform: translate(2px,2px); box-shadow: 2px 2px 0 rgba(0,0,0,0.4); }

        .action-btn.danger {
          border-color: var(--pixel-red); color: var(--pixel-red);
        }

        .action-btn.danger:hover { background: var(--pixel-red); color: #fff; }

        /* NEXT RANK HINT */
        .next-rank {
          font-family: 'VT323', monospace; font-size: 16px;
          color: var(--violet-mid); text-align: center;
          border-top: 2px dashed var(--violet-dark);
          padding-top: 16px;
        }

        .next-rank span { color: var(--violet-glow); }

        @media (max-width: 560px) {
          .dashboard { padding: 90px 16px 40px; }
          .topbar { padding: 10px 16px; }
          .info-grid { grid-template-columns: 1fr; }
          .username { font-size: 9px; }
        }
      `}</style>

      {/* TOPBAR */}
      <nav className="topbar">
        <Link href="/" className="topbar-logo">⬡ T.O.P.M.</Link>
        <div className="topbar-right">
          <div className="topbar-user">
            <div className="topbar-avatar">
              {mockUser.avatar
                ? <img src={mockUser.avatar} alt="avatar" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                : initials
              }
              <div className="status-dot" style={{ background: STATUS_COLORS[mockUser.status] }}></div>
            </div>
            {mockUser.username}
          </div>
          <button type="button" className="logout-btn" onClick={() => signOut({ callbackUrl: '/' })}>⏻ LOGOUT</button>
        </div>
      </nav>

      {/* DASHBOARD */}
      <main className="dashboard">
        <p className="page-label">▓ MAGE DASHBOARD ▓</p>

        {/* PROFILE CARD */}
        <div className="profile-card">

          {/* BANNER */}
          <div className="profile-banner">
            {/* pixel stars */}
            {[
              {w:4,h:4,t:20,l:40}, {w:8,h:8,t:10,l:80}, {w:4,h:4,t:30,l:160},
              {w:6,h:6,t:15,l:240}, {w:4,h:4,t:50,l:320}, {w:8,h:8,t:8,l:400},
              {w:4,h:4,t:40,l:450}, {w:6,h:6,t:25,l:500},
            ].map((s,i) => (
              <div key={i} className="banner-star" style={{
                width: s.w, height: s.h, top: s.t, left: `${s.l}px`,
                animationDelay: `${i * 0.3}s`,
              }}/>
            ))}
          </div>

          {/* AVATAR AREA */}
          <div className="avatar-area">
            <div className="avatar-wrap">
              <div className="avatar-frame">
                {mockUser.avatar
                  ? <img src={mockUser.avatar} alt="avatar"/>
                  : initials
                }
              </div>
              <div className="avatar-status" style={{ background: STATUS_COLORS[mockUser.status] }}></div>
              <div className="avatar-rank-badge">{mockUser.rankBadge}</div>
            </div>
            <div className="avatar-side">
              <div className="username-row">
                <span className="username">{mockUser.username}</span>
                <span className="rank-pill">{mockUser.rank}</span>
              </div>
              <span className="discord-tag">{mockUser.discordTag}</span>
            </div>
          </div>

          {/* BODY */}
          <div className="profile-body">

            <div className="px-divider"></div>

            {/* INFO GRID */}
            <div className="info-grid">
              <div className="info-box">
                <span className="info-box-label">⚔ RANK</span>
                <span className="info-box-value">{mockUser.rankBadge} {mockUser.rank}</span>
              </div>
              <div className="info-box">
                <span className="info-box-label">📅 JOINED</span>
                <span className="info-box-value teal">{mockUser.joinedAt}</span>
              </div>
              <div className="info-box">
                <span className="info-box-label">🔹 DISCORD TAG</span>
                <span className="info-box-value gold">{mockUser.discordTag}</span>
              </div>
              <div className="info-box" style={{gridColumn:'1/-1'}}>
                <span className="info-box-label">🔆 STATUS</span>
                <div className="status-row">
                  <div className="status-square" style={{ background: STATUS_COLORS[mockUser.status] }}></div>
                  <span className="info-box-value" style={{ color: STATUS_COLORS[mockUser.status] }}>
                    {STATUS_LABELS[mockUser.status]}
                  </span>
                </div>
              </div>
            </div>

            {/* DISCORD ID */}
            <div className="id-row">
              <div>
                <span className="id-label">🔷 DISCORD ID</span>
                <span className="id-value">{mockUser.discordId}</span>
              </div>
              <button
                className={`copy-btn ${copied ? 'copied' : ''}`}
                onClick={copyId}
              >
                {copied ? '✔ COPIED' : '⧉ COPY'}
              </button>
            </div>

            <div className="px-divider"></div>

            {/* XP BAR */}
            <div className="xp-section">
              <div className="xp-header">
                <span className="xp-label">⚡ ARCANE XP</span>
                <span className="xp-numbers">{mockUser.xp.toLocaleString()} / {mockUser.xpNext.toLocaleString()}</span>
              </div>
              <div className="xp-track">
                <div className="xp-fill" style={{ width: `${xpPercent}%` }}></div>
              </div>
              <p className="xp-percent">{xpPercent}% TO NEXT RANK</p>
            </div>

            <div className="px-divider"></div>

            {/* ACTIONS */}
            <div className="action-row">
              <a href="https://discord.gg/your-invite" target="_blank" rel="noreferrer" className="action-btn">
                🔷 OPEN DISCORD
              </a>
              <button className="action-btn">
                ✏️ EDIT PROFILE
              </button>
              <Link href="/" className="action-btn danger">
                ⏻ LOGOUT
              </Link>
            </div>

            {/* NEXT RANK HINT */}
            <p className="next-rank">
              {mockUser.xpNext - mockUser.xp} XP until <span>ARCANIST ⚡</span>
            </p>

          </div>
        </div>
      </main>
    </>
  );
}
