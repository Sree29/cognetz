// Robust loading mechanism
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCareersPage);
} else {
  initCareersPage();
}

function initCareersPage() {
  // Register GSAP ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // --- 1. Custom High-End Magnetic Cursor ---
  initCustomCursor();

  // --- 2. Dual-Layer Canvas (3D Particle Sphere + Weaving Cyber Auroras) ---
  initDynamicCanvas();

  // --- 3. Split-Text Character Reveals ---
  initTextSplits();

  // --- 4. Continuous Swaying Floats ---
  initSwayingFloats();

  // --- 5. Horizontal Scroll-Pinning Opening Pipeline ---
  initHorizontalScrollPipeline();

  // --- 6. 3D Hover Tilt & Real-Time Card Shine Reflections ---
  init3DHoversAndShine();

  // --- 7. Holographic Detail Overlay Modals ---
  initHolographicModals();

  // --- 8. Live Network Graph Canvas ---
  initNetworkGraph();
}

/**
 * 1. High-End Custom Magnetic Cursor
 */
function initCustomCursor() {
  let cursorGlow = document.getElementById("custom-cursor-glow");
  let cursorDot = document.getElementById("custom-cursor-dot");

  if (!cursorGlow) {
    cursorGlow = document.createElement("div");
    cursorGlow.id = "custom-cursor-glow";
    document.body.appendChild(cursorGlow);
  }
  if (!cursorDot) {
    cursorDot = document.createElement("div");
    cursorDot.id = "custom-cursor-dot";
    document.body.appendChild(cursorDot);
  }

  gsap.set([cursorGlow, cursorDot], { xPercent: -50, yPercent: -50 });

  const xGlow = gsap.quickTo(cursorGlow, "x", { duration: 0.35, ease: "power3.out" });
  const yGlow = gsap.quickTo(cursorGlow, "y", { duration: 0.35, ease: "power3.out" });

  const xDot = gsap.quickTo(cursorDot, "x", { duration: 0.08, ease: "power2.out" });
  const yDot = gsap.quickTo(cursorDot, "y", { duration: 0.08, ease: "power2.out" });

  window.addEventListener("mousemove", (e) => {
    xGlow(e.clientX);
    yGlow(e.clientY);
    xDot(e.clientX);
    yDot(e.clientY);
  });

  // Scale up and shift color on hovers
  const hoverables = document.querySelectorAll("a, button, .benefit-card, .card-slide, .culture-img-frame");
  hoverables.forEach(el => {
    el.addEventListener("mouseenter", () => {
      gsap.to(cursorGlow, {
        scale: 1.8,
        background: "radial-gradient(circle, rgba(127, 119, 221, 0.45) 0%, transparent 70%)", // Purple glow
        duration: 0.3
      });
      gsap.to(cursorDot, {
        scale: 2.2,
        backgroundColor: "#7f77dd",
        duration: 0.3
      });
    });

    el.addEventListener("mouseleave", () => {
      gsap.to(cursorGlow, {
        scale: 1,
        background: "radial-gradient(circle, rgba(37, 150, 190, 0.3) 0%, transparent 70%)", // Blue default
        duration: 0.3
      });
      gsap.to(cursorDot, {
        scale: 1,
        backgroundColor: "#2596be",
        duration: 0.3
      });
    });
  });
}

/**
 * 2. Dual-Layer Canvas: 3D Spherical Node Core + twisting cyber-aurora ribbons
 */
