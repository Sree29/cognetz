const data = [
  {
    place: 'Our Services',
    title: 'WEB',
    title2: 'DEVELOPMENT',
    description: 'Elevate your online presence with bespoke websites that seamlessly blend creativity and functionality, designed to amplify your brand’s impact.',
    image: './web_dev_hero_v4.png'
  },
  {
    place: 'Our Services',
    title: 'DIGITAL',
    title2: 'MARKETING',
    description: 'Expand your digital footprint and maximize your online potential with our comprehensive digital marketing services tailored to your unique needs.',
    image: './digital_marketing_hero_v3.png'
  },
  {
    place: 'Our Services',
    title: 'VIDEO',
    title2: 'PRODUCTION',
    description: 'Communicate your message effectively with professionally crafted video content that resonates with your audience and drives action.',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=80'
  },
  {
    place: 'Our Services',
    title: 'SEARCH ENGINE',
    title2: 'OPTIMIZATION',
    description: 'Increase organic visibility and drive targeted traffic to your website with our proven SEO strategies, ensuring your business stands out amidst the competition.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80'
  },
  {
    place: 'Our Services',
    title: 'E-COMMERCE',
    title2: 'SOLUTIONS',
    description: 'Embark on a successful online journey with our robust e-commerce platforms designed to attract and retain customers effortlessly.',
    image: './ecommerce_hero_v3.png'
  },
  {
    place: 'Our Services',
    title: 'MOBILE APP',
    title2: 'DEVELOPMENT',
    description: 'Elevate your business with exclusive mobile apps designed to enhance user experience and drive brand loyalty.',
    image: './mobile_app_hero_v3.png'
  },
]

const _ = (id) => document.getElementById(id)
const cards = data.map((i, index) => `<div class="card" id="card${index}" style="background-image:url(${i.image})"  ></div>`).join('')



const cardContents = data.map((i, index) => `<div class="card-content" id="card-content-${index}">
<div class="content-start"></div>
<div class="content-place">${i.place}</div>
<div class="content-title-1">${i.title}</div>
<div class="content-title-2">${i.title2}</div>

</div>`).join('')


const sildeNumbers = data.map((_, index) => `<div class="item" id="slide-item-${index}" >${index + 1}</div>`).join('')
_('demo').innerHTML = cards + cardContents
_('slide-numbers').innerHTML = sildeNumbers


const range = (n) =>
  Array(n)
    .fill(0)
    .map((i, j) => i + j);
const set = gsap.set;

function getCard(index) {
  return `#card${index}`;
}
function getCardContent(index) {
  return `#card-content-${index}`;
}
function getSliderItem(index) {
  return `#slide-item-${index}`;
}

function animate(target, duration, properties) {
  return new Promise((resolve) => {
    gsap.to(target, {
      ...properties,
      duration: duration,
      onComplete: resolve,
    });
  });
}

let order = [0, 1, 2, 3, 4, 5];
let detailsEven = true;
let isStepping = false;

let offsetTop = 200;
let offsetLeft = 700;
let cardWidth = 140;
let cardHeight = 210;
let gap = 40;
let numberSize = 50;
const ease = "sine.inOut";

function init() {
  const [active, ...rest] = order;
  const detailsActive = detailsEven ? "#details-even" : "#details-odd";
  const detailsInactive = detailsEven ? "#details-odd" : "#details-even";
  const { innerHeight: height, innerWidth: width } = window;
  offsetTop = height - 430;
  offsetLeft = width - 830;

  gsap.set("#pagination", {
    top: offsetTop + cardHeight + 30,
    left: offsetLeft,
    y: 200,
    opacity: 0,
    zIndex: 60,
  });
  gsap.set("nav", { y: -200, opacity: 0 });

  const prevArrow = document.querySelector(".arrow-left");
  const nextArrow = document.querySelector(".arrow-right");
  prevArrow?.addEventListener("click", () => queueStep("prev"));
  nextArrow?.addEventListener("click", () => queueStep("next"));

  gsap.set(getCard(active), {
    x: 0,
    y: 0,
    width: window.innerWidth,
    height: window.innerHeight,
  });
  gsap.set(getCardContent(active), { x: 0, y: 0, opacity: 0 });
  gsap.set(detailsActive, { opacity: 0, zIndex: 22, x: -200 });
  gsap.set(detailsInactive, { opacity: 0, zIndex: 12 });
  gsap.set(`${detailsInactive} .text`, { y: 100 });
  gsap.set(`${detailsInactive} .title-1`, { y: 100 });
  gsap.set(`${detailsInactive} .title-2`, { y: 100 });
  gsap.set(`${detailsInactive} .desc`, { y: 50 });
  gsap.set(`${detailsInactive} .cta`, { y: 60 });

  gsap.set(".progress-sub-foreground", {
    width: 500 * (1 / order.length) * (active + 1),
  });

  rest.forEach((i, index) => {
    gsap.set(getCard(i), {
      x: offsetLeft + 400 + index * (cardWidth + gap),
      y: offsetTop,
      width: cardWidth,
      height: cardHeight,
      zIndex: 30,
      borderRadius: 10,
    });
    gsap.set(getCardContent(i), {
      x: offsetLeft + 400 + index * (cardWidth + gap),
      zIndex: 40,
      y: offsetTop + cardHeight - 100,
    });
    gsap.set(getSliderItem(i), { x: (index + 1) * numberSize });
  });


  const startDelay = 0.6;

  gsap.to(".cover", {
    x: width + 400,
    delay: 0.5,
    ease,
    onComplete: () => {
      setTimeout(() => {
        loop();
      }, 500);
    },
  });
  rest.forEach((i, index) => {
    gsap.to(getCard(i), {
      x: offsetLeft + index * (cardWidth + gap),
      zIndex: 30,
      delay: 0.05 * index,
      ease,
      delay: startDelay,
    });
    gsap.to(getCardContent(i), {
      x: offsetLeft + index * (cardWidth + gap),
      zIndex: 40,
      delay: 0.05 * index,
      ease,
      delay: startDelay,
    });
  });
  gsap.to("#pagination", { y: 0, opacity: 1, ease, delay: startDelay });
  gsap.to("nav", { y: 0, opacity: 1, ease, delay: startDelay });
  gsap.to(detailsActive, { opacity: 1, x: 0, ease, delay: startDelay });
}

