/* ===================================================
   app.js — Trishanth Karthik | Hacker OS Portfolio
   Matrix Rain · TK.ai Chatbot · Theme Toggle
   =================================================== */

// ── THEME (no flash on load) ───────────────────────
(function () {
  const s = localStorage.getItem('tk-theme');
  if (s === 'light') document.body.classList.add('light');
})();

// ── LOADER ────────────────────────────────────────
const loaderLines = [
  'booting trishanth.os v2.5...',
  'loading portfolio.json ......... OK',
  'initialising matrix_rain.exe ... OK',
  'mounting tk.ai chatbot ......... READY',
];
let li = 0;
const ldrIds = ['lt1','lt2','lt3','lt4'];

function typeLoader() {
  if (li >= loaderLines.length) return;
  const el = document.getElementById(ldrIds[li]);
  const txt = loaderLines[li];
  let ci = 0;
  const t = setInterval(() => {
    if (!el) { clearInterval(t); return; }
    el.textContent += txt[ci++];
    if (ci >= txt.length) { clearInterval(t); li++; setTimeout(typeLoader, 120); }
  }, 18);
}

const ldrFill = document.getElementById('ldr-fill');
const ldrPct  = document.getElementById('ldr-pct');
let   pct = 0;

const ldrTimer = setInterval(() => {
  pct = Math.min(pct + Math.ceil(Math.random() * 8), 100);
  if (ldrFill) ldrFill.style.width = pct + '%';
  if (ldrPct)  ldrPct.textContent  = pct;
  if (pct >= 100) {
    clearInterval(ldrTimer);
    setTimeout(() => {
      const l = document.getElementById('loader');
      if (l) { l.classList.add('out'); setTimeout(() => l.remove(), 800); }
    }, 400);
  }
}, 30);

window.addEventListener('DOMContentLoaded', typeLoader);

// ── CURSOR ────────────────────────────────────────
const cDot  = document.getElementById('cur-dot');
const cRing = document.getElementById('cur-ring');
let mx=0, my=0, rx=0, ry=0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cDot.style.left = mx + 'px'; cDot.style.top = my + 'px';
});
(function ring() {
  rx += (mx-rx)*.12; ry += (my-ry)*.12;
  cRing.style.left = rx+'px'; cRing.style.top = ry+'px';
  requestAnimationFrame(ring);
})();
document.querySelectorAll('a,button,.pcard,.spill,.skill-cat,.etl-item').forEach(el => {
  el.addEventListener('mouseenter',() => document.body.classList.add('h'));
  el.addEventListener('mouseleave',() => document.body.classList.remove('h'));
});

// ── SCROLL PROGRESS ───────────────────────────────
const spb = document.getElementById('spb');
window.addEventListener('scroll', () => {
  const p = window.scrollY / (document.body.scrollHeight - window.innerHeight);
  spb.style.width = (p*100)+'%';
}, {passive:true});

// ── NAV ───────────────────────────────────────────
const nav = document.getElementById('nav');
const btt = document.getElementById('btt');
const secs = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  nav.classList.toggle('solid', y > 40);
  btt.classList.toggle('show', y > 300);
  let cur = '';
  secs.forEach(s => { if (y >= s.offsetTop - 130) cur = s.id; });
  navAs.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#'+cur));
}, {passive:true});

btt?.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// Burger
const burger = document.getElementById('nav-burger');
const mobNav = document.getElementById('mob-nav');
let mOpen = false;
burger?.addEventListener('click', () => {
  mOpen = !mOpen;
  mobNav.style.display = mOpen ? 'flex' : 'none';
  const [a,b,c] = burger.querySelectorAll('span');
  a.style.transform = mOpen ? 'rotate(45deg) translate(4px,4px)' : '';
  b.style.opacity   = mOpen ? '0' : '1';
  c.style.transform = mOpen ? 'rotate(-45deg) translate(4px,-4px)' : '';
});
document.querySelectorAll('.mob-a').forEach(l => l.addEventListener('click',() => {
  mOpen = false; mobNav.style.display = 'none';
  burger.querySelectorAll('span').forEach((s,i) => {
    s.style.transform = ''; if(i===1) s.style.opacity='1';
  });
}));