function initDynamicCanvas() {
  const canvas = document.getElementById("careers-bg-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width, height;
  let sphereParticles = [];
  let auroraWaves = [];
  let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

  function resize() {
    const parent = canvas.parentElement;
    width = canvas.width = parent.offsetWidth || window.innerWidth;
    height = canvas.height = parent.offsetHeight || window.innerHeight;

    // Create 3D spherical core particles
    sphereParticles = [];
    const pCount = 180;
    for (let i = 0; i < pCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 240 + Math.random() * 20; // Sphere radius

      sphereParticles.push({
        x3d: r * Math.sin(phi) * Math.cos(theta),
        y3d: r * Math.sin(phi) * Math.sin(theta),
        z3d: r * Math.cos(phi),
        color: i % 2 === 0 ? "rgba(37, 150, 190, 0.5)" : "rgba(127, 119, 221, 0.5)",
        radius: Math.random() * 2 + 1
      });
    }

    // Create aurora cyber waves
    auroraWaves = [
      { yOffset: 0.3, freq: 0.002, amp: 50, speed: 0.005, color: "rgba(37, 150, 190, 0.08)" },
      { yOffset: 0.5, freq: 0.0015, amp: 70, speed: -0.004, color: "rgba(127, 119, 221, 0.06)" },
      { yOffset: 0.7, freq: 0.0025, amp: 40, speed: 0.006, color: "rgba(93, 202, 165, 0.05)" }
    ];
  }

  resize();
  window.addEventListener("resize", resize);

  window.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.targetX = (e.clientX - rect.left - width / 2) * 0.15;
    mouse.targetY = (e.clientY - rect.top - height / 2) * 0.15;
  });

  let angleY = 0.003;
  let angleX = 0.002;
  let waveTime = 0;

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Smooth mouse coordinates interpolation
    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;

    // A. Draw Aurora Ribbons
    waveTime += 1;
    auroraWaves.forEach(w => {
      ctx.beginPath();
      ctx.strokeStyle = w.color;
      ctx.lineWidth = 4;
      ctx.shadowColor = w.color;
      ctx.shadowBlur = 10;
      
      const centerY = height * w.yOffset;
      for (let x = 0; x < width; x += 10) {
        const y = centerY + Math.sin(x * w.freq + waveTime * w.speed) * w.amp + Math.cos(x * 0.0005 + waveTime * 0.002) * 20;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
      ctx.shadowBlur = 0; // reset
    });

    // B. Draw Rotating 3D Particle Sphere (Hero section focused)
    const centerX = width / 2;
    const centerY = height * 0.35; // centered in hero section

    // 3D rotation coordinates
    const cosY = Math.cos(angleY + mouse.x * 0.0005);
    const sinY = Math.sin(angleY + mouse.x * 0.0005);
    const cosX = Math.cos(angleX + mouse.y * 0.0005);
    const sinX = Math.sin(angleX + mouse.y * 0.0005);

    sphereParticles.forEach(p => {
      // Y-axis rotation
      let x1 = p.x3d * cosY - p.z3d * sinY;
      let z1 = p.z3d * cosY + p.x3d * sinY;

      // X-axis rotation
      let y2 = p.y3d * cosX - z1 * sinX;
      let z2 = z1 * cosX + p.y3d * sinX;

      // Update 3D position
      p.x3d = x1;
      p.y3d = y2;
      p.z3d = z2;

      // Perspective Projection
      const fov = 400;
      const scale = fov / (fov + z2);
      const projX = x1 * scale + centerX;
      const projY = y2 * scale + centerY;

      if (projX >= 0 && projX <= width && projY >= 0 && projY <= height) {
        // Transparency matches Z distance
        const alpha = Math.max(0.15, (fov - z2) / (fov * 1.5));
        
        ctx.beginPath();
        ctx.arc(projX, projY, Math.max(0.5, p.radius * scale), 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace("0.5", alpha.toFixed(2));
        ctx.fill();

        // Staggered node linkages within local cluster threshold
        sphereParticles.forEach(p2 => {
          const dx = p.x3d - p2.x3d;
          const dy = p.y3d - p2.y3d;
          const dz = p.z3d - p2.z3d;
          const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);

          if (dist > 0 && dist < 45) {
            const projX2 = p2.x3d * (fov / (fov + p2.z3d)) + centerX;
            const projY2 = p2.y3d * (fov / (fov + p2.z3d)) + centerY;

            ctx.beginPath();
            ctx.lineWidth = 0.4 * scale;
            ctx.strokeStyle = `rgba(37, 150, 190, ${(alpha * 0.1).toFixed(3)})`;
            ctx.moveTo(projX, projY);
            ctx.lineTo(projX2, projY2);
            ctx.stroke();
          }
        });
      }
    });

    requestAnimationFrame(draw);
  }

  draw();
}

/**
 * 3. Split-Text Typography Reveals
 */