let clicks = 0;

function queueStep(direction = "next") {
  if (isStepping) return;
  isStepping = true;
  step(direction).finally(() => {
    isStepping = false;
  });
}

function step(direction = "next") {
  return new Promise((resolve) => {
    if (direction === "next") {
      order.push(order.shift());
    } else {
      order.unshift(order.pop());
    }
    detailsEven = !detailsEven;

    const detailsActive = detailsEven ? "#details-even" : "#details-odd";
    const detailsInactive = detailsEven ? "#details-odd" : "#details-even";

    document.querySelector(`${detailsActive} .place-box .text`).textContent =
      data[order[0]].place;
    document.querySelector(`${detailsActive} .title-1`).textContent =
      data[order[0]].title;
    document.querySelector(`${detailsActive} .title-2`).textContent =
      data[order[0]].title2;
    document.querySelector(`${detailsActive} .desc`).textContent =
      data[order[0]].description;

    gsap.set(detailsActive, { zIndex: 22 });
    gsap.to(detailsActive, { opacity: 1, delay: 0.4, ease });
    gsap.to(`${detailsActive} .text`, {
      y: 0,
      delay: 0.1,
      duration: 0.7,
      ease,
    });
    gsap.to(`${detailsActive} .title-1`, {
      y: 0,
      delay: 0.15,
      duration: 0.7,
      ease,
    });
    gsap.to(`${detailsActive} .title-2`, {
      y: 0,
      delay: 0.15,
      duration: 0.7,
      ease,
    });
    gsap.to(`${detailsActive} .desc`, {
      y: 0,
      delay: 0.3,
      duration: 0.4,
      ease,
    });
    gsap.to(`${detailsActive} .cta`, {
      y: 0,
      delay: 0.35,
      duration: 0.4,
      onComplete: resolve,
      ease,
    });
    gsap.set(detailsInactive, { zIndex: 12 });

    const [active, ...rest] = order;
    const prv = direction === "next" ? rest[rest.length - 1] : rest[0];

    gsap.set(getCard(prv), { zIndex: 10 });
    gsap.set(getCard(active), { zIndex: 20 });
    gsap.to(getCard(prv), { scale: 1.5, ease });

    gsap.to(getCardContent(active), {
      y: offsetTop + cardHeight - 10,
      opacity: 0,
      duration: 0.3,
      ease,
    });
    gsap.to(getSliderItem(active), { x: 0, ease });
    gsap.to(getSliderItem(prv), { x: -numberSize, ease });
    gsap.to(".progress-sub-foreground", {
      width: 500 * (1 / order.length) * (active + 1),
      ease,
    });

    gsap.to(getCard(active), {
      x: 0,
      y: 0,
      ease,
      width: window.innerWidth,
      height: window.innerHeight,
      borderRadius: 0,
      onComplete: () => {
        const xNew = offsetLeft + (rest.length - 1) * (cardWidth + gap);
        gsap.set(getCard(prv), {
          x: xNew,
          y: offsetTop,
          width: cardWidth,
          height: cardHeight,
          zIndex: 30,
          borderRadius: 10,
          scale: 1,
        });

        gsap.set(getCardContent(prv), {
          x: xNew,
          y: offsetTop + cardHeight - 100,
          opacity: 1,
          zIndex: 40,
        });
        gsap.set(getSliderItem(prv), { x: rest.length * numberSize });

        gsap.set(detailsInactive, { opacity: 0 });
        gsap.set(`${detailsInactive} .text`, { y: 100 });
        gsap.set(`${detailsInactive} .title-1`, { y: 100 });
        gsap.set(`${detailsInactive} .title-2`, { y: 100 });
        gsap.set(`${detailsInactive} .desc`, { y: 50 });
        gsap.set(`${detailsInactive} .cta`, { y: 60 });
        clicks -= 1;
        if (clicks > 0) {
          step();
        }
      },
    });

    rest.forEach((i, index) => {
      if (i !== prv) {
        const xNew = offsetLeft + index * (cardWidth + gap);
        gsap.set(getCard(i), { zIndex: 30 });
        gsap.to(getCard(i), {
          x: xNew,
          y: offsetTop,
          width: cardWidth,
          height: cardHeight,
          ease,
          delay: 0.1 * (index + 1),
        });

        gsap.to(getCardContent(i), {
          x: xNew,
          y: offsetTop + cardHeight - 100,
          opacity: 1,
          zIndex: 40,
          ease,
          delay: 0.1 * (index + 1),
        });
        gsap.to(getSliderItem(i), { x: (index + 1) * numberSize, ease });
      }
    });
  });
}