// ── SMOOTH ANCHORS ────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({behavior:'smooth'}); }
  });
});

// ── SCROLL REVEAL ─────────────────────────────────
const rvObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); rvObs.unobserve(e.target); } });
}, {threshold:.1, rootMargin:'0px 0px -50px 0px'});
document.querySelectorAll('.rv,.rv-l,.rv-r').forEach(el => rvObs.observe(el));

// ── STAT COUNTER ──────────────────────────────────
const statObs = new IntersectionObserver(entries => {
  if (!entries[0].isIntersecting) return;
  document.querySelectorAll('[data-t]').forEach(el => {
    const target = parseFloat(el.dataset.t);
    const isF    = el.hasAttribute('data-f');
    let cur = 0, step = target/55;
    const run = () => {
      cur = Math.min(cur+step, target);
      el.textContent = isF ? cur.toFixed(1) : Math.floor(cur);
      if (cur < target) requestAnimationFrame(run);
      else el.textContent = isF ? target.toFixed(1) : target;
    };
    requestAnimationFrame(run);
  });
  statObs.disconnect();
}, {threshold:.5});
const hs = document.querySelector('.hero-stats');
if (hs) statObs.observe(hs);

// ── MARQUEE ───────────────────────────────────────
const mqItems = ['JavaScript','Python','Node.js','Express.js','OpenRouter API','Prompt Engineering',
'Tesseract.js','PDF-Parse','Multer','Vercel','Render','Git/GitHub','HTML5','CSS3','REST APIs','AI Builder','Cloud IaaS'];
const mqTrack = document.getElementById('marquee-track');
if (mqTrack) {
  let h='';
  for(let i=0;i<2;i++) mqItems.forEach(m => h+=`<div class="mq-item">${m}</div>`);
  mqTrack.innerHTML = h;
}

// ── TYPEWRITER ────────────────────────────────────
const roles = ['building AI tools','deploying web apps','integrating LLMs','shipping real products','full stack engineering'];
let ri=0, ci=0, del=false;
const twEl = document.getElementById('tw-text');

function tw() {
  if (!twEl) return;
  const cur = roles[ri];
  if (!del) { twEl.textContent = cur.slice(0,++ci); if(ci===cur.length){del=true;setTimeout(tw,1800);return;} }
  else       { twEl.textContent = cur.slice(0,--ci); if(ci===0){del=false;ri=(ri+1)%roles.length;} }
  setTimeout(tw, del?40:70);
}
setTimeout(tw, 2600);

// ── PAGE TITLE ────────────────────────────────────
document.addEventListener('visibilitychange', () => {
  document.title = document.hidden
    ? '> come_back.exe ⚡'
    : 'Trishanth Karthik — Full Stack Developer & AI Builder';
});

// ═══════════════════════════════════════════════════
// MATRIX RAIN CANVAS
// ═══════════════════════════════════════════════════
const matrixCanvas = document.getElementById('matrix-rain');

