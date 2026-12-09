const translations = {
  pt: {
    title: 'Rafael Martins — SRE / DevOps',
    description: 'Portfólio de Rafael Martins: SRE / DevOps Engineer com experiência em AWS, Kubernetes, Terraform, CI/CD e observabilidade.',
    'nav.about': 'sobre',
    'nav.stacks': 'stacks',
    'nav.contact': 'contato',
    'about.p1': 'SRE / DevOps com mais de 10 anos em tecnologia. Trabalho com confiabilidade de plataformas, automação, infraestrutura como código e observabilidade. Também desenvolvo aplicações full stack com PHP, Go, Python, JavaScript, React, Vue e Angular.',
    'about.p2': 'Reduzi ruído de alertas em até 90%, economizei mais de USD 70.000 por ano em AWS e sustentei ambientes com uptime acima de 98%.',
    'label.cloud': 'cloud',
    'label.containers': 'containers',
    'label.iac': 'iac',
    'label.cicd': 'ci/cd',
    'label.observability': 'observabilidade',
    'label.languages': 'linguagens',
    'label.frontend': 'frontend',
    'label.data': 'dados',
    'contact.email': 'e-mail',
    'footer.line': 'echo "obrigado pela visita"',
  },
  en: {
    title: 'Rafael Martins — SRE / DevOps',
    description: 'Portfolio of Rafael Martins: SRE / DevOps Engineer with experience in AWS, Kubernetes, Terraform, CI/CD, and observability.',
    'nav.about': 'about',
    'nav.stacks': 'stacks',
    'nav.contact': 'contact',
    'about.p1': 'SRE / DevOps with over 10 years in technology. I work with platform reliability, automation, infrastructure as code, and observability. I also build full-stack applications with PHP, Go, Python, JavaScript, React, Vue, and Angular.',
    'about.p2': 'I cut alert noise by up to 90%, saved more than USD 70,000 per year on AWS, and sustained environments with uptime above 98%.',
    'label.cloud': 'cloud',
    'label.containers': 'containers',
    'label.iac': 'iac',
    'label.cicd': 'ci/cd',
    'label.observability': 'observability',
    'label.languages': 'languages',
    'label.frontend': 'frontend',
    'label.data': 'data',
    'contact.email': 'e-mail',
    'footer.line': 'echo "thanks for visiting"',
  },
};

const phrases = {
  pt: [
    'SRE / DevOps Engineer',
    'AWS · Kubernetes · Terraform · CI/CD',
    'Full Stack: PHP, Go, Python, React, Vue e Angular',
    'Observabilidade e confiabilidade de plataformas',
  ],
  en: [
    'SRE / DevOps Engineer',
    'AWS · Kubernetes · Terraform · CI/CD',
    'Full Stack: PHP, Go, Python, React, Vue, and Angular',
    'Observability and platform reliability',
  ],
};

const output = document.getElementById('typed');
const role = document.querySelector('.role');
const description = document.querySelector('meta[name="description"]');
const buttons = Array.from(document.querySelectorAll('.lang-switch button'));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const TYPE_MS = 70;
const ERASE_MS = 35;
const HOLD_MS = 1800;
const SWITCH_MS = 280;

let language = 'pt';
let timer = null;
let phraseIndex = 0;
let charIndex = 0;
let erasing = false;
let currentPhrases = phrases.pt;

function schedule(delay) {
  timer = window.setTimeout(typeTick, delay);
}

function typeTick() {
  const phrase = currentPhrases[phraseIndex];
  charIndex += erasing ? -1 : 1;
  output.textContent = phrase.slice(0, charIndex);

  const atEnd = charIndex === phrase.length;
  const atStart = charIndex === 0;

  if (atEnd && !erasing) {
    erasing = true;
    schedule(HOLD_MS);
    return;
  }

  if (atStart && erasing) {
    erasing = false;
    phraseIndex = (phraseIndex + 1) % currentPhrases.length;
    schedule(SWITCH_MS);
    return;
  }

  schedule(erasing ? ERASE_MS : TYPE_MS);
}

function restartTyping(lang) {
  window.clearTimeout(timer);
  currentPhrases = phrases[lang];
  phraseIndex = 0;
  charIndex = 0;
  erasing = false;
  output.textContent = '';
  role.setAttribute('aria-label', currentPhrases[0]);

  if (prefersReducedMotion) {
    output.textContent = currentPhrases[0];
    return;
  }

  schedule(TYPE_MS * 4);
}

function translate(lang) {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.title = translations[lang].title;
  description.setAttribute('content', translations[lang].description);

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    const value = translations[lang][key];
    node.textContent = value || node.textContent;
  });
}

function updateButtons(lang) {
  buttons.forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function setLanguage(lang) {
  language = lang;
  translate(lang);
  updateButtons(lang);
  restartTyping(lang);
  localStorage.setItem('site-lang', lang);
}

buttons.forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});

const saved = localStorage.getItem('site-lang');
const browserLanguage = navigator.language.toLowerCase().startsWith('en') ? 'en' : 'pt';
const initial = saved === 'pt' || saved === 'en' ? saved : browserLanguage;

setLanguage(initial);

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations()
    .then((registrations) => registrations.forEach((registration) => registration.unregister()))
    .catch(() => {});
}
