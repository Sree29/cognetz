css_path = r"c:\Users\LEKSHMI\Downloads\Animated Card Opening\Animated Card Opening\Animated Card Opening\style.css"

terminal_styles = """

/* ==========================================================================
   INTERACTIVE CYBER-CONSOLE & REPL TERMINAL STYLES (ANOTHER DESIGN)
   ========================================================================== */
.careers-cyber-console {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 50px;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  z-index: 5;
  position: relative;
  perspective: 1500px;
}

.console-panel {
  background: rgba(6, 11, 25, 0.45);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 2px solid rgba(37, 150, 190, 0.25);
  border-radius: 30px;
  padding: 45px;
  position: relative;
  overflow: hidden;
  box-shadow: 
    0 25px 50px rgba(0, 0, 0, 0.5), 
    inset 0 0 20px rgba(37, 150, 190, 0.05);
  transition: border-color 0.4s ease, box-shadow 0.4s ease, background-color 0.4s ease;
  transform-style: preserve-3d;
}

.console-panel:hover {
  border-color: rgba(127, 119, 221, 0.55);
  box-shadow: 
    0 30px 60px rgba(127, 119, 221, 0.12), 
    inset 0 0 20px rgba(127, 119, 221, 0.08);
}

.panel-border-decor {
  position: absolute;
  top: 0;
  left: 0;
  width: 120px;
  height: 4px;
  background: linear-gradient(90deg, #2596be, #7f77dd);
  border-radius: 0 0 4px 0;
}

.pulse-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #5dcaa5;
  margin-right: 8px;
  box-shadow: 0 0 10px #5dcaa5;
  animation: blinker 1.5s linear infinite;
}

/* Dynamic Circular HUD Gauges */
.hud-gauges-container {
  display: flex;
  gap: 20px;
  margin: 35px 0;
  width: 100%;
  justify-content: space-between;
}

.hud-gauge {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  padding: 12px 15px;
  border-radius: 18px;
  flex: 1;
  transition: border-color 0.3s ease, background-color 0.3s ease;
}

.hud-gauge:hover {
  border-color: rgba(93, 202, 165, 0.3);
  background-color: rgba(255, 255, 255, 0.04);
}

.gauge-svg {
  width: 44px;
  height: 44px;
  transform: rotate(-90deg);
  flex-shrink: 0;
}

.gauge-bg {
  fill: none;
  stroke: rgba(255, 255, 255, 0.05);
  stroke-width: 8;
}

.gauge-fill {
  fill: none;
  stroke-width: 8;
  stroke-linecap: round;
  stroke-dasharray: 251.2;
  stroke-dashoffset: 251.2;
  transition: stroke-dashoffset 2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.gf-1 { stroke: #2596be; }
.gf-2 { stroke: #7f77dd; }
.gf-3 { stroke: #5dcaa5; }

.gauge-info {
  display: flex;
  flex-direction: column;
}

.gauge-val {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  font-family: 'Oswald', sans-serif;
  line-height: 1.1;
}

.gauge-label {
  font-size: 9px;
  color: rgba(255, 255, 255, 0.4);
  text-transform: uppercase;
  font-weight: 600;
  letter-spacing: 0.05em;
  margin-top: 2px;
}

/* Linux Terminal Panel */
.right-terminal {
  background: rgba(4, 8, 16, 0.75) !important;
  border-color: rgba(37, 150, 190, 0.35);
  padding: 0 !important;
  border-radius: 26px;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6);
}

.terminal-header {
  background: rgba(8, 16, 28, 0.85);
  padding: 14px 25px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-dots {
  display: flex;
  gap: 8px;
}

.header-dots .dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.d-close { background: #fc5753; }
.d-min { background: #fdbc40; }
.d-max { background: #33c748; }

.terminal-title {
  font-family: monospace;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
  display: flex;
  align-items: center;
  gap: 6px;
}

.terminal-body {
  padding: 25px;
  font-family: monospace;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
  display: flex;
  flex-direction: column;
  gap: 15px;
  text-align: left;
}

.term-line {
  line-height: 1.6;
}

.output-static {
  color: rgba(255, 255, 255, 0.45);
}

.user-input {
  color: #5dcaa5;
  font-weight: 700;
}

.highlight-cyan {
  color: #2596be;
  font-weight: 700;
}

.text-stream {
  color: rgba(255, 255, 255, 0.65);
}

.term-actions {
  display: flex;
  gap: 10px;
  margin: 5px 0;
  flex-wrap: wrap;
}

.term-btn {
  background: rgba(37, 150, 190, 0.06);
  border: 1px solid rgba(37, 150, 190, 0.2);
  padding: 7px 14px;
  border-radius: 6px;
  color: rgba(255, 255, 255, 0.55);
  font-family: monospace;
  font-size: 11px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.term-btn:hover, .term-btn.active {
  background: rgba(37, 150, 190, 0.18);
  border-color: #2596be;
  color: #fff;
  box-shadow: 0 0 10px rgba(37, 150, 190, 0.15);
}

/* Terminal output display area */
.terminal-screen-output {
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 14px;
  padding: 20px;
  min-height: 165px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.screen-item {
  animation: termFade 0.4s ease;
}

.output-header {
  font-weight: 700;
  color: #7f77dd;
  display: block;
  margin-bottom: 12px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.output-grid-roles {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 10px;
}

.role-chip {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  padding: 10px 14px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chip-title {
  font-weight: 700;
  color: #fff;
  font-size: 12px;
}

.chip-meta {
  color: #5dcaa5;
  font-size: 10px;
}

.click-hint {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.35);
  margin-top: 5px;
}

.click-hint i {
  color: #2596be;
}

.manifesto-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.manifesto-list li {
  font-size: 11px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.7);
}

.bullet-tag {
  color: #2596be;
  font-weight: 700;
  margin-right: 6px;
}

.console-mail-box {
  background: rgba(93, 202, 165, 0.06);
  border: 1px dashed rgba(93, 202, 165, 0.25);
  padding: 12px;
  border-radius: 8px;
  text-align: center;
  margin: 10px 0;
}

.console-mail-link {
  font-size: 16px;
  font-weight: 700;
  color: #5dcaa5;
  text-decoration: none;
  transition: color 0.3s ease;
}

.console-mail-link:hover {
  color: #2596be;
}

.subject-tag {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.35);
}

.terminal-prompt {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 5px;
}

.prompt-user {
  color: #7f77dd;
  font-weight: 700;
}

.cursor-blink {
  animation: blinker 1s step-start infinite;
}

@keyframes termFade {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ==========================================================================
   CYBER CONSOLE RESPONSIVENESS
   ========================================================================== */
@media (max-width: 1024px) {
  .careers-cyber-console {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

@media (max-width: 580px) {
  .hud-gauges-container {
    flex-direction: column;
    gap: 15px;
  }
  .hud-gauge {
    width: 100%;
  }
  .console-panel {
    padding: 30px;
  }
  .terminal-body {
    padding: 20px;
  }
}
"""

with open(css_path, "a") as f:
    f.write(terminal_styles)

print("SUCCESSFULLY APPENDED DYNAMIC CYBER CONSOLE STYLES!")
