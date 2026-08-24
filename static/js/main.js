// Scroll Reveal Observer
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

reveals.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 3, 2) * 80}ms`;
  observer.observe(item);
});

// Cursor Glow Follower (Throttled with rAF)
let mouseX = -400;
let mouseY = -400;
let isUpdating = false;

window.addEventListener('mousemove', (event) => {
  mouseX = event.clientX;
  mouseY = event.clientY;

  if (!isUpdating) {
    requestAnimationFrame(() => {
      document.documentElement.style.setProperty('--cursor-x', `${mouseX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${mouseY}px`);
      isUpdating = false;
    });
    isUpdating = true;
  }
});

// ==========================================
// DESIGN SYSTEM INTERACTIVE FEATURES
// ==========================================

// 1. Toast Notification Helper
const toast = document.getElementById('ds-toast');
let toastTimeout;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('is-show');
  }, 2400);
}

// 2. Copy to Clipboard for Color Cards & Tokens
document.querySelectorAll('.ds-color-card').forEach((card) => {
  card.addEventListener('click', (e) => {
    const valueToCopy = card.getAttribute('data-copy');
    if (valueToCopy) {
      navigator.clipboard.writeText(valueToCopy).then(() => {
        showToast(`Copiado: ${valueToCopy}`);
      }).catch(() => {
        showToast(`Valor: ${valueToCopy}`);
      });
    }
  });
});

// 3. Interactive Typography Playground
const fontSizeInput = document.getElementById('ds-font-size');
const fontSizeVal = document.getElementById('ds-font-size-val');
const fontWeightSelect = document.getElementById('ds-font-weight');
const fontFamilySelect = document.getElementById('ds-font-family');
const playgroundText = document.getElementById('ds-playground-text');

if (fontSizeInput && playgroundText) {
  fontSizeInput.addEventListener('input', (e) => {
    const size = `${e.target.value}px`;
    playgroundText.style.fontSize = size;
    if (fontSizeVal) fontSizeVal.textContent = size;
  });
}

if (fontWeightSelect && playgroundText) {
  fontWeightSelect.addEventListener('change', (e) => {
    playgroundText.style.fontWeight = e.target.value;
  });
}

if (fontFamilySelect && playgroundText) {
  fontFamilySelect.addEventListener('change', (e) => {
    playgroundText.style.fontFamily = e.target.value;
  });
}

// 4. Motion System Demo Controls
const demoMarquee = document.getElementById('ds-demo-marquee');
const marqueeToggleBtn = document.getElementById('ds-marquee-toggle');
const marqueeSpeedBtn = document.getElementById('ds-marquee-speed');

if (demoMarquee && marqueeToggleBtn) {
  let isPaused = false;
  marqueeToggleBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    demoMarquee.style.animationPlayState = isPaused ? 'paused' : 'running';
    marqueeToggleBtn.textContent = isPaused ? 'Retomar Marquee' : 'Pausar Marquee';
  });
}

if (demoMarquee && marqueeSpeedBtn) {
  let isFast = false;
  marqueeSpeedBtn.addEventListener('click', () => {
    isFast = !isFast;
    demoMarquee.style.animationDuration = isFast ? '10s' : '24s';
    marqueeSpeedBtn.textContent = isFast ? 'Velocidade Normal (1x)' : 'Acelerar (2x)';
  });
}

// 5. Replay Scroll Reveal Demo
const replayRevealBtn = document.getElementById('ds-replay-reveal');
const revealTestBox = document.getElementById('ds-reveal-test-box');

if (replayRevealBtn && revealTestBox) {
  replayRevealBtn.addEventListener('click', () => {
    const card = revealTestBox.querySelector('.ds-preview-reveal-card');
    if (card) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(24px)';
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 150);
    }
  });
}
