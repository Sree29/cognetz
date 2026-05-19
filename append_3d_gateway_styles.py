css_path = r"c:\Users\LEKSHMI\Downloads\Animated Card Opening\Animated Card Opening\Animated Card Opening\style.css"

gateway_styles = """

/* ==========================================================================
   3D INTERACTIVE CARD DECK GATEWAY HERO STYLES (PREMIUM ALTERNATIVE DESIGN)
   ========================================================================== */
.hero-gateway-container {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 65px;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  z-index: 5;
  position: relative;
}

.gateway-pitch-column {
  text-align: left;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.gradient-text-neon {
  background: linear-gradient(135deg, #2596be 0%, #7f77dd 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 35px rgba(37, 150, 190, 0.25);
  font-weight: 800;
}

/* Glass Pill Matrix */
.glass-pills-matrix {
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 100%;
  margin: 30px 0;
}

.glass-pill-item {
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid rgba(255, 255, 255, 0.05);
  padding: 15px 25px;
  border-radius: 20px;
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  display: flex;
  align-items: center;
  gap: 22px;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  position: relative;
  overflow: hidden;
}

.glass-pill-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: transparent;
  transition: background-color 0.3s ease;
}

.glass-pill-item.item-cyan::before { background: #2596be; opacity: 0; }
.glass-pill-item.item-purple::before { background: #7f77dd; opacity: 0; }
.glass-pill-item.item-green::before { background: #5dcaa5; opacity: 0; }

.glass-pill-item:hover {
  background: rgba(255, 255, 255, 0.045);
  transform: translateX(10px);
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.glass-pill-item:hover::before {
  opacity: 1;
}

.glass-pill-item .pill-num {
  font-family: 'Oswald', sans-serif;
  font-size: 26px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.2);
  transition: color 0.3s ease, transform 0.3s ease;
  line-height: 1;
  min-width: 30px;
}

.glass-pill-item:hover .pill-num {
  transform: scale(1.1);
}

.glass-pill-item.item-cyan:hover .pill-num { color: #2596be; }
.glass-pill-item.item-purple:hover .pill-num { color: #7f77dd; }
.glass-pill-item.item-green:hover .pill-num { color: #5dcaa5; }

.glass-pill-item .pill-details h4 {
  font-size: 15px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 2px;
  letter-spacing: 0.02em;
}

.glass-pill-item .pill-details p {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.45);
}

/* 3D Overlapping Card Deck */
.gateway-visual-column {
  display: flex;
  justify-content: center;
  align-items: center;
  perspective: 2000px;
  position: relative;
  height: 480px;
}

.deck-3d-wrapper {
  position: relative;
  width: 100%;
  max-width: 420px;
  height: 400px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transform-style: preserve-3d;
  transition: transform 0.3s ease;
}

.deck-glow-ambiance {
  position: absolute;
  width: 320px;
  height: 320px;
  background: radial-gradient(circle, rgba(127, 119, 221, 0.15) 0%, transparent 70%);
  filter: blur(40px);
  pointer-events: none;
  z-index: 1;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.cyber-deck-stack {
  position: relative;
  width: 320px;
  height: 200px;
  transform-style: preserve-3d;
  transform: rotateX(15deg) rotateY(-10deg) rotateZ(-5deg);
  transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
  z-index: 5;
}

.deck-card {
  position: absolute;
  inset: 0;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  transform-style: preserve-3d;
  transition: all 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.5);
}

.card-noise-overlay {
  position: absolute;
  inset: 0;
  background: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
  opacity: 0.02;
  pointer-events: none;
}

.card-chip-glow {
  position: absolute;
  top: -40px;
  right: -40px;
  width: 120px;
  height: 120px;
  background: radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 60%);
  filter: blur(10px);
  pointer-events: none;
}

/* Staggered Deck Formations */
.card-purple {
  background: linear-gradient(135deg, rgba(127, 119, 221, 0.2) 0%, rgba(5, 10, 24, 0.85) 100%);
  border-color: rgba(127, 119, 221, 0.35);
  transform: translate3d(0, 0, 0);
  z-index: 3;
}

.card-cyan {
  background: linear-gradient(135deg, rgba(37, 150, 190, 0.16) 0%, rgba(4, 8, 20, 0.9) 100%);
  border-color: rgba(37, 150, 190, 0.28);
  transform: translate3d(-18px, -18px, -45px);
  z-index: 2;
}

.card-green {
  background: linear-gradient(135deg, rgba(93, 202, 165, 0.12) 0%, rgba(3, 6, 16, 0.95) 100%);
  border-color: rgba(93, 202, 165, 0.22);
  transform: translate3d(-36px, -36px, -90px);
  z-index: 1;
}

/* Scatter expansion state on wrapper hover */
.deck-3d-wrapper:hover .cyber-deck-stack {
  transform: rotateX(8deg) rotateY(12deg) rotateZ(3deg);
}

.deck-3d-wrapper:hover .card-purple {
  transform: translate3d(45px, -45px, 70px);
  border-color: rgba(127, 119, 221, 0.7);
  box-shadow: 0 35px 70px rgba(127, 119, 221, 0.3), 0 15px 30px rgba(0, 0, 0, 0.5);
}

.deck-3d-wrapper:hover .card-cyan {
  transform: translate3d(-15px, 5px, 10px);
  border-color: rgba(37, 150, 190, 0.6);
  box-shadow: 0 28px 55px rgba(37, 150, 190, 0.2), 0 15px 30px rgba(0, 0, 0, 0.5);
}

.deck-3d-wrapper:hover .card-green {
  transform: translate3d(-75px, 55px, -50px);
  border-color: rgba(93, 202, 165, 0.48);
  box-shadow: 0 22px 45px rgba(93, 202, 165, 0.16), 0 15px 30px rgba(0, 0, 0, 0.5);
}

/* Card typography & paths */
.deck-card .card-category {
  font-family: monospace;
  font-size: 10px;
  font-weight: 700;
  color: #5dcaa5;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.deck-card h3 {
  font-size: 24px;
  font-weight: 800;
  color: #fff;
  margin-top: 12px;
  line-height: 1.3;
}

.card-circuit-paths {
  margin: 15px 0;
  display: flex;
  gap: 8px;
  height: 2px;
  width: 100%;
}

.card-circuit-paths span {
  height: 100%;
  background: rgba(255,255,255,0.06);
  border-radius: 2px;
  flex: 1;
}

.card-circuit-paths span:first-child {
  background: linear-gradient(90deg, #2596be, transparent);
}

.card-footer-stats {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  padding-top: 15px;
}

.footer-lbl {
  font-size: 9px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.35);
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.footer-val {
  font-size: 11px;
  font-weight: 700;
  color: #2596be;
  letter-spacing: 0.02em;
}

.val-green { color: #5dcaa5; }
.val-purple { color: #7f77dd; }

/* Floating stereoscopic tags */
.deck-floating-tag {
  position: absolute;
  background: rgba(8, 16, 32, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  padding: 8px 18px;
  border-radius: 50px;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  z-index: 10;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
  transition: all 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
  pointer-events: none;
}

.ft-1 {
  top: 8%;
  left: 2%;
  border-color: rgba(93, 202, 165, 0.35);
}

.ft-2 {
  bottom: 12%;
  right: 5%;
  border-color: rgba(127, 119, 221, 0.35);
}

.ft-3 {
  top: 48%;
  right: -5%;
  border-color: rgba(37, 150, 190, 0.35);
}

/* Responsive configurations */
@media (max-width: 1024px) {
  .hero-gateway-container {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .gateway-visual-column {
    height: 420px;
  }
  .deck-3d-wrapper {
    max-width: 380px;
    height: 360px;
  }
}

@media (max-width: 580px) {
  .gateway-visual-column {
    height: 360px;
  }
  .cyber-deck-stack {
    width: 280px;
    height: 180px;
  }
  .deck-card h3 {
    font-size: 20px;
  }
  .deck-floating-tag {
    font-size: 10px;
    padding: 6px 12px;
  }
}
"""

with open(css_path, "a") as f:
    f.write(gateway_styles)

print("SUCCESSFULLY APPENDED DYNAMIC 3D GATEWAY STYLES!")