function initMatrix() {
  if (!matrixCanvas) return;
  const ctx = matrixCanvas.getContext('2d');

  function resize() {
    // Canvas is now fixed full-page — always use window dimensions
    matrixCanvas.width  = window.innerWidth;
    matrixCanvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, {passive:true});

  const CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%^&*<>/|';
  const SIZE  = 13;

  let columns = Math.floor(matrixCanvas.width / SIZE);
  let drops   = Array.from({length: columns}, () => Math.random() * -80);

  window.addEventListener('resize', () => {
    columns = Math.floor(matrixCanvas.width / SIZE);
    drops   = Array.from({length: columns}, () => Math.random() * -80);
  }, {passive:true});

  // Purple & teal palette — more vivid
  const colours = [
    '#c084fc','#c084fc',   // purple (weighted double for dominance)
    '#a855f7','#7c3aed',
    '#22d3ee','#0ea5e9',   // teal/cyan
    '#e879f9',             // pink accent
  ];

  function draw() {
    // Lower alpha = longer trails (more hacker feel)
    ctx.fillStyle = 'rgba(8,8,8,0.04)';
    ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
    ctx.font = `${SIZE}px JetBrains Mono, monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = CHARS[Math.floor(Math.random() * CHARS.length)];
      // Head character is bright white, rest are coloured
      if (Math.random() > 0.95) {
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = 1;
      } else if (Math.random() > 0.7) {
        ctx.fillStyle = '#c084fc';
        ctx.globalAlpha = 0.9;
      } else {
        ctx.fillStyle = colours[Math.floor(Math.random() * colours.length)];
        ctx.globalAlpha = 0.75;
      }
      ctx.fillText(char, i * SIZE, drops[i] * SIZE);
      ctx.globalAlpha = 1;

      if (drops[i] * SIZE > matrixCanvas.height && Math.random() > 0.97) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }
  setInterval(draw, 35);  // faster = 35ms
}

initMatrix();

// ── PHOTO GLITCH EFFECT ───────────────────────────
const photoEl = document.getElementById('profile-photo');
const g1 = document.getElementById('glitch1');
const g2 = document.getElementById('glitch2');

function glitchPhoto() {
  if (!g1 || !g2 || !photoEl) return;
  const imgSrc = photoEl.src;
  g1.style.cssText = `
    background:url(${imgSrc}) no-repeat center top/cover;
    position:absolute;inset:0;opacity:0.5;
    mix-blend-mode:color-dodge;
    filter:hue-rotate(90deg) saturate(4);
    clip-path:inset(${Math.random()*80}% 0 ${Math.random()*10}% 0);
    transform:translateX(${(Math.random()-.5)*8}px);
  `;
  g2.style.cssText = `
    background:url(${imgSrc}) no-repeat center top/cover;
    position:absolute;inset:0;opacity:0.4;
    mix-blend-mode:screen;
    filter:hue-rotate(200deg) saturate(6);
    clip-path:inset(${Math.random()*50+40}% 0 ${Math.random()*20}% 0);
    transform:translateX(${(Math.random()-.5)*-6}px);
  `;
  setTimeout(() => { if(g1) g1.style.cssText='position:absolute;inset:0;opacity:0'; if(g2) g2.style.cssText='position:absolute;inset:0;opacity:0'; }, 80);
}

// Glitch on hover
const photoWrap = document.querySelector('.photo-system');
if (photoWrap) {
  photoWrap.addEventListener('mouseenter', () => {
    const interval = setInterval(glitchPhoto, 200);
    photoWrap.addEventListener('mouseleave', () => clearInterval(interval), {once:true});
  });
}
// Random ambient glitch every few seconds
setInterval(() => { if (Math.random() > .7) glitchPhoto(); }, 3500);

// ═══════════════════════════════════════════════════
// THEME TOGGLE
// ═══════════════════════════════════════════════════
const themeBtn = document.getElementById('theme-toggle');
const ttIcon   = document.getElementById('tt-icon');
const ttLabel  = document.getElementById('tt-label');

function applyTheme(mode) {
  const isL = mode === 'light';
  document.body.classList.toggle('light', isL);
  localStorage.setItem('tk-theme', mode);
  // html background switches between dark and light
  document.documentElement.style.background = isL ? '#f8f8f8' : '#080808';
  if (ttIcon)  ttIcon.textContent  = isL ? '☀️' : '🌙';
  if (ttLabel) ttLabel.textContent = isL ? 'dark' : 'light';
}
applyTheme(localStorage.getItem('tk-theme') || 'dark');

themeBtn?.addEventListener('click', () => applyTheme(document.body.classList.contains('light') ? 'dark' : 'light'));
document.addEventListener('keydown', e => {
  if ((e.key==='t'||e.key==='T') && document.activeElement.tagName !== 'INPUT') {
    applyTheme(document.body.classList.contains('light') ? 'dark' : 'light');
  }
});

// ── RESUME BUTTON ─────────────────────────────────
const resumeBtn = document.getElementById('resume-btn');
if (resumeBtn) {
  resumeBtn.setAttribute('href','resume.pdf');
  resumeBtn.addEventListener('click', async e => {
    try {
      const r = await fetch('resume.pdf', {method:'HEAD'});
      if (!r.ok) throw new Error();
    } catch {
      e.preventDefault();
      showToast('⚠️  Place your resume.pdf in the cse-portfolio folder!');
    }
  });
}

function showToast(msg) {
  const old = document.getElementById('tk-toast');
  if (old) old.remove();
  const t = document.createElement('div');
  t.id = 'tk-toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 4000);
}

// ═══════════════════════════════════════════════════
// TK.AI CHATBOT ENGINE
// Full knowledge base about Trishanth Karthik
// ═══════════════════════════════════════════════════
const TK_KB = {
  // Core identity
  name:        'Trishanth Karthik M',
  nickname:    'Trishanth',
  role:        'Full Stack Developer & AI Builder',
  college:     'KPR Institute of Engineering and Technology, Coimbatore',
  degree:      'Bachelor of Engineering — Computer Science (BE CSE)',
  cgpa:        '7.7 / 10',
  year:        '3rd year (2023–2027)',
  graduation:  '2027',
  location:    'Coimbatore, Tamil Nadu, India',
  email:       'trishanthkarthik.28@gmail.com',
  phone:       '+91-9361647606',
  github:      'https://github.com/Trishanthkarthik',
  linkedin:    'https://www.linkedin.com/in/trishanth-karthik/',
  school:      'Chellammal Matriculation Higher Secondary School — 80%',

  // Skills
  languages:   'JavaScript, Python, C++, Java, C',
  frontend:    'HTML5, CSS3, Responsive Design',
  backend:     'Node.js, Express.js, REST APIs',
  aiTools:     'OpenRouter API, Prompt Engineering, Tesseract.js, PDF-Parse, Multer',
  deployment:  'Render, Vercel, Git, GitHub, VS Code, SQL, IaaS/PaaS/SaaS',

  // Projects
  projects: [
    {
      name:  'AI Exam Question Generator',
      desc:  'Uploads PDFs and images → OCR text extraction via Tesseract.js → LLM processes via OpenRouter API → returns structured exam questions. Full pipeline from upload to AI response.',
      stack: 'Node.js, Express.js, OpenRouter API, Tesseract.js, PDF-Parse, Multer, Render',
      url:   'https://question-generator-ai.onrender.com/',
    },
    {
      name:  'Mini AI Chatbot',
      desc:  'Real-time conversational AI chatbot using OpenRouter API. Features a clean responsive chat UI, error handling, and smooth frontend-to-backend integration.',
      stack: 'JavaScript, Node.js, Express.js, OpenRouter API, deployed on Render',
      url:   'https://mini-ai-chatbot-wnb5.onrender.com/',
    },
    {
      name:  'Expense Tracker Web App',
      desc:  'Full CRUD expense management — add, delete, and track expenses. Responsive UI for personal budget control, deployed on Vercel.',
      stack: 'HTML5, CSS3, JavaScript, LocalStorage, Vercel',
      url:   'https://expense-tracker-nine-zeta-33.vercel.app/',
    },
  ],

  // Internships
  internships: [
    {
      role:    'Full Stack Developer Intern',
      company: 'TechNeurons Consulting Solutions Pvt. Ltd.',
      period:  'June – July 2025',
      desc:    'Built responsive UIs and integrated backend REST APIs in a production environment. Delivered features as part of a cross-functional engineering team.',
    },
    {
      role:    'Cloud Computing Intern',
      company: 'Codec Technologies Pvt. Ltd.',
      period:  'January – February 2025',
      desc:    'Gained practical knowledge of IaaS, PaaS, SaaS cloud models and deployment strategies.',
    },
  ],

  // Certifications
  certifications: [
    'Build & Deploy Apps with Google AI Studio — GUVI (2026)',
    'Career Essentials in Generative AI — Microsoft',
    'Cyber Security — NPTEL, IIT Kanpur',
  ],

  // Availability
  available:    true,
  lookingFor:   'Internships, freelance projects, and meaningful collaborations',
};

// Response patterns
const responses = [
  {
    patterns: ['who are you','introduce','tell me about yourself','about you','yourself'],
    reply: () => `Hi! I'm <b>TK.ai</b> — a bot that knows everything about <b>${TK_KB.name}</b>! 👋<br/><br/>
He's a <b>${TK_KB.role}</b> currently in his ${TK_KB.year} at <b>${TK_KB.college}</b>.<br/><br/>
He builds full-stack web apps and AI-powered tools, has done <b>2 industry internships</b>, and has <b>3 live deployed projects</b>. Want to know more about his skills, projects, or experience?`
  },
  {
    patterns: ['name','what is your name','who is trishanth','trishanth'],
    reply: () => `His name is <b>${TK_KB.name}</b> — a Full Stack Developer & AI Builder from Coimbatore, India. Currently pursuing <b>${TK_KB.degree}</b> at ${TK_KB.college}.`
  },
  {
    patterns: ['skill','what can he do','technologies','tech stack','know','expertise','language'],
    reply: () => `Trishanth's tech stack:<br/><br/>
<b>Languages:</b> ${TK_KB.languages}<br/>
<b>Frontend:</b> ${TK_KB.frontend}<br/>
<b>Backend:</b> ${TK_KB.backend}<br/>
<b>AI & Libraries:</b> ${TK_KB.aiTools}<br/>
<b>Deploy & Tools:</b> ${TK_KB.deployment}`
  },
  {
    patterns: ['project','built','portfolio work','shipped','deployed','show me'],
    reply: () => `He has <b>3 live projects</b>:<br/><br/>${
      TK_KB.projects.map((p,i)=>`<b>${i+1}. ${p.name}</b><br/>${p.desc}<br/><i>Stack: ${p.stack}</i><br/>🔗 <a href="${p.url}" target="_blank">${p.url}</a>`).join('<br/><br/>')
    }`
  },
  {
    patterns: ['question generator','ai exam','exam','ocr','tesseract','pdf'],
    reply: () => { const p=TK_KB.projects[0]; return `<b>${p.name}</b><br/><br/>${p.desc}<br/><br/><b>Stack:</b> ${p.stack}<br/>🔗 <a href="${p.url}" target="_blank">Live Demo</a>`; }
  },
  {
    patterns: ['chatbot','mini ai','chat bot','openrouter'],
    reply: () => { const p=TK_KB.projects[1]; return `<b>${p.name}</b><br/><br/>${p.desc}<br/><br/><b>Stack:</b> ${p.stack}<br/>🔗 <a href="${p.url}" target="_blank">Live Demo</a>`; }
  },
  {
    patterns: ['expense tracker','expense','budget','tracker'],
    reply: () => { const p=TK_KB.projects[2]; return `<b>${p.name}</b><br/><br/>${p.desc}<br/><br/><b>Stack:</b> ${p.stack}<br/>🔗 <a href="${p.url}" target="_blank">Live Demo</a>`; }
  },
  {
    patterns: ['intern','internship','experience','work','company','industry','job','professional'],
    reply: () => `Trishanth has <b>2 professional internships</b>:<br/><br/>${
      TK_KB.internships.map(i=>`<b>💼 ${i.role}</b><br/>${i.company} · ${i.period}<br/>${i.desc}`).join('<br/><br/>')
    }`
  },
  {
    patterns: ['education','college','university','degree','cgpa','grade','kpr','study'],
    reply: () => `<b>Education:</b><br/><br/>
🎓 <b>${TK_KB.degree}</b><br/>${TK_KB.college}<br/>CGPA: <b>${TK_KB.cgpa}</b> · Graduating <b>${TK_KB.graduation}</b><br/><br/>
🏫 <b>Higher Secondary — 80%</b><br/>${TK_KB.school}`
  },
  {
    patterns: ['certif','certificate','guvi','microsoft','nptel','ai studio'],
    reply: () => `Trishanth holds <b>${TK_KB.certifications.length} certifications</b>:<br/><br/>${TK_KB.certifications.map(c=>`✅ ${c}`).join('<br/>')}`
  },
  {
    patterns: ['contact','email','phone','reach','hire','message','linkedin'],
    reply: () => `You can reach Trishanth here:<br/><br/>
📧 <b>Email:</b> <a href="mailto:${TK_KB.email}">${TK_KB.email}</a><br/>
💼 <b>LinkedIn:</b> <a href="${TK_KB.linkedin}" target="_blank">trishanth-karthik</a><br/>
🐙 <b>GitHub:</b> <a href="${TK_KB.github}" target="_blank">Trishanthkarthik</a><br/>
📱 <b>Phone:</b> ${TK_KB.phone}<br/>📍 ${TK_KB.location}`
  },
  {
    patterns: ['github','repository','repo','code'],
    reply: () => `His GitHub profile: <a href="${TK_KB.github}" target="_blank">${TK_KB.github}</a><br/><br/>He has 3 public projects — an AI question generator, a chatbot, and an expense tracker. All deployed live!`
  },
  {
    patterns: ['available','open to work','freelance','opportunity','hire him'],
    reply: () => `Yes! Trishanth is <b>actively open</b> to:<br/><br/>✅ Internships<br/>✅ Freelance projects<br/>✅ Collaborations<br/><br/>Best way to reach him: <a href="mailto:${TK_KB.email}">${TK_KB.email}</a> — he replies within 24 hours.`
  },
  {
    patterns: ['location','where','india','coimbatore','city','from'],
    reply: () => `Trishanth is based in <b>Coimbatore, Tamil Nadu, India 🇮🇳</b>. He's open to remote work and relocation for the right opportunity.`
  },
  {
    patterns: ['node','express','backend','server','api'],
    reply: () => `Trishanth specialises in <b>Node.js + Express.js</b> backends. He's built REST APIs, integrated third-party services like OpenRouter, and deployed backend apps on Render for production use.`
  },
  {
    patterns: ['ai','artificial intelligence','llm','machine learning','openai','gpt'],
    reply: () => `Trishanth actively works with AI tools:<br/><br/>🤖 <b>OpenRouter API</b> — for LLM integration<br/>⚡ <b>Prompt Engineering</b> — designing effective AI prompts<br/>🔍 <b>Tesseract.js</b> — OCR text extraction<br/>🏅 Certified in <b>Google AI Studio</b> (GUVI) & <b>Microsoft Generative AI</b>`
  },
  {
    patterns: ['cloud','render','vercel','deploy','hosting','iaas','paas'],
    reply: () => `Trishanth deploys his projects on:<br/>☁️ <b>Render</b> — for Node.js backend apps<br/>▲ <b>Vercel</b> — for static/frontend apps<br/><br/>He also has formal cloud experience from his internship at <b>Codec Technologies</b> — learning IaaS, PaaS, SaaS.`
  },
  {
    patterns: ['resume','cv','download'],
    reply: () => `You can download Trishanth's resume using the <b>"↓ Resume"</b> button in the hero section. 📄<br/>(Make sure the PDF has been added to the portfolio folder!)`
  },
  {
    patterns: ['hello','hi','hey','hii','good morning','good afternoon','what up'],
    reply: () => `Hey there! 👋 I'm <b>TK.ai</b> — your guide to everything about Trishanth Karthik.<br/><br/>Ask me about his <b>skills</b>, <b>projects</b>, <b>internships</b>, or how to <b>contact him</b>!`
  },
  {
    patterns: ['thank','thanks','awesome','great','cool','nice','perfect'],
    reply: () => `Glad I could help! 🙌 Feel free to ask anything else about Trishanth. You can also directly reach him at <a href="mailto:${TK_KB.email}">${TK_KB.email}</a>`
  },
  {
    patterns: ['bye','goodbye','see you','later','cya'],
    reply: () => `Thanks for stopping by! 🌟 Connect with Trishanth on <a href="${TK_KB.linkedin}" target="_blank">LinkedIn</a> or check his code on <a href="${TK_KB.github}" target="_blank">GitHub</a>. Have a great day!`
  },
];

