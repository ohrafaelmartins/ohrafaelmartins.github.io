const phrases = [
  'SRE / DevOps Engineer',
  'AWS · Kubernetes · Terraform · CI/CD',
  'Full Stack: PHP, Go, Python, React, Vue e Angular',
  'Observabilidade e confiabilidade de plataformas',
];

const output = document.getElementById('typed');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const TYPE_MS = 70;
const ERASE_MS = 35;
const HOLD_MS = 1800;

let phraseIndex = 0;
let charIndex = 0;
let erasing = false;

function render() {
  output.textContent = phrases[phraseIndex].slice(0, charIndex);
}

function schedule(delay) {
  window.setTimeout(tick, delay);
}

function tick() {
  const phrase = phrases[phraseIndex];
  charIndex += erasing ? -1 : 1;
  render();

  const atEnd = charIndex === phrase.length;
  const atStart = charIndex === 0;

  if (atEnd && !erasing) {
    erasing = true;
    schedule(HOLD_MS);
    return;
  }

  if (atStart && erasing) {
    erasing = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    schedule(TYPE_MS * 4);
    return;
  }

  schedule(erasing ? ERASE_MS : TYPE_MS);
}

if (prefersReducedMotion) {
  output.textContent = phrases[0];
} else {
  tick();
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations()
    .then((registrations) => registrations.forEach((registration) => registration.unregister()))
    .catch(() => {});
}