function initTextSplits() {
  gsap.from(".careers-tag", { y: -30, opacity: 0, duration: 0.8, ease: "power3.out" });

  const title = document.querySelector(".careers-title");
  if (title) {
    // Elegant split by words, and split characters inside each word to maintain the 3D rotating drop-in animations!
    const words = ["Redefining", "the", "Future", "of", "IT"];
    title.innerHTML = "";
    words.forEach((word) => {
      const wordSpan = document.createElement("span");
      wordSpan.style.display = "inline-block";
      wordSpan.style.whiteSpace = "nowrap";
      wordSpan.style.marginRight = "0.22em";
      
      word.split("").forEach((char) => {
        const charSpan = document.createElement("span");
        charSpan.textContent = char;
        charSpan.style.display = "inline-block";
        charSpan.style.transformOrigin = "center center -40px";
        if (word === "Future") {
          charSpan.className = "gradient-text-neon";
          charSpan.style.fontWeight = "800";
        }
        wordSpan.appendChild(charSpan);
      });
      title.appendChild(wordSpan);
    });

    gsap.from(title.querySelectorAll("span:not([style*='nowrap'])"), {
      opacity: 0,
      rotateX: -90,
      z: -120,
      y: 40,
      duration: 1.2,
      stagger: 0.03,
      ease: "back.out(1.6)"
    });
  }

  gsap.from(".careers-subtitle", { y: 20, opacity: 0, duration: 0.8, delay: 0.5, ease: "power3.out" });
  gsap.from(".careers-desc", { y: 30, opacity: 0, duration: 1, delay: 0.7, ease: "power3.out" });
  gsap.from(".hero-ctas", { y: 30, opacity: 0, duration: 0.8, delay: 0.9, ease: "power3.out" });

  // Scroll Entrance Reveals
  gsap.from(".culture-content h2, .culture-content p, .culture-highlights", {
    scrollTrigger: {
      trigger: ".culture-section",
      start: "top 80%",
    },
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
  });

  gsap.from(".culture-img-frame", {
    scrollTrigger: {
      trigger: ".culture-section",
      start: "top 70%",
    },
    x: 100,
    rotationY: 25,
    opacity: 0,
    duration: 1.5,
    ease: "power3.out"
  });

  gsap.from(".benefit-card", {
    scrollTrigger: {
      trigger: ".benefits-grid",
      start: "top 85%",
    },
    y: 70,
    opacity: 0,
    scale: 0.92,
    duration: 0.8,
    stagger: 0.1,
    ease: "power3.out"
  });
}

/**
 * 4. Continuous Swaying Floats
 */
