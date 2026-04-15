'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [toast, setToast] = useState({ show: false, msg: '' });

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPw, setLoginPw] = useState('');
  const [loginEmailErr, setLoginEmailErr] = useState('');
  const [loginPwErr, setLoginPwErr] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [showLoginPw, setShowLoginPw] = useState(false);

  // Signup state
  const [signupUsername, setSignupUsername] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPw, setSignupPw] = useState('');
  const [signupConfirm, setSignupConfirm] = useState('');
  const [terms, setTerms] = useState(false);
  const [signupUsernameErr, setSignupUsernameErr] = useState('');
  const [signupEmailErr, setSignupEmailErr] = useState('');
  const [signupPwErr, setSignupPwErr] = useState('');
  const [signupConfirmErr, setSignupConfirmErr] = useState('');
  const [signupLoading, setSignupLoading] = useState(false);
  const [showSignupPw, setShowSignupPw] = useState(false);
  const [showSignupConfirm, setShowSignupConfirm] = useState(false);
  const [pwStrength, setPwStrength] = useState(0);

  const particlesRef = useRef<HTMLDivElement>(null);

  // Particles
  useEffect(() => {
    const container = particlesRef.current;
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.animationDuration = (6 + Math.random() * 10) + 's';
      p.style.animationDelay = (Math.random() * 10) + 's';
      container.appendChild(p);
    }
  }, []);

  const showToast = (msg: string) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast({ show: false, msg: '' }), 3500);
  };

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const checkStrength = (val: string) => {
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    setPwStrength(score);
  };

  const strengthLabel = ['—', 'WEAK ░░░', 'MEDIUM ▒▒░', 'STRONG ▓▒░', 'MAX POWER ▓▓▓'][pwStrength] || '—';
  const strengthClass = ['', 'weak', 'medium', 'medium', 'strong'][pwStrength] || '';

  const handleLogin = () => {
    let valid = true;
    setLoginEmailErr('');
    setLoginPwErr('');
    if (!validateEmail(loginEmail)) { setLoginEmailErr('Invalid email spell detected'); valid = false; }
    if (!loginPw) { setLoginPwErr('Password cannot be empty'); valid = false; }
    if (!valid) return;
    setLoginLoading(true);
    setTimeout(() => {
      setLoginLoading(false);
      showToast('✔ PORTAL UNLOCKED — WELCOME BACK, MAGE!');
    }, 2000);
  };

  const handleSignup = () => {
    let valid = true;
    setSignupUsernameErr('');
    setSignupEmailErr('');
    setSignupPwErr('');
    setSignupConfirmErr('');
    if (signupUsername.length < 3 || signupUsername.length > 20) { setSignupUsernameErr('Mage name must be 3–20 characters'); valid = false; }
    if (!validateEmail(signupEmail)) { setSignupEmailErr('Invalid email spell detected'); valid = false; }
    if (signupPw.length < 8) { setSignupPwErr('Password must be at least 8 characters'); valid = false; }
    if (signupPw !== signupConfirm) { setSignupConfirmErr('Passwords do not match'); valid = false; }
    if (!terms) { alert('⚠ You must accept the Guild Codex!'); valid = false; }
    if (!valid) return;
    setSignupLoading(true);
    setTimeout(() => {
      setSignupLoading(false);
      showToast(`✔ WELCOME TO THE ORDER, ${signupUsername.toUpperCase()}!`);
    }, 2200);
  };

  const handleDiscord = () => {
    showToast('🔷 CONNECTING TO DISCORD PORTAL...');
    window.location.href = '/api/auth/signin/discord?callbackUrl=/dashboard';
  };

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
          --pixel-green: #00ff88;
        }

        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }

        html, body {
          height: 100%;
          background: var(--black);
          font-family: 'Press Start 2P', monospace;
          color: var(--pixel-white);
          overflow-x: hidden;
        }

        body::before {
          content: '';
          position: fixed; inset: 0;
          background: repeating-linear-gradient(
            0deg, transparent, transparent 2px,
            rgba(0,0,0,0.13) 2px, rgba(0,0,0,0.13) 4px
          );
          pointer-events: none;
          z-index: 9999;
        }

        body::after {
          content: '';
          position: fixed; inset: 0;
          background-image:
            linear-gradient(rgba(106,13,173,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(106,13,173,0.06) 1px, transparent 1px);
          background-size: 32px 32px;
          pointer-events: none;
          z-index: 0;
        }

        .particles { position: fixed; inset: 0; pointer-events: none; z-index: 1; overflow: hidden; }
        .particle { position: absolute; width: 4px; height: 4px; background: var(--violet-bright); animation: drift linear infinite; opacity: 0; }
        .particle:nth-child(odd) { background: var(--pixel-gold); }
        .particle:nth-child(3n) { background: var(--pixel-teal); width: 8px; height: 8px; }

        @keyframes drift {
          0%   { transform: translateY(100vh) translateX(0); opacity: 0; }
          10%  { opacity: 0.7; }
          90%  { opacity: 0.5; }
          100% { transform: translateY(-10vh) translateX(40px); opacity: 0; }
        }

        .auth-page { position: relative; z-index: 2; min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr; }

        @media (max-width: 860px) {
          .auth-page { grid-template-columns: 1fr; }
          .side-panel { display: none; }
        }

        .side-panel {
          background: radial-gradient(ellipse 80% 70% at 50% 40%, rgba(106,13,173,0.4) 0%, transparent 70%), var(--violet-darkest);
          border-right: 4px solid var(--violet-mid);
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 48px 40px; position: relative; overflow: hidden;
        }

        .side-panel::before, .side-panel::after {
          content: ''; position: absolute; width: 60px; height: 60px; border: 4px solid var(--violet-dark);
        }
        .side-panel::before { top: 16px; left: 16px; border-right: none; border-bottom: none; }
        .side-panel::after  { bottom: 16px; right: 16px; border-left: none; border-top: none; }

        .portal-art {
          width: 200px; height: 200px; margin-bottom: 40px;
          animation: float 3.5s ease-in-out infinite;
          filter: drop-shadow(0 0 24px var(--violet-bright)) drop-shadow(0 0 60px var(--violet));
        }

        @keyframes float {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50%      { transform: translateY(-14px) rotate(3deg); }
        }

        .panel-title { font-size: 13px; color: var(--pixel-white); text-align: center; line-height: 2; text-shadow: 2px 2px 0 var(--violet-dark), 0 0 20px var(--violet-bright); margin-bottom: 12px; }
        .panel-title span { color: var(--violet-glow); display: block; }
        .panel-sub { font-family: 'VT323', monospace; font-size: 20px; color: var(--violet-bright); text-align: center; line-height: 1.6; max-width: 320px; margin-bottom: 40px; }
        .panel-badges { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; }
        .badge { font-family: 'VT323', monospace; font-size: 16px; color: var(--pixel-gold); background: rgba(255,204,0,0.08); border: 2px solid rgba(255,204,0,0.3); padding: 6px 12px; letter-spacing: 1px; }

        .auth-panel {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 48px 32px;
          background: radial-gradient(ellipse 60% 50% at 50% 50%, rgba(45,0,96,0.25) 0%, transparent 70%), var(--black);
          position: relative;
        }

        .back-link { position: absolute; top: 20px; left: 20px; font-family: 'VT323', monospace; font-size: 18px; color: var(--violet-bright); text-decoration: none; letter-spacing: 1px; z-index: 10; }
        .back-link:hover { color: var(--pixel-gold); }

        .tab-switcher { display: flex; margin-bottom: 32px; border: 4px solid var(--violet-dark); background: var(--violet-darkest); }

        .tab-btn { font-family: 'Press Start 2P', monospace; font-size: 8px; background: transparent; color: var(--violet-mid); border: 0; padding: 12px 24px; cursor: pointer; letter-spacing: 1px; transition: background 0.15s, color 0.15s; position: relative; }
        .tab-btn.active { background: var(--violet-mid); color: #fff; }
        .tab-btn.active::after { content: ''; position: absolute; bottom: -8px; left: 50%; transform: translateX(-50%); border-left: 8px solid transparent; border-right: 8px solid transparent; border-top: 8px solid var(--violet-mid); }
        .tab-btn:not(.active):hover { background: rgba(139,43,226,0.2); color: var(--violet-bright); }

        .form-card {
          width: 100%; max-width: 420px;
          background: var(--violet-darkest);
          border: 4px solid var(--violet-mid);
          padding: 36px 32px;
          position: relative;
          box-shadow: 8px 8px 0 rgba(0,0,0,0.6), 0 0 40px rgba(106,13,173,0.2) inset;
          clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
          animation: fadeUp 0.5s ease both;
        }

        .form-card::after { content: ''; position: absolute; top: -4px; right: 40px; width: 60px; height: 4px; background: var(--violet-bright); }

        @keyframes fadeUp { from { opacity:0; transform: translateY(20px); } to { opacity:1; transform: translateY(0); } }

        .form-header { text-align: center; margin-bottom: 28px; }
        .form-icon { font-size: 36px; display: block; margin-bottom: 12px; filter: drop-shadow(0 0 10px var(--violet-bright)); }
        .form-title { font-size: 11px; color: var(--violet-glow); text-shadow: 2px 2px 0 var(--violet-dark); line-height: 1.8; }
        .form-desc { font-family: 'VT323', monospace; font-size: 17px; color: var(--violet-bright); margin-top: 8px; }

        .discord-btn {
          width: 100%; display: flex; align-items: center; justify-content: center; gap: 12px;
          background: #5865F2; color: #fff; border: 0; padding: 14px;
          font-family: 'Press Start 2P', monospace; font-size: 8px; cursor: pointer;
          clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
          box-shadow: 4px 4px 0 #3a45c0;
          transition: transform 0.1s, box-shadow 0.1s;
          margin-bottom: 20px; letter-spacing: 1px;
        }
        .discord-btn:hover { transform: translate(-2px,-2px); box-shadow: 6px 6px 0 #3a45c0; background: #6a74f5; }
        .discord-btn:active { transform: translate(2px,2px); box-shadow: 2px 2px 0 #3a45c0; }
        .discord-icon { width: 20px; height: 20px; flex-shrink: 0; }

        .or-divider { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; }
        .or-line { flex: 1; height: 2px; background: repeating-linear-gradient(90deg, var(--violet-dark) 0, var(--violet-dark) 4px, transparent 4px, transparent 8px); }
        .or-text { font-family: 'VT323', monospace; font-size: 16px; color: var(--violet-mid); letter-spacing: 2px; }

        .field { margin-bottom: 18px; }
        .field label { display: block; font-size: 7px; color: var(--violet-bright); letter-spacing: 1px; margin-bottom: 8px; }
        .field-wrap { position: relative; }
        .field-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); font-size: 14px; pointer-events: none; }

        .field input {
          width: 100%; background: var(--deep); border: 3px solid var(--violet-dark);
          color: var(--pixel-white); font-family: 'VT323', monospace; font-size: 20px;
          padding: 10px 12px 10px 36px; outline: none;
          transition: border-color 0.15s, box-shadow 0.15s; letter-spacing: 1px;
        }
        .field input::placeholder { color: rgba(180,78,255,0.4); }
        .field input:focus { border-color: var(--violet-bright); box-shadow: 0 0 0 2px rgba(180,78,255,0.2); }
        .field input.error { border-color: var(--pixel-red); }
        .field input.success { border-color: var(--pixel-green); }

        .field-hint { font-family: 'VT323', monospace; font-size: 15px; color: var(--pixel-red); margin-top: 5px; }

        .toggle-pw { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; font-size: 16px; color: var(--violet-mid); padding: 0; line-height: 1; }
        .toggle-pw:hover { color: var(--violet-bright); }

        .pw-strength { margin-top: 6px; display: flex; gap: 4px; }
        .pw-bar { flex: 1; height: 4px; background: var(--violet-darkest); border: 1px solid var(--violet-dark); transition: background 0.2s; }
        .pw-bar.weak   { background: var(--pixel-red); }
        .pw-bar.medium { background: var(--pixel-gold); }
        .pw-bar.strong { background: var(--pixel-green); }
        .pw-label { font-family: 'VT323', monospace; font-size: 14px; color: var(--violet-mid); margin-top: 4px; }

        .check-field { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 20px; }
        .check-field input[type="checkbox"] { appearance: none; width: 18px; height: 18px; min-width: 18px; border: 3px solid var(--violet-mid); background: var(--deep); cursor: pointer; position: relative; margin-top: 2px; }
        .check-field input[type="checkbox"]:checked { background: var(--violet-mid); }
        .check-field input[type="checkbox"]:checked::after { content: '✓'; position: absolute; top: -2px; left: 1px; font-size: 14px; color: #fff; font-family: 'VT323', monospace; }
        .check-label { font-family: 'VT323', monospace; font-size: 16px; color: #c8a8e8; line-height: 1.5; }
        .check-label a { color: var(--violet-bright); text-decoration: none; }
        .check-label a:hover { color: var(--pixel-gold); }

        .submit-btn {
          width: 100%; background: var(--violet-mid); color: #fff; border: 0; padding: 14px;
          font-family: 'Press Start 2P', monospace; font-size: 9px; cursor: pointer;
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
          box-shadow: 5px 5px 0 var(--violet-darkest);
          transition: transform 0.1s, box-shadow 0.1s, background 0.15s;
          letter-spacing: 2px; margin-bottom: 16px;
        }
        .submit-btn:hover { transform: translate(-2px,-2px); box-shadow: 7px 7px 0 var(--violet-darkest); background: var(--violet-bright); }
        .submit-btn:active { transform: translate(3px,3px); box-shadow: 2px 2px 0 var(--violet-darkest); }
        .submit-btn:disabled { background: var(--violet-dark); color: var(--violet-mid); cursor: not-allowed; transform: none; }

        .switch-link { font-family: 'VT323', monospace; font-size: 17px; color: var(--violet-mid); text-align: center; }
        .switch-link button { background: none; border: none; color: var(--violet-bright); cursor: pointer; font-family: 'VT323', monospace; font-size: 17px; padding: 0; }
        .switch-link button:hover { color: var(--pixel-gold); }

        .forgot-link { display: block; text-align: right; font-family: 'VT323', monospace; font-size: 15px; color: var(--violet-mid); text-decoration: none; margin-top: -10px; margin-bottom: 18px; }
        .forgot-link:hover { color: var(--violet-bright); }

        .toast {
          position: fixed; bottom: 24px; left: 50%;
          transform: translateX(-50%) translateY(80px);
          background: var(--violet-darkest); border: 4px solid var(--pixel-green);
          padding: 14px 24px; font-size: 8px; color: var(--pixel-green);
          box-shadow: 6px 6px 0 rgba(0,0,0,0.5);
          clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
          transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
          z-index: 1000; white-space: nowrap;
        }
        .toast.show { transform: translateX(-50%) translateY(0); }
      `}</style>

      {/* PARTICLES */}
      <div className="particles" ref={particlesRef}></div>

      {/* TOAST */}
      <div className={`toast ${toast.show ? 'show' : ''}`}>{toast.msg}</div>

      <div className="auth-page">

        {/* LEFT PANEL */}
        <div className="side-panel">
          <svg className="portal-art" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <rect x="80" y="0" width="40" height="10" fill="#8b2be2"/>
            <rect x="40" y="10" width="40" height="10" fill="#6a0dad"/>
            <rect x="120" y="10" width="40" height="10" fill="#6a0dad"/>
            <rect x="20" y="20" width="20" height="20" fill="#6a0dad"/>
            <rect x="160" y="20" width="20" height="20" fill="#6a0dad"/>
            <rect x="10" y="40" width="10" height="40" fill="#8b2be2"/>
            <rect x="180" y="40" width="10" height="40" fill="#8b2be2"/>
            <rect x="0" y="80" width="10" height="40" fill="#b44eff"/>
            <rect x="190" y="80" width="10" height="40" fill="#b44eff"/>
            <rect x="10" y="120" width="10" height="40" fill="#8b2be2"/>
            <rect x="180" y="120" width="10" height="40" fill="#8b2be2"/>
            <rect x="20" y="160" width="20" height="20" fill="#6a0dad"/>
            <rect x="160" y="160" width="20" height="20" fill="#6a0dad"/>
            <rect x="40" y="180" width="40" height="10" fill="#6a0dad"/>
            <rect x="120" y="180" width="40" height="10" fill="#6a0dad"/>
            <rect x="80" y="190" width="40" height="10" fill="#8b2be2"/>
            <rect x="50" y="30" width="100" height="10" fill="#b44eff"/>
            <rect x="30" y="50" width="10" height="100" fill="#b44eff"/>
            <rect x="160" y="50" width="10" height="100" fill="#b44eff"/>
            <rect x="50" y="160" width="100" height="10" fill="#b44eff"/>
            <rect x="40" y="40" width="120" height="120" fill="#1a0035"/>
            <rect x="60" y="60" width="80" height="10" fill="#d080ff" opacity="0.6"/>
            <rect x="60" y="130" width="80" height="10" fill="#d080ff" opacity="0.6"/>
            <rect x="60" y="60" width="10" height="80" fill="#d080ff" opacity="0.6"/>
            <rect x="130" y="60" width="10" height="80" fill="#d080ff" opacity="0.6"/>
            <rect x="80" y="70" width="40" height="10" fill="#b44eff" opacity="0.5"/>
            <rect x="70" y="80" width="10" height="40" fill="#b44eff" opacity="0.5"/>
            <rect x="120" y="80" width="10" height="40" fill="#b44eff" opacity="0.5"/>
            <rect x="80" y="120" width="40" height="10" fill="#b44eff" opacity="0.5"/>
            <rect x="90" y="90" width="20" height="20" fill="#b44eff" opacity="0.8"/>
            <rect x="95" y="95" width="10" height="10" fill="#ffffff"/>
            <rect x="30" y="70" width="6" height="6" fill="#ffcc00"/>
            <rect x="164" y="70" width="6" height="6" fill="#ffcc00"/>
            <rect x="30" y="124" width="6" height="6" fill="#00ffcc"/>
            <rect x="164" y="124" width="6" height="6" fill="#00ffcc"/>
          </svg>
          <h1 className="panel-title">THE ORDER OF<br/><span>PORTAL MAGES</span></h1>
          <p className="panel-sub">Authenticate your arcane identity to access the guild&apos;s inner sanctum.</p>
          <div className="panel-badges">
            <span className="badge">⚔ 1337+ MAGES</span>
            <span className="badge">🌀 24/7 ACTIVE</span>
            <span className="badge">🔮 FREE TO JOIN</span>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="auth-panel">
          <Link href="/" className="back-link">◀ BACK TO GUILD</Link>

          {/* TABS */}
          <div className="tab-switcher">
            <button className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`} onClick={() => setActiveTab('login')}>⚔ LOGIN</button>
            <button className={`tab-btn ${activeTab === 'signup' ? 'active' : ''}`} onClick={() => setActiveTab('signup')}>✦ SIGN UP</button>
          </div>

          {/* FORM CARD */}
          <div className="form-card">

            {/* ── LOGIN ── */}
            {activeTab === 'login' && (
              <div>
                <div className="form-header">
                  <span className="form-icon">🔮</span>
                  <h2 className="form-title">WELCOME BACK,<br/>PORTAL MAGE</h2>
                  <p className="form-desc">Speak the arcane words to enter.</p>
                </div>

                <button className="discord-btn" onClick={handleDiscord}>
                  <svg className="discord-icon" viewBox="0 0 24 24" fill="white"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.031.056a19.9 19.9 0 0 0 5.993 3.03.077.077 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
                  CONTINUE WITH DISCORD
                </button>

                <div className="or-divider"><div className="or-line"></div><span className="or-text">OR</span><div className="or-line"></div></div>

                <div className="field">
                  <label>✉ EMAIL ADDRESS</label>
                  <div className="field-wrap">
                    <span className="field-icon">✉</span>
                    <input type="email" placeholder="mage@portal.void" value={loginEmail}
                      className={loginEmailErr ? 'error' : loginEmail ? 'success' : ''}
                      onChange={e => { setLoginEmail(e.target.value); setLoginEmailErr(''); }}
                      autoComplete="email"/>
                  </div>
                  {loginEmailErr && <p className="field-hint">▶ {loginEmailErr}</p>}
                </div>

                <div className="field">
                  <label>🔑 PASSWORD</label>
                  <div className="field-wrap">
                    <span className="field-icon">🔑</span>
                    <input type={showLoginPw ? 'text' : 'password'} placeholder="••••••••" value={loginPw}
                      className={loginPwErr ? 'error' : loginPw ? 'success' : ''}
                      onChange={e => { setLoginPw(e.target.value); setLoginPwErr(''); }}
                      autoComplete="current-password"/>
                    <button type="button" className="toggle-pw" onClick={() => setShowLoginPw(!showLoginPw)}>{showLoginPw ? '🙈' : '👁'}</button>
                  </div>
                  {loginPwErr && <p className="field-hint">▶ {loginPwErr}</p>}
                </div>

                <a href="#" className="forgot-link">FORGOT PASSWORD? →</a>

                <button className="submit-btn" onClick={handleLogin} disabled={loginLoading}>
                  {loginLoading ? 'OPENING PORTAL...' : '⚔ ENTER THE PORTAL'}
                </button>

                <p className="switch-link">No account? <button onClick={() => setActiveTab('signup')}>ENLIST NOW →</button></p>
              </div>
            )}

            {/* ── SIGNUP ── */}
            {activeTab === 'signup' && (
              <div>
                <div className="form-header">
                  <span className="form-icon">🌀</span>
                  <h2 className="form-title">JOIN THE ORDER</h2>
                  <p className="form-desc">Create your mage identity.</p>
                </div>

                <button className="discord-btn" onClick={handleDiscord}>
                  <svg className="discord-icon" viewBox="0 0 24 24" fill="white"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.031.056a19.9 19.9 0 0 0 5.993 3.03.077.077 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
                  REGISTER WITH DISCORD
                </button>

                <div className="or-divider"><div className="or-line"></div><span className="or-text">OR</span><div className="or-line"></div></div>

                <div className="field">
                  <label>⚔ MAGE NAME</label>
                  <div className="field-wrap">
                    <span className="field-icon">⚔</span>
                    <input type="text" placeholder="PortalMage_XIII" value={signupUsername}
                      className={signupUsernameErr ? 'error' : signupUsername ? 'success' : ''}
                      onChange={e => { setSignupUsername(e.target.value); setSignupUsernameErr(''); }}
                      autoComplete="username"/>
                  </div>
                  {signupUsernameErr && <p className="field-hint">▶ {signupUsernameErr}</p>}
                </div>

                <div className="field">
                  <label>✉ EMAIL ADDRESS</label>
                  <div className="field-wrap">
                    <span className="field-icon">✉</span>
                    <input type="email" placeholder="mage@portal.void" value={signupEmail}
                      className={signupEmailErr ? 'error' : signupEmail ? 'success' : ''}
                      onChange={e => { setSignupEmail(e.target.value); setSignupEmailErr(''); }}
                      autoComplete="email"/>
                  </div>
                  {signupEmailErr && <p className="field-hint">▶ {signupEmailErr}</p>}
                </div>

                <div className="field">
                  <label>🔑 CONJURE A PASSWORD</label>
                  <div className="field-wrap">
                    <span className="field-icon">🔑</span>
                    <input type={showSignupPw ? 'text' : 'password'} placeholder="••••••••" value={signupPw}
                      className={signupPwErr ? 'error' : signupPw ? 'success' : ''}
                      onChange={e => { setSignupPw(e.target.value); setSignupPwErr(''); checkStrength(e.target.value); }}
                      autoComplete="new-password"/>
                    <button type="button" className="toggle-pw" onClick={() => setShowSignupPw(!showSignupPw)}>{showSignupPw ? '🙈' : '👁'}</button>
                  </div>
                  <div className="pw-strength">
                    {[0,1,2,3].map(i => <div key={i} className={`pw-bar ${i < pwStrength ? strengthClass : ''}`}></div>)}
                  </div>
                  <p className="pw-label">SPELL STRENGTH: {strengthLabel}</p>
                  {signupPwErr && <p className="field-hint">▶ {signupPwErr}</p>}
                </div>

                <div className="field">
                  <label>🔑 CONFIRM PASSWORD</label>
                  <div className="field-wrap">
                    <span className="field-icon">🔒</span>
                    <input type={showSignupConfirm ? 'text' : 'password'} placeholder="••••••••" value={signupConfirm}
                      className={signupConfirmErr ? 'error' : signupConfirm ? 'success' : ''}
                      onChange={e => { setSignupConfirm(e.target.value); setSignupConfirmErr(''); }}
                      autoComplete="new-password"/>
                    <button type="button" className="toggle-pw" onClick={() => setShowSignupConfirm(!showSignupConfirm)}>{showSignupConfirm ? '🙈' : '👁'}</button>
                  </div>
                  {signupConfirmErr && <p className="field-hint">▶ {signupConfirmErr}</p>}
                </div>

                <div className="check-field">
                  <input type="checkbox" id="terms" checked={terms} onChange={e => setTerms(e.target.checked)}/>
                  <label htmlFor="terms" className="check-label">
                    I accept the <a href="#">Guild Codex</a> and <a href="#">Portal Terms</a>. I vow to uphold the Order&apos;s laws.
                  </label>
                </div>

                <button className="submit-btn" onClick={handleSignup} disabled={signupLoading}>
                  {signupLoading ? 'FORGING PORTAL...' : '🌀 OPEN MY PORTAL'}
                </button>

                <p className="switch-link">Already a mage? <button onClick={() => setActiveTab('login')}>← LOGIN</button></p>
              </div>
            )}

          </div>{/* /form-card */}
        </div>{/* /auth-panel */}
      </div>{/* /auth-page */}
    </>
  );
}