function getBotResponse(input) {
  const q = input.toLowerCase().trim();
  for (const r of responses) {
    if (r.patterns.some(p => q.includes(p))) return r.reply();
  }
  return `I'm not sure about that one — but I know a lot about Trishanth! Try asking about his <b>skills</b>, <b>projects</b>, <b>internships</b>, <b>education</b>, or how to <b>contact him</b>. 😊`;
}

// ── CHATBOT UI ────────────────────────────────────
const botBtn    = document.getElementById('bot-trigger');
const chatPanel = document.getElementById('chat-panel');
const chatClose = document.getElementById('chat-close');
const chatBody  = document.getElementById('chat-body');
const chatInput = document.getElementById('chat-input');
const chatSend  = document.getElementById('chat-send');
const chatSugs  = document.getElementById('chat-suggestions');

let chatOpen = false;

function toggleChat() {
  chatOpen = !chatOpen;
  chatPanel.classList.toggle('chat-open',  chatOpen);
  chatPanel.classList.toggle('chat-hidden',!chatOpen);
  if (chatOpen) { chatInput?.focus(); if (!chatBody.children.length) sendBot(getBotResponse('hello')); }
}

botBtn?.addEventListener('click', toggleChat);
chatClose?.addEventListener('click', toggleChat);

// Suggestions
chatSugs?.querySelectorAll('.csug').forEach(b => {
  b.addEventListener('click', () => {
    const q = b.dataset.q;
    if (q) { appendMsg(q,'usr'); setTimeout(()=>{ const r=getBotResponse(q); sendBot(r); }, 600); }
  });
});