function initSwayingFloats() {
  gsap.to(".culture-img-frame", {
    y: -15,
    rotationZ: 1.5,
    duration: 6,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".network-graph-shell", {
    y: -10,
    rotationZ: 0.4,
    duration: 6,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  document.querySelectorAll(".benefit-card").forEach((card, index) => {
    gsap.to(card, {
      y: -12,
      duration: 4 + (index % 3) * 0.7,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: index * 0.25
    });
  });

  // Floating arrows in slide intro
  gsap.to(".scroll-arrow-anim i", {
    x: 15,
    repeat: -1,
    duration: 1.5,
    yoyo: true,
    ease: "power1.inOut"
  });
}

/**
 * 5. Horizontal Scroll-Pinning Pipeline (ScrollTrigger)
 */
function initHorizontalScrollPipeline() {
  const track = document.querySelector(".horizontal-slide-track");
  const slides = document.querySelectorAll(".slide-item");
  if (!track || slides.length === 0) return;

  // Horizontal translate slide
  gsap.to(track, {
    x: () => -(track.scrollWidth - window.innerWidth),
    ease: "none",
    scrollTrigger: {
      trigger: ".horizontal-pin-wrapper",
      pin: true,
      scrub: 0.8,
      start: "top top",
      end: () => "+=" + (track.scrollWidth * 0.95),
      invalidateOnRefresh: true
    }
  });

  // Perspective entry rotation for each card slide
  slides.forEach((slide) => {
    if (slide.classList.contains("slide-intro")) return;

    gsap.fromTo(slide,
      { rotationY: 30, scale: 0.9, opacity: 0.5, transformPerspective: 1000 },
      {
        rotationY: 0,
        scale: 1,
        opacity: 1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: slide,
          containerAnimation: gsap.getById(slide.parentElement.dataset.id || ""), // binds translation
          start: "left right",
          end: "left center",
          scrub: true
        }
      }
    );
  });
}

/**
 * 6. 3D Hover Tilt & Real-Time Card Shine Reflections
 */
function init3DHoversAndShine() {
  const hoverSelectors = [
    { selector: ".benefit-card", maxTilt: 12 },
    { selector: ".culture-img-frame", maxTilt: 10 },
    { selector: ".card-slide", maxTilt: 8 },
    { selector: ".glass-pill-item", maxTilt: 8 },
    { selector: ".deck-card", maxTilt: 10 }
  ];

  hoverSelectors.forEach(config => {
    document.querySelectorAll(config.selector).forEach(el => {
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Set CSS coordinates variables for radial glow gradient
        el.style.setProperty("--mouse-x", `${x}px`);
        el.style.setProperty("--mouse-y", `${y}px`);

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotX = ((y - centerY) / centerY) * -config.maxTilt;
        const rotY = ((x - centerX) / centerX) * config.maxTilt;

        gsap.to(el, {
          rotationX: rotX,
          rotationY: rotY,
          transformPerspective: 1000,
          duration: 0.3,
          ease: "power1.out"
        });

        // Parallax depth offset inside
        const titleText = el.querySelector("h3");
        if (titleText) {
          gsap.to(titleText, {
            x: ((x - centerX) / centerX) * 5,
            y: ((y - centerY) / centerY) * 5,
            ease: "power1.out",
            duration: 0.3
          });
        }
      });

      el.addEventListener("mouseleave", () => {
        gsap.to(el, {
          rotationX: 0,
          rotationY: 0,
          duration: 0.5,
          ease: "power2.out"
        });

        const titleText = el.querySelector("h3");
        if (titleText) {
          gsap.to(titleText, {
            x: 0,
            y: 0,
            ease: "power2.out",
            duration: 0.5
          });
        }
      });
    });
  });
}

/**
 * 7. Holographic Detail Overlay Modals
 */
function initHolographicModals() {
  const cardSlides = document.querySelectorAll(".card-slide");
  const modals = document.querySelectorAll(".hologram-modal");

  cardSlides.forEach(card => {
    const roleId = card.getAttribute("data-role");
    const unlockBtn = card.querySelector(".unlock-btn");
    const targetModal = document.getElementById(`modal-${roleId}`);

    if (!targetModal) return;

    // Trigger modal opening on card click or button click
    const triggerOpen = () => {
      openModal(targetModal);
    };

    unlockBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // prevent double triggering
      triggerOpen();
    });
    card.addEventListener("click", triggerOpen);
  });

  modals.forEach(modal => {
    const backdrop = modal.querySelector(".modal-backdrop");
    const closeBtn = modal.querySelector(".modal-close-btn");

    backdrop.addEventListener("click", () => closeModal(modal));
    closeBtn.addEventListener("click", () => closeModal(modal));
  });

  function openModal(modal) {
    const container = modal.querySelector(".modal-container");
    const holoCard = modal.querySelector(".modal-hologram-card");
    const listBlocks = modal.querySelectorAll(".modal-block");
    const footerBtn = modal.querySelector(".modal-apply-btn");

    modal.style.display = "flex";

    // Fade in modal backdrop blur
    gsap.fromTo(modal, 
      { opacity: 0 },
      { opacity: 1, duration: 0.4, ease: "power2.out" }
    );

    // 3D perspective flip entry for the console card
    gsap.fromTo(holoCard,
      { 
        scale: 0.8, 
        rotationX: -45, 
        rotationY: 15,
        opacity: 0,
        z: -200,
        transformPerspective: 1200
      },
      { 
        scale: 1, 
        rotationX: -3, // subtle organic tilt
        rotationY: 2, 
        opacity: 1,
        z: 0,
        duration: 0.8, 
        ease: "back.out(1.2)"
      }
    );

    // Stagger listing elements in
    gsap.fromTo([listBlocks, footerBtn],
      { opacity: 0, y: 30, rotationX: -10 },
      { opacity: 1, y: 0, rotationX: 0, duration: 0.5, stagger: 0.08, delay: 0.35, ease: "power2.out" }
    );
  }

  function closeModal(modal) {
    const holoCard = modal.querySelector(".modal-hologram-card");

    // Rotate out modal card
    gsap.to(holoCard, {
      scale: 0.85,
      rotationX: 30,
      opacity: 0,
      duration: 0.4,
      ease: "power2.in"
    });

    // Fade out overlay container
    gsap.to(modal, {
      opacity: 0,
      duration: 0.4,
      onComplete: () => {
        modal.style.display = "none";
      }
    });
  }
}