async function loop() {
  await new Promise(resolve => setTimeout(resolve, 1200));
  await step();
  loop();
}

async function loadImage(src) {
  return new Promise((resolve, reject) => {
    let img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function loadImages() {
  const promises = data.map(({ image }) => loadImage(image));
  return Promise.all(promises);
}

async function start() {
  try {
    await loadImages();
    init();
  } catch (error) {
    console.error("One or more images failed to load", error);
  }
}

start()

// --- 2D About Section Animations ---

gsap.registerPlugin(ScrollTrigger);

// 2D slide up for text
gsap.from(".about-content h2, .about-content h3, .about-content p", {
  scrollTrigger: {
    trigger: ".about-section",
    start: "top 80%",
  },
  y: 60,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out"
});

// 3D rotate and glide in for the image
gsap.from(".about-img", {
  scrollTrigger: {
    trigger: ".about-section",
    start: "top 70%",
  },
  x: 100,
  opacity: 0,
  rotationY: 45,
  duration: 1.5,
  ease: "power3.out"
});

// Interactive 3D Hover Tilt
const aboutImg = document.querySelector('.about-img');
const aboutContainer = document.querySelector('.about-image-container');

if (aboutContainer && aboutImg) {
  aboutContainer.addEventListener('mousemove', (e) => {
    const rect = aboutContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xMid = rect.width / 2;
    const yMid = rect.height / 2;

    const xPos = (x - xMid) / xMid;
    const yPos = (y - yMid) / yMid;

    gsap.to(aboutImg, {
      rotationY: xPos * 15,
      rotationX: -yPos * 15,
      transformPerspective: 1000,
      ease: "power1.out",
      duration: 0.5
    });
  });

  aboutContainer.addEventListener('mouseleave', () => {
    gsap.to(aboutImg, {
      rotationY: 0,
      rotationX: 0,
      ease: "power3.out",
      duration: 0.5
    });
  });
}

// --- Working Process Section Animations ---

gsap.from(".process-header", {
  scrollTrigger: {
    trigger: ".process-section",
    start: "top 80%",
  },
  y: 30,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

// 3D scroll reveal and continuous floating for process cards
const processTl = gsap.timeline({
  scrollTrigger: {
    trigger: ".process-grid",
    start: "top 80%",
  }
});

processTl.from(".process-card", {
  y: 100,
  rotationX: -45,
  opacity: 0,
  duration: 1,
  stagger: 0.15,
  ease: "power3.out"
});

// Interactive 3D Hover Tilt for process cards
const processCards = document.querySelectorAll('.process-card');
processCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xMid = rect.width / 2;
    const yMid = rect.height / 2;

    const xPos = (x - xMid) / xMid;
    const yPos = (y - yMid) / yMid;

    gsap.to(card, {
      rotationY: xPos * 15,
      rotationX: -yPos * 15,
      transformPerspective: 1000,
      ease: "power1.out",
      duration: 0.5
    });

    // Parallax effect for the number inside
    const number = card.querySelector('.card-number');
    if (number) {
      gsap.to(number, {
        x: xPos * 15,
        y: yPos * 15,
        z: 50,
        ease: "power1.out",
        duration: 0.5
      });
    }
  });

  card.addEventListener('mouseleave', () => {
    gsap.to(card, {
      rotationY: 0,
      rotationX: 0,
      ease: "power3.out",
      duration: 0.5
    });

    const number = card.querySelector('.card-number');
    if (number) {
      gsap.to(number, {
        x: 0,
        y: 0,
        z: 0,
        ease: "power3.out",
        duration: 0.5
      });
    }
  });
});

// --- Process Section Canvas Background Animation ---
const canvas = document.getElementById('process-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];

  function initCanvas() {
    const section = document.querySelector('.process-section');
    width = canvas.width = window.innerWidth;
    height = canvas.height = section.offsetHeight || window.innerHeight;
    
    particles = [];
    const numParticles = window.innerWidth < 768 ? 40 : 100;
    
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        alpha: Math.random() * 0.5 + 0.1
      });
    }
  }

  function drawCanvas() {
    ctx.clearRect(0, 0, width, height);
    
    // Draw connections
    ctx.lineWidth = 0.5;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 150) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(37, 150, 190, ${(1 - dist / 150) * 0.2})`;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    
    // Draw particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      
      // Wrap around edges
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;
      
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(37, 150, 190, ${p.alpha})`;
      ctx.fill();
    }
    
    requestAnimationFrame(drawCanvas);
  }

  initCanvas();
  drawCanvas();

  window.addEventListener('resize', initCanvas);
}

