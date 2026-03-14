import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Users, Star, Gift, Menu, X, Play } from 'lucide-react';
import './index.css';

// Components
const BingoBall = ({ number, color, delay = 0 }: { number: number, color: string, delay?: number }) => (
  <motion.div
    initial={{ y: 0 }}
    animate={{ 
      y: [-20, 0, -20],
      rotate: [0, 5, -5, 0]
    }}
    transition={{ 
      duration: 3 + Math.random() * 2, 
      repeat: Infinity, 
      ease: "easeInOut",
      delay 
    }}
    className="ball-outer"
    style={{ backgroundColor: color }}
  >
    <div className="ball-inner">
      <span>{number}</span>
    </div>
  </motion.div>
);

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [luckyNumber, setLuckyNumber] = useState<number | null>(null);
  const [isRolling, setIsRolling] = useState(false);

  const rollLuckyNumber = () => {
    setIsRolling(true);
    setLuckyNumber(null);
    setTimeout(() => {
      setLuckyNumber(Math.floor(Math.random() * 99) + 1);
      setIsRolling(false);
    }, 1500);
  };

  return (
    <div className="app-container">
      {/* Dynamic Background */}
      <div className="sunburst-container" />

      {/* Navigation */}
      <nav className="nav">
        <div className="nav-content">
          <div className="logo-group">
            <span className="logo-e">e</span>
            <span className="logo-text">zeee bingo</span>
          </div>
          
          <div className="desktop-links">
            <a href="#hero">Home</a>
            <a href="#rooms">Rooms</a>
            <a href="#lucky">Lucky Roll</a>
            <a href="#perks">Perks</a>
            <button className="join-btn-small" onClick={() => window.location.href = '#join'}>JOIN NOW</button>
          </div>

          <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mobile-menu"
          >
            <a href="#hero" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#rooms" onClick={() => setIsMenuOpen(false)}>Rooms</a>
            <a href="#lucky" onClick={() => setIsMenuOpen(false)}>Lucky Roll</a>
            <a href="#perks" onClick={() => setIsMenuOpen(false)}>Perks</a>
            <button className="join-btn-large" onClick={() => { setIsMenuOpen(false); window.location.href = '#join'; }}>JOIN NOW</button>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section id="hero" className="hero">
          <div className="hero-balls">
            <BingoBall number={10} color="var(--brand-orange)" delay={0.2} />
            <BingoBall number={3} color="var(--brand-teal)" delay={0.5} />
            <BingoBall number={7} color="var(--brand-green)" delay={0.8} />
          </div>

          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="hero-content"
          >
            <h1 className="main-title">
              <span className="title-top">MEMBERSHIP</span>
              <span className="title-bottom">NOW OPEN</span>
            </h1>
            <p className="hero-tagline">Experience the world's most energetic bingo community. Exclusive jackpots, daily freebies, and 24/7 fun!</p>
            <div className="hero-actions">
              <button className="cta-primary" onClick={() => window.location.href = '#join'}>GET MY FREE CARD <Play size={20} fill="currentColor" /></button>
              <button className="cta-secondary" onClick={() => window.location.href = '#rooms'}>VIEW LOBBY</button>
            </div>
          </motion.div>
        </section>

        {/* Live Winners Ticker */}
        <div className="winners-ticker">
          <div className="ticker-track">
            {[1,2,3,4,5,6].map(i => (
              <span key={i} className="winner-item">
                <Trophy size={16} /> User_{i}82 won $250.00 in <strong>Speed 90</strong>!
              </span>
            ))}
          </div>
        </div>

        {/* Rooms Section */}
        <section id="rooms" className="rooms-section">
          <h2 className="section-title">ACTIVE ROOMS</h2>
          <div className="rooms-grid">
            <div className="room-card glass-panel">
              <div className="room-badge">SPEED</div>
              <h3>NEON 90</h3>
              <div className="room-info">
                <span><Users size={16} /> 1,240 Players</span>
                <span><Star size={16} /> $5,000 Jackpot</span>
              </div>
              <button className="play-btn" onClick={() => alert('Launching NEON 90...')}>PLAY FOR $0.10</button>
            </div>
            <div className="room-card glass-panel featured">
              <div className="room-badge-gold">MEGA</div>
              <h3>GOLDEN GALA</h3>
              <div className="room-info">
                <span><Users size={16} /> 5,820 Players</span>
                <span><Star size={16} /> $50,000 Jackpot</span>
              </div>
              <button className="play-btn-gold" onClick={() => alert('Launching GOLDEN GALA...')}>PLAY FOR $1.00</button>
            </div>
            <div className="room-card glass-panel">
              <div className="room-badge">SOCIAL</div>
              <h3>CHIT-CHAT 75</h3>
              <div className="room-info">
                <span><Users size={16} /> 840 Players</span>
                <span><Star size={16} /> $1,500 Jackpot</span>
              </div>
              <button className="play-btn" onClick={() => alert('Launching CHIT-CHAT 75...')}>PLAY FOR FREE</button>
            </div>
          </div>
        </section>

        {/* Lucky Widget */}
        <section id="lucky" className="lucky-section glass-panel">
          <div className="lucky-content">
            <h2 className="lucky-title">LUCKY NUMBER ROLL</h2>
            <p>Roll your daily lucky number for a chance to win exclusive free tickets!</p>
            
            <div className="roller-container">
              {isRolling ? (
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
                  className="rolling-ball"
                />
              ) : luckyNumber ? (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="lucky-result"
                >
                  {luckyNumber}
                </motion.div>
              ) : (
                <div className="roller-placeholder">?</div>
              )}
            </div>

            <button 
              className="roll-btn" 
              onClick={rollLuckyNumber}
              disabled={isRolling}
            >
              {isRolling ? "ROLLING..." : "ROLL NOW"}
            </button>
          </div>
        </section>

        {/* Perks Section */}
        <section id="perks" className="perks-section">
          <h2 className="section-title">MEMBERSHIP PERKS</h2>
          <div className="perks-grid">
            <div className="perk-item">
              <div className="perk-icon"><Gift size={32} /></div>
              <h4>DAILY FREEBIES</h4>
              <p>Log in every day for free tickets and power-ups.</p>
            </div>
            <div className="perk-item">
              <div className="perk-icon"><Trophy size={32} /></div>
              <h4>VIP JACKPOTS</h4>
              <p>Access to high-stakes rooms only for members.</p>
            </div>
            <div className="perk-item">
              <div className="perk-icon"><Users size={32} /></div>
              <h4>CLUB EVENTS</h4>
              <p>Join private tournaments and live community calls.</p>
            </div>
          </div>
        </section>

        {/* CTA Section / Join */}
        <section id="join" className="join-cta-section glass-panel" style={{ margin: '0 2rem 6rem', padding: '4rem 2rem', textAlign: 'center' }}>
          <h2 className="section-title">READY TO PLAY?</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>Join thousands of winners and claim your welcome bonus today!</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <input type="email" placeholder="Enter your email" style={{ padding: '1rem', borderRadius: '50px', border: 'none', width: '300px', fontSize: '1.1rem' }} />
            <button className="cta-primary" onClick={() => alert('Welcome to the Club!')}>CLAIM BONUS</button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">ezeee bingo</div>
          <div className="footer-links">
            <a href="#">Responsible Gaming</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
          <p className="copyright">&copy; 2026 EZEEE BINGO ENTERTAINMENT. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>

      <style>{`
        .app-container {
          min-height: 100vh;
          position: relative;
        }

        .nav {
          padding: 1.5rem 2rem;
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(179, 27, 27, 0.8);
          backdrop-filter: blur(10px);
        }

        .nav-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .logo-e {
          background: white;
          color: var(--brand-red);
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          font-weight: 800;
          border-radius: 12px;
          transform: rotate(-10deg);
          box-shadow: 0 4px 0 rgba(0,0,0,0.2);
        }

        .logo-text {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: -1px;
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }

        .desktop-links {
          display: none;
          gap: 2rem;
          align-items: center;
        }

        .desktop-links a {
          text-decoration: none;
          color: white;
          font-weight: 600;
          font-size: 1.1rem;
          transition: opacity 0.2s;
        }

        .desktop-links a:hover { opacity: 0.8; }

        .join-btn-small {
          background: var(--brand-yellow);
          color: #333;
          padding: 0.8rem 1.5rem;
          font-size: 1rem;
          box-shadow: 0 4px 0 #C4A600;
        }

        .mobile-menu-btn {
          display: block;
          color: white;
        }

        .mobile-menu {
          background: var(--brand-red-dark);
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          text-align: center;
        }

        .hero {
          padding: 4rem 2rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3rem;
        }

        .hero-balls {
          display: flex;
          gap: 2rem;
        }

        .ball-outer {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          padding: 12px;
          box-shadow: inset -5px -5px 15px rgba(0,0,0,0.3), 0 10px 20px rgba(0,0,0,0.3);
        }

        .ball-inner {
          background: white;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #333;
          font-weight: 800;
          font-size: 1.5rem;
          box-shadow: inset 2px 2px 5px rgba(0,0,0,0.2);
        }

        .main-title {
          line-height: 0.85;
          margin-bottom: 1.5rem;
        }

        .title-top {
          display: block;
          font-size: clamp(3rem, 8vw, 6rem);
          color: var(--brand-yellow);
          text-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }

        .title-bottom {
          display: block;
          font-size: clamp(4rem, 12vw, 9rem);
          text-shadow: 0 6px 15px rgba(0,0,0,0.4);
        }

        .hero-tagline {
          font-size: 1.25rem;
          max-width: 600px;
          margin-bottom: 2.5rem;
          opacity: 0.95;
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .cta-primary {
          background: var(--brand-yellow);
          color: #333;
          padding: 1.2rem 2.5rem;
          font-size: 1.4rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: 0 6px 0 #C4A600;
        }

        .cta-secondary {
          background: rgba(0,0,0,0.2);
          border: 2px solid white;
          color: white;
          padding: 1.2rem 2.5rem;
          font-size: 1.4rem;
        }

        .winners-ticker {
          background: rgba(0,0,0,0.3);
          padding: 1rem 0;
          overflow: hidden;
          margin-bottom: 4rem;
        }

        .ticker-track {
          display: flex;
          gap: 4rem;
          white-space: nowrap;
          animation: scroll-ticker 30s linear infinite;
        }

        @keyframes scroll-ticker {
          from { transform: translateX(100%); }
          to { transform: translateX(-100%); }
        }

        .winner-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.1rem;
        }

        .section-title {
          text-align: center;
          font-size: 3rem;
          margin-bottom: 3rem;
          color: var(--brand-yellow);
          text-shadow: 0 2px 10px rgba(0,0,0,0.2);
        }

        .rooms-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          padding: 0 2rem;
          max-width: 1200px;
          margin: 0 auto 6rem;
        }

        .room-card {
          padding: 2.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          position: relative;
          overflow: hidden;
        }

        .room-card.featured {
          border: 2px solid var(--brand-yellow);
          transform: scale(1.05);
          z-index: 2;
        }

        .room-badge {
          background: var(--brand-teal);
          padding: 0.4rem 1rem;
          border-radius: 50px;
          font-size: 0.8rem;
          font-weight: 700;
          align-self: center;
        }

        .room-badge-gold {
          background: linear-gradient(45deg, #FFD700, #FFA500);
          color: #333;
          padding: 0.4rem 1rem;
          border-radius: 50px;
          font-size: 0.8rem;
          font-weight: 700;
          align-self: center;
        }

        .room-info {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          font-size: 0.9rem;
          opacity: 0.8;
        }

        .room-info span {
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .play-btn {
          background: white;
          color: var(--brand-red);
          padding: 1rem;
          font-size: 1.2rem;
          box-shadow: 0 4px 0 #DDD;
        }

        .play-btn-gold {
          background: var(--brand-yellow);
          color: #333;
          padding: 1rem;
          font-size: 1.2rem;
          box-shadow: 0 4px 0 #C4A600;
        }

        .lucky-section {
          max-width: 800px;
          margin: 0 auto 6rem;
          padding: 4rem 2rem;
          text-align: center;
        }

        .roller-container {
          width: 150px;
          height: 150px;
          margin: 3rem auto;
          background: rgba(0,0,0,0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 8px solid var(--brand-yellow);
          box-shadow: 0 0 30px rgba(254, 216, 1, 0.3);
        }

        .roller-placeholder {
          font-size: 5rem;
          opacity: 0.3;
          font-weight: 800;
        }

        .rolling-ball {
          width: 80px;
          height: 80px;
          background: white;
          border-radius: 50%;
          border: 10px dashed var(--brand-red);
        }

        .lucky-result {
          font-size: 6rem;
          font-weight: 800;
          color: var(--brand-yellow);
          text-shadow: 0 0 20px rgba(254, 216, 1, 0.5);
        }

        .roll-btn {
          background: var(--brand-teal);
          color: white;
          padding: 1rem 3rem;
          font-size: 1.5rem;
          box-shadow: 0 6px 0 #008888;
        }

        .perks-section {
          padding: 0 2rem 8rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .perks-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 4rem;
        }

        .perk-item {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .perk-icon {
          background: var(--brand-orange);
          width: 80px;
          height: 80px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: rotate(5deg);
          box-shadow: 0 8px 15px rgba(0,0,0,0.2);
        }

        .perk-item h4 {
          font-size: 1.5rem;
          color: var(--brand-yellow);
        }

        .perk-item p {
          opacity: 0.9;
          font-size: 1.1rem;
        }

        .footer {
          background: var(--brand-red-dark);
          padding: 4rem 2rem;
          text-align: center;
          border-top: 1px solid rgba(255,255,255,0.1);
        }

        .footer-logo {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 2rem;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          gap: 2rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .footer-links a {
          color: white;
          text-decoration: none;
          opacity: 0.7;
          font-size: 0.9rem;
        }

        .copyright {
          opacity: 0.5;
          font-size: 0.8rem;
        }

        @media (min-width: 1024px) {
          .desktop-links { display: flex; }
          .mobile-menu-btn { display: none; }
          .nav { padding: 1.5rem 4rem; }
          .hero { padding: 8rem 4rem; flex-direction: row; justify-content: center; text-align: left; gap: 6rem; }
          .hero-actions { justify-content: flex-start; }
          .hero-balls { flex-direction: column; gap: 3rem; }
          .ball-outer { width: 100px; height: 100px; }
          .ball-inner { font-size: 2rem; }
          .title-bottom { font-size: 10rem; }
        }
      `}</style>
    </div>
  );
};

export default App;