function appendMsg(text, who) {
  const now = new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
  const div = document.createElement('div');
  div.className = `msg ${who}`;
  div.innerHTML = `
    <div class="msg-bubble">${text}</div>
    <div class="msg-time">${now}</div>
  `;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function sendBot(text) {
  // Show typing indicator
  const typing = document.createElement('div');
  typing.className = 'msg bot';
  typing.innerHTML = `<div class="msg-bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
  chatBody.appendChild(typing);
  chatBody.scrollTop = chatBody.scrollHeight;

  setTimeout(() => {
    typing.remove();
    appendMsg(text, 'bot');
  }, 1000 + Math.random()*600);
}

function handleSend() {
  const val = chatInput.value.trim();
  if (!val) return;
  appendMsg(val, 'usr');
  chatInput.value = '';
  const r = getBotResponse(val);
  setTimeout(() => sendBot(r), 300);
}

chatSend?.addEventListener('click', handleSend);
chatInput?.addEventListener('keydown', e => { if(e.key==='Enter') handleSend(); });

// ── CONSOLE SIGNATURE ─────────────────────────────
console.log('%c⚡ TRISHANTH KARTHIK', 'color:#c084fc;font-family:JetBrains Mono,monospace;font-size:1.4rem;font-weight:700');
console.log('%c  Full Stack Developer · AI Builder · trishanth.os v2.5', 'color:#888;font-family:monospace;font-size:.85rem');
console.log('%c  trishanthkarthik.28@gmail.com | github.com/Trishanthkarthik', 'color:#555;font-family:monospace;font-size:.8rem');