/**
 * 8. Interactive Cyber CLI Terminal REPL Engine
 */
function initTerminalREPL() {
  const terminal = document.querySelector(".right-terminal");
  const buttons = document.querySelectorAll(".term-btn");
  const screenOutput = document.getElementById("terminal-screen-output");
  const echoCmd = document.getElementById("terminal-echo-cmd");
  const streamText = document.getElementById("terminal-stream-text");

  if (!terminal || !buttons || !screenOutput) return;

  const commands = {
    openings: {
      echo: "ls openings",
      html: `
        <div class="screen-item">
          <span class="output-header"><i class="ti ti-activity"></i> Cognetz Active Nodes</span>
          <div class="output-grid-roles">
            <div class="role-chip">
              <span class="chip-title">Operations Manager</span>
              <span class="chip-meta">ACTIVE // 01</span>
            </div>
            <div class="role-chip">
              <span class="chip-title">Business Development Executive</span>
              <span class="chip-meta">ACTIVE // 02</span>
            </div>
          </div>
          <p class="click-hint"><i class="ti ti-hand-finger"></i> Click 'cat culture.md' or 'apply cv' to learn more.</p>
        </div>
      `
    },
    culture: {
      echo: "cat culture.md",
      html: `
        <div class="screen-item">
          <span class="output-header"><i class="ti ti-heart"></i> Cognetz Culture Manifesto</span>
          <ul class="manifesto-list">
            <li><span class="bullet-tag">// 01</span> Autonomous micro-teams & extreme collaborative trust.</li>
            <li><span class="bullet-tag">// 02</span> Borderless innovation with a remote-first tech hub.</li>
            <li><span class="bullet-tag">// 03</span> Continuous high-fidelity learning & career acceleration.</li>
          </ul>
        </div>
      `
    },
    apply: {
      echo: "apply cv",
      html: `
        <div class="screen-item">
          <span class="output-header"><i class="ti ti-mail"></i> Establish Connection Securely</span>
          <div class="console-mail-box">
            <a href="mailto:career@cognetz.com" class="console-mail-link">career@cognetz.com</a>
            <div class="subject-tag">Subject: [APPLY] Node Query Access Code</div>
          </div>
          <p class="click-hint"><i class="ti ti-send"></i> Send us your CV. Let's build the future together.</p>
        </div>
      `
    }
  };

  let isTyping = false;

  function runCommand(cmdKey) {
    if (isTyping) return;
    const cmd = commands[cmdKey];
    if (!cmd) return;
    isTyping = true;

    buttons.forEach(btn => {
      btn.classList.remove("active");
      if (btn.getAttribute("data-cmd") === cmdKey) btn.classList.add("active");
    });

    echoCmd.textContent = "";
    streamText.textContent = "";

    let cmdStr = cmd.echo;
    let i = 0;
    function typeCommand() {
      if (i < cmdStr.length) {
        echoCmd.textContent += cmdStr.charAt(i++);
        setTimeout(typeCommand, 60);
      } else {
        typeStreamOutput();
      }
    }
    typeCommand();

    function typeStreamOutput() {
      let streamStr = "executing query: db.fetch_payload('" + cmdKey + "')... success.";
      let j = 0;
      function typeStream() {
        if (j < streamStr.length) {
          streamText.textContent += streamStr.charAt(j++);
          setTimeout(typeStream, 20);
        } else {
          setTimeout(() => {
            screenOutput.innerHTML = cmd.html;
            isTyping = false;
          }, 200);
        }
      }
      typeStream();
    }
  }

  buttons.forEach(btn => {
    btn.addEventListener("click", () => runCommand(btn.getAttribute("data-cmd")));
  });

  terminal.addEventListener("mousemove", (e) => {
    const rect = terminal.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) - rect.width / 2) / (rect.width / 2);
    const normY = ((e.clientY - rect.top) - rect.height / 2) / (rect.height / 2);
    gsap.to(terminal, { rotationX: normY * -4, rotationY: normX * 4, duration: 0.4, ease: "power2.out" });
  });

  terminal.addEventListener("mouseleave", () => {
    gsap.to(terminal, { rotationX: 0, rotationY: 0, duration: 0.6, ease: "power3.out" });
  });
}