// --- Testimonials Section Animations ---
gsap.from(".test-hd", {
  scrollTrigger: {
    trigger: ".testimonials-section",
    start: "top 80%",
  },
  y: 30,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

gsap.from(".test-swiper", {
  scrollTrigger: {
    trigger: ".test-swiper",
    start: "top 80%",
  },
  y: 60,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

// Initialize Swiper
const testimonialSwiper = new Swiper('.test-swiper', {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  breakpoints: {
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  }
});

// Click to full zoom testimonial cards
let activeZoomClone = null;
let activeBackdrop = null;

document.querySelectorAll('.test-card').forEach(card => {
  card.addEventListener('click', () => {
    if (activeZoomClone) return; // Prevent multiple zooms at once
    
    // Create backdrop
    activeBackdrop = document.createElement('div');
    activeBackdrop.style.position = 'fixed';
    activeBackdrop.style.top = '0';
    activeBackdrop.style.left = '0';
    activeBackdrop.style.width = '100vw';
    activeBackdrop.style.height = '100vh';
    activeBackdrop.style.background = 'rgba(10, 25, 47, 0.85)';
    activeBackdrop.style.backdropFilter = 'blur(10px)';
    activeBackdrop.style.zIndex = '9998';
    activeBackdrop.style.opacity = '0';
    activeBackdrop.style.cursor = 'pointer';
    document.body.appendChild(activeBackdrop);
    
    // Get original card dimensions
    const rect = card.getBoundingClientRect();
    
    // Clone the card
    activeZoomClone = card.cloneNode(true);
    activeZoomClone.style.position = 'fixed';
    activeZoomClone.style.top = rect.top + 'px';
    activeZoomClone.style.left = rect.left + 'px';
    activeZoomClone.style.width = rect.width + 'px';
    activeZoomClone.style.height = rect.height + 'px';
    activeZoomClone.style.zIndex = '9999';
    activeZoomClone.style.margin = '0';
    activeZoomClone.style.cursor = 'pointer';
    activeZoomClone.style.transition = 'none'; // Disable CSS transitions for GSAP control
    
    document.body.appendChild(activeZoomClone);
    
    // Animate backdrop in
    gsap.to(activeBackdrop, { opacity: 1, duration: 0.4 });
    
    // Pause swiper auto play
    testimonialSwiper.autoplay.stop();
    
    // Animate clone to center
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    gsap.to(activeZoomClone, {
      top: centerY - (rect.height / 2),
      left: centerX - (rect.width / 2),
      scale: window.innerWidth < 768 ? 1.1 : 1.4, // Responsive scale
      duration: 0.6,
      ease: "power4.out"
    });
    
    // Click to close
    const closeZoom = () => {
      if (!activeZoomClone) return;
      
      const newRect = card.getBoundingClientRect(); // In case swiper moved
      
      gsap.to(activeBackdrop, { opacity: 0, duration: 0.4, onComplete: () => {
        if(activeBackdrop) activeBackdrop.remove();
        activeBackdrop = null;
      }});
      
      gsap.to(activeZoomClone, {
        top: newRect.top,
        left: newRect.left,
        scale: 1,
        duration: 0.5,
        ease: "power3.inOut",
        onComplete: () => {
          if(activeZoomClone) activeZoomClone.remove();
          activeZoomClone = null;
          testimonialSwiper.autoplay.start();
        }
      });
    };
    
    activeZoomClone.addEventListener('click', closeZoom);
    activeBackdrop.addEventListener('click', closeZoom);
  });
});