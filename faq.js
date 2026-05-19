// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {

  // --- Set CSS custom property for accent colors ---
  document.querySelectorAll('.faq-accord-item').forEach(item => {
    const color = item.getAttribute('data-color');
    if (color) item.style.setProperty('--item-color', color);
  });

  // --- GSAP Entrance Animations ---
  gsap.from(".faq-header", {
    y: 40,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: 0.2
  });

  gsap.from(".faq-accord-item", {
    y: 40,
    opacity: 0,
    duration: 0.7,
    stagger: 0.08,
    ease: "power3.out",
    delay: 0.4
  });

  // --- Accordion Toggle Logic ---
  const items = document.querySelectorAll('.faq-accord-item');

  items.forEach(item => {
    const trigger = item.querySelector('.faq-accord-trigger');
    const panel = item.querySelector('.faq-accord-panel');

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other open items
      items.forEach(other => {
        if (other !== item && other.classList.contains('active')) {
          other.classList.remove('active');
          const otherPanel = other.querySelector('.faq-accord-panel');
          gsap.to(otherPanel, {
            maxHeight: 0,
            duration: 0.4,
            ease: "power2.inOut"
          });
        }
      });

      // Toggle current
      if (isActive) {
        item.classList.remove('active');
        gsap.to(panel, {
          maxHeight: 0,
          duration: 0.4,
          ease: "power2.inOut"
        });
      } else {
        item.classList.add('active');
        // Measure content height
        const contentHeight = panel.scrollHeight;
        gsap.to(panel, {
          maxHeight: contentHeight,
          duration: 0.5,
          ease: "power2.out"
        });
      }
    });
  });

  // --- Subtle 3D Hover Tilt on Accordion Items ---
  items.forEach(item => {
    item.addEventListener('mousemove', e => {
      const rect = item.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;

      gsap.to(item, {
        rotationX: rotateX,
        rotationY: rotateY,
        transformPerspective: 1500,
        ease: "power2.out",
        duration: 0.4
      });
    });

    item.addEventListener('mouseleave', () => {
      gsap.to(item, {
        rotationX: 0,
        rotationY: 0,
        ease: "power3.out",
        duration: 0.5
      });
    });
  });

  // --- Ambient Background Canvas ---
  initFaqCanvas();
});

/**
 * Ambient floating particle canvas for FAQ page
 */
function initFaqCanvas() {
  const canvas = document.getElementById('faq-bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];

  const COLORS = ['#2596be', '#7f77dd', '#5dcaa5'];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;

    particles = [];
    const count = Math.min(80, Math.floor(width / 15));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2 + 0.5,
        color: COLORS[i % 3],
        alpha: Math.random() * 0.3 + 0.05
      });
    }
  }

  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(37, 150, 190, ${(1 - dist / 120) * 0.08})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw particles
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color.replace(')', `,${p.alpha})`).replace('rgb', 'rgba');
      // Simple hex to rgba fallback
      const r = parseInt(p.color.slice(1, 3), 16);
      const g = parseInt(p.color.slice(3, 5), 16);
      const b = parseInt(p.color.slice(5, 7), 16);
      ctx.fillStyle = `rgba(${r},${g},${b},${p.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  draw();
}