/**
 * 8. Live Network Graph Canvas Engine
 */
function initNetworkGraph() {
  const canvas = document.getElementById("network-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let mouse = { x: -999, y: -999 };

  function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const COLORS = ["#2596be", "#7f77dd", "#5dcaa5"];
  const nodeCount = 18;
  const nodes = Array.from({ length: nodeCount }, (_, i) => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    r: 4 + Math.random() * 4,
    color: COLORS[i % COLORS.length],
    pulseOffset: Math.random() * Math.PI * 2
  }));

  const particles = [];
  let frameCount = 0;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frameCount++;
    const W = canvas.width, H = canvas.height;
    const LINK_DIST = W * 0.42;

    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    });

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DIST) {
          const alpha = (1 - dist / LINK_DIST) * 0.35;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(37,150,190,${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          if (frameCount % 90 === 0 && Math.random() > 0.6) {
            particles.push({ ax: a.x, ay: a.y, bx: b.x, by: b.y, t: 0, color: a.color });
          }
        }
      }
    }

    for (let p = particles.length - 1; p >= 0; p--) {
      const pt = particles[p];
      pt.t += 0.018;
      if (pt.t > 1) { particles.splice(p, 1); continue; }
      const px = pt.ax + (pt.bx - pt.ax) * pt.t;
      const py = pt.ay + (pt.by - pt.ay) * pt.t;
      ctx.beginPath();
      ctx.arc(px, py, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = pt.color;
      ctx.shadowColor = pt.color;
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    nodes.forEach(n => {
      const dx = n.x - mouse.x, dy = n.y - mouse.y;
      const distMouse = Math.sqrt(dx * dx + dy * dy);
      const isHovered = distMouse < 60;
      const pulse = Math.sin(Date.now() * 0.003 + n.pulseOffset) * 0.5 + 0.5;
      const outerR = n.r + pulse * 3 + (isHovered ? 5 : 0);

      ctx.beginPath();
      ctx.arc(n.x, n.y, outerR + 5, 0, Math.PI * 2);
      const glowAlpha = 0.08 + pulse * 0.08;
      ctx.fillStyle = n.color + Math.round(glowAlpha * 255).toString(16).padStart(2, "0");
      ctx.fill();

      ctx.beginPath();
      ctx.arc(n.x, n.y, outerR, 0, Math.PI * 2);
      ctx.fillStyle = n.color;
      ctx.shadowColor = n.color;
      ctx.shadowBlur = isHovered ? 22 : 10;
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    requestAnimationFrame(draw);
  }

  draw();

  canvas.addEventListener("mousemove", e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  canvas.addEventListener("mouseleave", () => { mouse.x = -999; mouse.y = -999; });

  const shell = document.querySelector(".network-graph-shell");
  if (shell) {
    shell.addEventListener("mousemove", e => {
      const rect = shell.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) - rect.width / 2) / (rect.width / 2);
      const normY = ((e.clientY - rect.top) - rect.height / 2) / (rect.height / 2);
      gsap.to(shell, { rotationX: normY * -5, rotationY: normX * 5, duration: 0.4, ease: "power2.out" });
    });
    shell.addEventListener("mouseleave", () => {
      gsap.to(shell, { rotationX: 0, rotationY: 0, duration: 0.7, ease: "power3.out" });
    });
  }
}

/**
 * 8b. Horizontal Card Row — 3D tilt per card
 */
function initHCardHovers() {
  document.querySelectorAll(".h-card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) - rect.width / 2) / (rect.width / 2);
      const normY = ((e.clientY - rect.top) - rect.height / 2) / (rect.height / 2);
      gsap.to(card, {
        rotationX: normY * -8,
        rotationY: normX * 8,
        duration: 0.3,
        ease: "power2.out"
      });
    });
    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        rotationX: 0,
        rotationY: 0,
        duration: 0.5,
        ease: "power3.out"
      });
    });
  });
}
