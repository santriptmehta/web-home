/* ============================================================
   santript.dev — app.js
   Warning: contains jokes. Side effects may include smiling.
   ============================================================ */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function toast(msg, ms = 2600) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), ms);
}

// Big centre-screen banner. kind is 'passed' (yellow "Mission passed") or 'wasted' (red, greys the page).
function banner(title, sub = '', kind = 'passed', ms = 2400) {
  const b = $('#banner');
  $('.b-title', b).textContent = title;
  $('.b-sub', b).textContent = sub;
  b.className = 'show ' + kind;
  clearTimeout(banner._t);
  banner._t = setTimeout(() => (b.className = ''), ms);
}

/* ---------------- DATA ---------------- */
const SKILLS = [
  // [name, icon]. The icon is a file in media/Tools, or an emoji when it has no dot.
  ['Java', 'java.svg'], ['Kotlin', 'kotlin.png'], ['Spring Boot', 'icons8-spring-boot-96.png'], ['Python', 'python.svg'],
  ['C++', 'C++.png'], ['JavaScript', 'javaScript.png'], ['HTML', 'html.png'], ['CSS', 'Css.png'],
  ['Android', 'Android.png'], ['Firebase', 'Firebase.png'], ['MySQL', 'mysql.png'], ['AWS', 'aws.svg'],
  ['GCP', 'google_cloud.png'], ['Git', 'Git.png'], ['Postman', 'postman_api.png'], ['AI / ML', 'ai_ml.png'],
  ['Jupyter', 'jupyter.png'], ['Photoshop', 'photoshop.png'], ['Illustrator', 'illustrator.png'], ['XD', 'XD.png'],
  // AI tools
  ['Kiro', 'kiro.svg'], ['Claude', 'claude.svg'], ['OpenAI', 'openai.svg'], ['Gemini', 'gemini.svg'],
  ['Agents', '🤖'], ['Subagents', '🧩'],
  // The human skills
  ['Farming', '🌾'], ['Tea making', '🍵'], ['Overthinking', '🤔'], ['Badminton', '🏸'], ['Reading', '📚'],
  ['Swimming', '🏊'], ['Curiosity', '🔍'], ['Solving problems', '💡'],
  // Useful ones
  ['Debugging', '🐞'], ['Code review', '👀'], ['Teamwork', '🤝'], ['Writing docs', '📝'],
  // Funny ones
  ['Googling', '🔎'], ['Rubber ducking', '🦆'], ['Naming things', '🏷️'], ['Off and on again', '🔌'], ['Waiting for builds', '⏳'],
];

const PROJECTS = [
  {
    name: 'FinLlama', cat: 'ai', img: 'FinLlama.png', badge: 'WIP 🚧',
    tags: ['Spring Boot', 'Zerodha Kite API', 'Upstox API', 'OpenAI', 'Gemini'],
    desc: 'Smart personal finance and stock analysis. Pulls your holdings from Zerodha and Upstox, reads the latest news, runs sentiment analysis with OpenAI and Gemini, and sends you a short daily report.',
    run: ['> fetching holdings from Zerodha... ✔', '> fetching holdings from Upstox... ✔', '> asking Gemini about the market... 🤔', '> sentiment: cautiously optimistic 📈', '> daily report sent. (Not financial advice!)'],
    repo: 'https://github.com/santriptmehta/',
  },
  {
    name: 'NewsFog', cat: 'android', img: 'Newsfog.png',
    tags: ['Kotlin', 'NewsAPI', 'Retrofit'],
    desc: 'An Android news app built with Kotlin and Retrofit on top of NewsAPI. Clean feed, fast loads, zero fog.',
    run: ['> GET /top-headlines ... 200 OK', '> parsing 20 articles... ✔', '> fog cleared. 🌤️'],
    repo: 'https://github.com/santriptmehta/NewsApp_Assignment',
  },
  {
    name: 'MEME Android', cat: 'android', img: 'meme.jpg',
    tags: ['Kotlin', 'Volley'],
    desc: 'Browse and share memes with NEXT and SHARE buttons. Kotlin + Volley for fast, reliable loading. Peak productivity tool. 😂',
    run: ['> loading meme #42...', '> meme quality: dank', '> shared to 3 friends. productivity: -100%'],
    repo: 'https://github.com/santriptmehta/NewsApp_Assignment',
  },
  {
    name: 'LiveMusic Player', cat: 'android', img: 'musicplayer.png',
    tags: ['Kotlin', 'Firestore', 'ExoPlayer', 'Hilt', 'Coroutines', 'Glide'],
    desc: 'A Spotify-like player that syncs live from Firebase Firestore with real-time listeners. MVVM, Hilt DI, ExoPlayer for playback, Glide for image caching.',
    run: ['> connecting to Firestore... ✔', '> injecting dependencies with Hilt 💉', '> now playing: lofi beats to debug to 🎶'],
    repo: 'https://github.com/santriptmehta/LiveMusicPlayaer',
  },
  {
    name: 'Notes App', cat: 'android', img: 'notes.png',
    tags: ['Kotlin', 'FirebaseAuth', 'Firebase DB'],
    desc: 'Notes saved to Firebase, with Firebase Auth and Google sign-in. Your notes follow you, not your phone.',
    run: ['> signing in with Google... ✔', '> syncing 7 notes ☁️', '> note #7: "buy more tea"'],
    repo: 'https://github.com/santriptmehta/',
  },
  {
    name: 'YouTube Ads Skipper', cat: 'web', img: 'Ads_blocker.png',
    tags: ['Chrome Extension', 'JavaScript', 'JSON'],
    desc: 'A Chrome extension that spots the YouTube "Skip" button the moment it appears and clicks it for you. Saves seconds. Saves sanity.',
    run: ['> watching DOM for .skip-button 👀', '> found it!', '> click() → ad skipped in 0.2s ⚡'],
    repo: 'https://github.com/santriptmehta/Ads_Blocker_Chrome_extension',
  },
  {
    name: 'This Portfolio v1', cat: 'web', img: 'todo.png',
    tags: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    desc: 'My first portfolio, built to really learn CSS and how JavaScript works. You are looking at v2. 😉',
    run: ['> npm run nostalgia', '> loading v1... it had clouds ☁️☁️☁️', '> upgraded to v2 ✔'],
    repo: 'https://github.com/santriptmehta/web-home',
  },
];

const JOKES = [
  'Why do programmers prefer dark mode? Because light attracts bugs. 🐞',
  'There are 10 kinds of people: those who know binary and those who don\'t.',
  'A SQL query walks into a bar, walks up to two tables and asks: "Can I join you?"',
  '"It works on my machine." — Then we\'ll ship your machine. 📦',
  'I would tell you a UDP joke, but you might not get it.',
  'Why did the developer go broke? He used up all his cache. 💸',
  '!false — it\'s funny because it\'s true.',
  'A QA engineer walks into a bar. Orders 1 beer. Orders 0 beers. Orders -1 beers. Orders a lizard.',
  'I asked my agent to overthink. It finished in 0.2 ms. Amateur.',
  'My subagents have subagents. It is turtles all the way down. 🐢',
  'AI can write the code. AI cannot decide where to eat lunch.',
  'Tea + coffee walk into a mug. The agent threw a TypeError. I drank it.',
  'Debugging: being the detective in a crime movie where you are also the murderer. 🕵️',
];

/* ---------------- MUSIC ---------------- */
// Music is on by default and fades in slowly. The top-bar button mutes it and remembers the choice.
// It plays media/song.mp3 when that file exists: your own copy of the song. This repo does not ship one.
// Without the file it plays the song through YouTube's own player. The player is kept off screen,
// so only the sound is there. YouTube's rules for embedded players ask for a visible player.
// YouTube refuses music when the page address is a bare number such as 127.0.0.1.
// It plays from http://localhost:8080 and from a real site address.
// Browsers block sound until the visitor's first click or key press. The page asks for nothing:
// it tries at once, and if the browser says no, it tries again quietly on that first touch.
const MUSIC = (function music() {
  const FILE = 'media/song.mp3';
  const VIDEO = 'vUw0fWWWP1Y'; // Justice - Flower In A Hurricane, the audio upload on the Justice channel
  const VOLUME = 0.6, FADE_IN_MS = 8000, FADE_OUT_MS = 600;
  const START_AT = 60; // seconds into the song where it starts playing
  const btn = $('#music-btn');
  let backend = null, started = false, playing = false;
  let muted = localStorage.getItem('music') === 'off';

  function show() {
    btn.textContent = muted ? '🔇' : '🔊';
    btn.title = muted ? 'Turn the music on' : 'Mute the music';
    btn.classList.toggle('playing', playing && !muted);
  }
  const setPlaying = (p) => { playing = p; if (p) started = true; show(); };
  const start = () => { if (!muted && backend) backend.start(); };

  // The song file: real volume, so it can fade in and out.
  function localFile() {
    const a = new Audio(FILE);
    a.preload = 'auto';
    a.volume = 0;
    a.currentTime = START_AT;
    let timer = null;
    function fadeTo(target, ms, then) {
      clearInterval(timer);
      const from = a.volume, t0 = Date.now();
      timer = setInterval(() => {
        const k = Math.min(1, (Date.now() - t0) / ms);
        a.volume = from + (target - from) * k;
        if (k === 1) { clearInterval(timer); if (then) then(); }
      }, 100);
    }
    a.addEventListener('playing', () => setPlaying(true));
    a.addEventListener('pause', () => setPlaying(false));
    return {
      start() {
        if (!a.paused) return fadeTo(VOLUME, FADE_IN_MS); // it was fading out: turn it back up
        clearInterval(timer);
        a.volume = 0;
        const p = a.play();
        // A rejected play() means the browser still blocks sound. The next touch tries again.
        if (p) p.then(() => fadeTo(VOLUME, FADE_IN_MS)).catch(() => {});
      },
      pause() { fadeTo(0, FADE_OUT_MS, () => a.pause()); },
    };
  }

  // YouTube's own player. It has a volume control, so the song fades in and out here too.
  function youtube() {
    let player = null, ready = false, timer = null, vol = 0;
    function fadeTo(target, ms, then) {
      clearInterval(timer);
      const from = vol, t0 = Date.now();
      timer = setInterval(() => {
        const k = Math.min(1, (Date.now() - t0) / ms);
        vol = from + (target - from) * k;
        player.setVolume(Math.round(vol * 100));
        if (k === 1) { clearInterval(timer); if (then) then(); }
      }, 100);
    }
    window.onYouTubeIframeAPIReady = () => {
      player = new YT.Player('yt-player', {
        width: 300, height: 200, videoId: VIDEO,
        playerVars: { playsinline: 1, rel: 0, start: START_AT },
        events: {
          onReady: () => { ready = true; start(); },
          onStateChange: (e) => {
            const on = e.data === YT.PlayerState.PLAYING;
            if (on && !playing) fadeTo(VOLUME, FADE_IN_MS);
            setPlaying(on);
          },
          onError: () => toast(/^[\d.]+$|:/.test(location.hostname)
            ? `🎵 YouTube blocks music on number addresses. Open http://localhost:${location.port} instead.`
            : '🎵 YouTube would not play the song here.', 6000),
        },
      });
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.async = true;
    document.head.appendChild(s);
    return {
      start() {
        if (!ready) return;
        if (playing) return fadeTo(VOLUME, FADE_IN_MS); // it was fading out: turn it back up
        clearInterval(timer);
        vol = 0;
        player.unMute();
        player.setVolume(0);
        player.playVideo(); // ignored by the browser until the visitor's first click or key press
      },
      pause() { if (ready) fadeTo(0, FADE_OUT_MS, () => player.pauseVideo()); },
    };
  }

  function setMuted(m) {
    muted = m;
    localStorage.setItem('music', m ? 'off' : 'on');
    if (m && backend) backend.pause();
    show();
    start();
  }

  // Pick the song file when it is there, else YouTube. Then try to play straight away.
  fetch(FILE, { method: 'HEAD' })
    .then((r) => r.ok && /^audio\//.test(r.headers.get('content-type') || ''))
    .catch(() => false)
    .then((hasFile) => { backend = hasFile ? localFile() : youtube(); show(); start(); });

  // No prompt. If the browser blocked the first try, the first click or key press starts the song.
  const touches = ['click', 'keydown', 'touchend'];
  const firstTouch = (e) => {
    if (started) return touches.forEach((n) => removeEventListener(n, firstTouch, true));
    if (e.target instanceof Element && e.target.closest('#music-btn')) return;
    start();
  };
  touches.forEach((n) => addEventListener(n, firstTouch, true));

  btn.onclick = () => setMuted(!muted);
  show();
  return { setMuted, isMuted: () => muted };
})();

/* ---------------- BOOT ---------------- */
(function boot() {
  const lines = [
    '[  OK  ] Loading story mode ...',
    '[  OK  ] Brewing chai at the safehouse 🍵',
    '[  OK  ] Calling the crew: 4 agents, 8 subagents 🤖',
    '[ WARN ] Coffee found in the tea. Boss needed.',
    '[  OK  ] Starting overthink-daemon',
    '[ WARN ] 3 bugs on the loose. Wanted level rising ★★★☆☆',
    '[  OK  ] Compiling personality.kt',
    '[  OK  ] Tuning the radio: Justice - Flower In A Hurricane 🎵',
    '[  OK  ] Mission ready: Hire Santript',
    '',
    'Welcome to the portfolio. Drive safe. 🌴',
  ];
  const log = $('#boot-log');
  const box = $('#boot');
  let i = 0;
  const finish = () => { box.classList.add('done'); setTimeout(() => box.remove(), 700); };
  if (sessionStorage.getItem('booted5') || reduced) return finish();
  sessionStorage.setItem('booted5', '1');
  const bar = $('#boot-bar i');
  const tick = () => {
    if (i >= lines.length) return setTimeout(finish, 500); // enters by itself, no click needed
    log.textContent += lines[i++] + '\n';
    bar.style.width = (i / lines.length) * 100 + '%';
    setTimeout(tick, 180 + Math.random() * 160);
  };
  tick();
  $('#skip-boot').onclick = finish;
})();

/* ---------------- TYPER ---------------- */
(function typer() {
  const roles = ['Software Engineer @ Amazon', 'Backend Developer', 'Android Dev', 'Automation Nerd', 'Professional Bug Squasher', 'Agent Orchestrator', 'Manager of Subagents', 'Professional Overthinker', 'Tea → Code Compiler'];
  const el = $('#typer');
  let r = 0, c = 0, del = false;
  (function loop() {
    const word = roles[r];
    el.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(loop, 1400); }
    if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
    c += del ? -1 : 1;
    setTimeout(loop, del ? 40 : 85);
  })();
})();

/* ---------------- THEME ---------------- */
(function theme() {
  const btn = $('#theme-btn');
  const root = document.documentElement;
  const set = (t) => { root.dataset.theme = t; btn.textContent = t === 'dark' ? '🌙' : '☀️'; localStorage.setItem('theme', t); };
  set(localStorage.getItem('theme') || 'dark');
  btn.onclick = () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    set(next);
    toast(next === 'light' ? '☀️ Light mode on. Careful, it attracts bugs!' : '🌙 Welcome back to the dark side.');
    if (next === 'light') for (let k = 0; k < 3; k++) setTimeout(spawnBug, k * 300);
  };
})();

/* ---------------- TEA COUNTER ---------------- */
(function tea() {
  const el = $('#tea');
  const bar = $('#tea-bar i');
  const hour = new Date().getHours();
  let cups = Math.max(1, Math.min(9, Math.floor(hour / 3)));
  el.textContent = cups;
  bar.style.width = Math.min(100, cups * 12) + '%';
  el.parentElement.style.cursor = 'pointer';
  el.parentElement.title = 'Click to refill';
  el.parentElement.onclick = () => {
    cups++;
    el.textContent = cups;
    bar.style.width = Math.min(100, cups * 12) + '%';
    toast(cups > 8 ? '⚠️ Too much chai. Now overthinking the overthinking.' : '🍵 +1 tea. Overthinking +10%');
  };
})();

/* ---------------- HERO TILT + AVATAR ---------------- */
(function tilt() {
  const card = $('#tilt');
  if (reduced) return;
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });
  card.addEventListener('mouseleave', () => (card.style.transform = ''));
  const av = $('#avatar');
  const lines = ['Hey! That tickles 😆', 'Stop poking prod! 🔥', 'git commit -m "got clicked"', 'Have you tried turning it off and on again?', '404: personal space not found'];
  let n = 0;
  av.onclick = () => {
    av.classList.remove('spin'); void av.offsetWidth; av.classList.add('spin');
    toast(lines[n++ % lines.length]);
  };
  $('#hire-btn').onclick = () => {
    banner('Mission passed', 'Hire Santript  ·  Respect +100', 'passed', 1600);
    setTimeout(() => window.open('https://www.linkedin.com/in/santriptmehta/', '_blank', 'noopener'), 900);
  };
})();

/* ---------------- GIT LOG ---------------- */
$$('.commit').forEach((c) => {
  if (c.dataset.open) c.classList.add('open');
  c.onclick = () => c.classList.toggle('open');
});

/* ---------------- SKILL PIT (tiny physics) ---------------- */
(function skillPit() {
  const pit = $('#skill-pit');
  const bodies = SKILLS.map(([name, icon]) => {
    const el = document.createElement('div');
    el.className = 'skill';
    const pic = !icon ? '' : icon.includes('.') ? `<img src="media/Tools/${icon}" alt="">` : `<span class="emo">${icon}</span>`;
    el.innerHTML = pic + esc(name);
    pit.appendChild(el);
    return { el, x: Math.random() * 600, y: Math.random() * 120, vx: (Math.random() - 0.5) * 6, vy: 0, w: 0, h: 0, drag: false };
  });
  const G = 0.5, BOUNCE = 0.6, FRICTION = 0.99;
  let W = pit.clientWidth, H = pit.clientHeight;
  addEventListener('resize', () => { W = pit.clientWidth; H = pit.clientHeight; });
  bodies.forEach((b) => { b.w = b.el.offsetWidth; b.h = b.el.offsetHeight; b.x = Math.random() * (W - b.w); });

  let held = null, lx = 0, ly = 0;
  const pos = (e) => { const r = pit.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  bodies.forEach((b) => {
    b.el.addEventListener('pointerdown', (e) => {
      held = b; b.drag = true; [lx, ly] = pos(e); b.el.setPointerCapture(e.pointerId);
    });
    b.el.addEventListener('pointermove', (e) => {
      if (held !== b) return;
      const [x, y] = pos(e);
      b.vx = x - lx; b.vy = y - ly; b.x += b.vx; b.y += b.vy; lx = x; ly = y;
    });
    // pointercancel fires on a phone when the swipe turns into a page scroll: let the chip go.
    const drop = () => { if (held === b) { b.drag = false; held = null; } };
    b.el.addEventListener('pointerup', drop);
    b.el.addEventListener('pointercancel', drop);
  });

  // Shake the pit on double click
  pit.addEventListener('dblclick', () => { bodies.forEach((b) => { b.vy = -12 - Math.random() * 8; b.vx = (Math.random() - 0.5) * 20; }); toast('🌪️ Stack overflow!'); });

  let visible = false;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(pit);
  (function step() {
    if (visible) {
      for (const b of bodies) {
        if (!b.drag) {
          b.vy += G; b.vx *= FRICTION; b.x += b.vx; b.y += b.vy;
          if (b.y + b.h > H) { b.y = H - b.h; b.vy *= -BOUNCE; b.vx *= 0.9; }
          if (b.y < 0) { b.y = 0; b.vy *= -BOUNCE; }
          if (b.x < 0) { b.x = 0; b.vx *= -BOUNCE; }
          if (b.x + b.w > W) { b.x = W - b.w; b.vx *= -BOUNCE; }
        }
      }
      // Push overlapping chips apart so they stack. Several passes per frame, each ending with a clamp
      // to the pit, so a full pit settles into a readable pile and not chips lying on top of each other.
      for (let pass = 0; pass < 6; pass++) {
        for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i], c = bodies[j];
          const ox = Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x);
          const oy = Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y);
          if (ox > 0 && oy > 0) {
            if (oy < ox) {
              const s = a.y < c.y ? -1 : 1;
              if (!a.drag) a.y += s * oy / 2; if (!c.drag) c.y -= s * oy / 2;
              const v = (a.vy + c.vy) / 2; if (!a.drag) a.vy = v; if (!c.drag) c.vy = v;
            } else {
              const s = a.x < c.x ? -1 : 1;
              if (!a.drag) a.x += s * ox / 2; if (!c.drag) c.x -= s * ox / 2;
            }
          }
        }
        for (const b of bodies) {
          if (b.drag) continue;
          b.x = Math.max(0, Math.min(W - b.w, b.x));
          b.y = Math.max(0, Math.min(H - b.h, b.y));
        }
      }
      for (const b of bodies) b.el.style.transform = `translate(${b.x}px, ${b.y}px)`;
    }
    requestAnimationFrame(step);
  })();
})();

/* ---------------- PROJECTS ---------------- */
(function projects() {
  const grid = $('#project-grid');
  PROJECTS.forEach((p, i) => {
    const el = document.createElement('article');
    el.className = 'proj reveal';
    el.dataset.cat = p.cat;
    el.innerHTML = `
      <div class="proj-img" style="background-image:url('media/Project/${p.img}')">${p.badge ? `<span class="badge">${p.badge}</span>` : ''}</div>
      <div class="proj-body">
        <h3>${esc(p.name)}</h3>
        <div class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
        <p>${esc(p.desc)}</p>
        <div class="run-out" id="run-${i}"></div>
        <div class="proj-actions">
          <button class="btn small run">▶ Run</button>
          <a class="btn small" href="${p.repo}" target="_blank" rel="noopener">⌥ GitHub</a>
        </div>
      </div>`;
    grid.appendChild(el);
    $('.run', el).onclick = () => {
      const out = $(`#run-${i}`, el);
      out.textContent = '';
      out.classList.add('show');
      p.run.forEach((line, k) => setTimeout(() => (out.textContent += line + '\n'), k * 450));
    };
  });
  $$('.chip').forEach((chip) => (chip.onclick = () => {
    $$('.chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    const f = chip.dataset.f;
    $$('.proj').forEach((p) => p.classList.toggle('hide', f !== 'all' && p.dataset.cat !== f));
  }));
})();

/* ---------------- AGENTS (assign tasks to agents and subagents) ---------------- */
const AG = (function agents() {
  const AGENTS = [
    { emo: '🤖', name: 'CodeBot', role: 'writes the code', subs: ['lint-sub', 'import-sorter'], done: 'Code written. 0 comments. Bold.' },
    { emo: '🧐', name: 'ReviewBot', role: 'nitpicks the code', subs: ['nit-finder', 'LGTM-stamper'], done: 'Left 47 nits. Then LGTM.' },
    { emo: '🧪', name: 'TestBot', role: 'breaks the code', subs: ['flaky-retryer', 'mock-maker'], done: 'All green. Mocked everything.' },
    { emo: '📝', name: 'DocBot', role: 'explains the code', subs: ['typo-hunter', 'emoji-adder'], done: 'Docs done. Nobody will read them.' },
  ];
  // "hard" tasks are the ones AI can't do. Agents fail them and escalate to the human.
  const STARTERS = [
    { t: 'Fix a flaky test' },
    { t: 'Write 200 unit tests' },
    { t: 'Review a 2,000-line CR' },
    { t: 'Update the README' },
    { t: 'Overthink a simple decision', hard: {
      fail: 'Decided in 0.2 ms. Cannot overthink.',
      think: ['What if both options are wrong?', 'What would future me say?', 'Making a pros and cons list…', 'Now a list of the lists…'],
      win: 'Picked option A. Same as 3 hours ago.' } },
    { t: 'Mix tea with coffee', hard: {
      fail: 'TypeError: Tea is not assignable to Coffee.',
      think: ['Tea first? Or coffee first?', 'What ratio? 7:3? Asking for science.', 'Is this even legal?', 'Sip… hmm. Sip again.'],
      win: 'Shipped Yuenyeung: tea + coffee. It is real!' } },
    { t: 'Name a variable', hard: {
      fail: 'Named it data2_final_v3. Rejected.',
      think: ['temp? No.', 'thing? No…', 'userDataManagerHelperUtil?', 'Asking the tea for advice.'],
      win: 'Named it x. Ship it.' } },
  ];
  const GENERIC_HARD = {
    fail: 'Too human. No training data.',
    think: ['Hmm.', 'But what if…', 'One more cup of tea.', 'Okay, maybe…'],
    win: 'Solved. With tea, not tokens.',
  };

  const list = $('#task-list'), row = $('#agent-row'), human = $('#human'), hlog = $('#human-log');
  let uid = 0, sel = null, hinted = false, agDone = 0, huDone = 0, teaUsed = 0;
  const mk = (s) => ({ id: ++uid, t: s.t, hard: s.hard || null });
  let tasks = STARTERS.map(mk);

  function render() {
    list.innerHTML = '';
    if (!tasks.length) {
      const d = document.createElement('div');
      d.className = 'empty';
      d.textContent = 'Mission board is clear. 🎉';
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn small'; b.textContent = '↻ New missions';
      b.onclick = () => { tasks = STARTERS.map(mk); render(); };
      list.append(d, b);
      return;
    }
    tasks.forEach((task) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'task' + (task.hard ? ' hard' : '') + (task.id === sel ? ' sel' : '');
      b.textContent = task.t;
      b.draggable = true;
      b.onclick = () => {
        sel = sel === task.id ? null : task.id;
        render();
        if (sel !== null && !hinted) { hinted = true; toast('Now click an agent 👉'); }
      };
      b.ondragstart = (e) => e.dataTransfer.setData('text/plain', String(task.id));
      list.appendChild(b);
    });
  }

  function dropZone(el, fn) {
    el.addEventListener('dragover', (e) => { e.preventDefault(); el.classList.add('over'); });
    el.addEventListener('dragleave', () => el.classList.remove('over'));
    el.addEventListener('drop', (e) => { e.preventDefault(); el.classList.remove('over'); fn(Number(e.dataTransfer.getData('text/plain'))); });
  }

  // The human works one hard task at a time. The rest wait in a queue.
  const hq = [];
  let hBusy = false;
  function humanSolve(task) { hq.push(task); if (!hBusy) nextHuman(); }
  function nextHuman() {
    const task = hq.shift();
    if (!task) { hBusy = false; human.classList.remove('thinking'); return; }
    hBusy = true;
    human.classList.add('thinking');
    const lines = [`"${task.t}"? Finally, a real problem.`, ...task.hard.think];
    lines.forEach((l, k) => setTimeout(() => (hlog.textContent = '🤔 ' + l), k * 1100));
    setTimeout(() => {
      hlog.textContent = '✔ ' + task.hard.win;
      $('#hu-done').textContent = ++huDone;
      $('#tea-used').textContent = ++teaUsed;
      banner('Mission passed', task.hard.win + '  ·  Respect +');
      setTimeout(nextHuman, 1500);
    }, lines.length * 1100);
  }

  function take(id) {
    const i = tasks.findIndex((t) => t.id === id);
    return i < 0 ? null : tasks.splice(i, 1)[0];
  }

  function assign(id, a) {
    if (!tasks.some((t) => t.id === id)) return false;
    if (a.busy) { toast(`${a.name} is busy. Even agents have a queue.`); return false; }
    const task = take(id);
    sel = null;
    render();
    a.busy = true;
    const el = a.el, bar = $('.ag-bar i', el), log = $('.ag-log', el), subs = $('.ag-subs', el), title = $('.ag-task', el);
    el.classList.remove('fail');
    el.classList.add('busy');
    title.textContent = '▶ ' + task.t;
    subs.innerHTML = '';
    bar.style.width = '0';
    const steps = [
      ['Reading the task…', 15],
      [`Spawning ${a.subs[0]}…`, 35, a.subs[0]],
      [`Spawning ${a.subs[1]}…`, 55, a.subs[1]],
      ['Subagents arguing…', 80],
    ];
    steps.forEach(([msg, pct, sub], k) => setTimeout(() => {
      log.textContent = msg;
      bar.style.width = pct + '%';
      if (sub) { const s = document.createElement('span'); s.className = 'sub-bot'; s.textContent = '↳ ' + sub; subs.appendChild(s); }
    }, 300 + k * 700));
    setTimeout(() => {
      if (task.hard) {
        el.classList.add('fail');
        log.textContent = '✖ ' + task.hard.fail;
        title.textContent = '↑ sent to the boss';
        toast(`💀 ${a.name} got wasted. Calling the boss.`);
        humanSolve(task);
      } else {
        bar.style.width = '100%';
        log.textContent = '✔ ' + a.done;
        $('#ag-done').textContent = ++agDone;
      }
      setTimeout(() => {
        a.busy = false;
        el.classList.remove('busy', 'fail');
        title.textContent = 'idle 💤';
        subs.innerHTML = '';
        bar.style.width = '0';
      }, 2200);
    }, 300 + steps.length * 700);
    return true;
  }

  function toHuman(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    if (!task.hard) { toast('Santript delegates that one. That is what agents are for. 😎'); return; }
    take(id);
    sel = null;
    render();
    humanSolve(task);
  }

  function add(text) {
    const t = String(text).trim().slice(0, 40);
    if (!t) return null;
    if (tasks.length >= 10) { toast('Backlog full. Even Jira has limits.'); return null; }
    const hard = /overthink|coffee|\btea\b|chai|naming|estimate|decide/i.test(t) ? GENERIC_HARD : null;
    const task = { id: ++uid, t, hard };
    tasks.push(task);
    render();
    return task;
  }

  function auto() {
    let n = 0;
    AGENTS.forEach((a) => { if (!a.busy && tasks.length && assign(tasks[0].id, a)) n++; });
    if (!n) toast(tasks.length ? 'All agents are busy. Sip tea and wait. 🍵' : 'Nothing to assign. Add a task!');
  }

  AGENTS.forEach((a) => {
    const el = document.createElement('div');
    el.className = 'agent';
    el.innerHTML = `<div class="ag-top"><span class="emo">${a.emo}</span><div><b>${esc(a.name)}</b><small>${esc(a.role)}</small></div></div>
      <div class="ag-task">idle 💤</div><div class="ag-bar"><i></i></div><div class="ag-subs"></div><div class="ag-log"></div>`;
    row.appendChild(el);
    a.el = el;
    a.busy = false;
    el.onclick = () => (sel !== null ? assign(sel, a) : toast(`${a.name} is waiting. Pick a task first.`));
    dropZone(el, (id) => assign(id, a));
  });
  human.onclick = () => (sel !== null ? toHuman(sel) : toast('Santript is sipping tea. Give the tasks to the agents!'));
  dropZone(human, toHuman);
  $('#task-form').addEventListener('submit', (e) => { e.preventDefault(); const inp = $('#task-in'); add(inp.value); inp.value = ''; });
  $('#auto-assign').onclick = auto;
  render();

  return {
    status: () => AGENTS.map((a) => `${a.emo} ${a.name.padEnd(10)} ${a.busy ? 'busy' : 'idle'}   subagents: ${a.subs.join(', ')}`),
    // Used by the terminal's "assign" command. Returns who got the task, or null when the backlog is full.
    assignText(text) {
      const task = add(text);
      if (!task) return null;
      const free = AGENTS.find((a) => !a.busy);
      if (!free) return 'the backlog (all agents are busy)';
      assign(task.id, free);
      return free.name;
    },
  };
})();

/* ---------------- TERMINAL ---------------- */
(function terminal() {
  const out = $('#term-out');
  const input = $('#term-in');
  const history = [];
  let hi = 0;
  const print = (html, cls = '') => { const d = document.createElement('div'); if (cls) d.className = cls; d.innerHTML = html; out.appendChild(d); out.scrollTop = out.scrollHeight; };

  const CMDS = {
    help: () => print(
`<span class="info">Available commands:</span>
  whoami        who is this guy?
  experience    git log of my career
  projects      list my projects
  skills        what I can do
  contact       how to reach me
  resume        open my resume
  joke          random dev joke
  agents        list my agents 🤖
  assign &lt;task&gt; give an agent a task
  tea           brew a cup 🍵
  mix           tea + coffee (danger)
  overthink     the thing AI can't do
  cheats        cheat codes 🎮
  bugs          release the bugs 🐞
  matrix        follow the white rabbit
  theme         toggle light/dark
  clear         clear the screen
  <span class="warn">and a few secret ones... 🤫</span>`),
    whoami: () => print('Santript Mehta. Software Engineer @ Amazon.\nB.Tech CSE from CUSAT. Backend, Android, automation.\nLoves reading 📚 and badminton 🏸.'),
    experience: () => print(
`<span class="warn">a1b2c3d</span> (HEAD -> main) SDE @ Amazon            Sep 2025 – now
<span class="warn">9f8e7d6</span> Software Engineer @ CGI             Sep 2023 – Aug 2025
<span class="warn">5c4b3a2</span> Tech Team Manager @ Mithila Heritage
<span class="warn">1a0b9c8</span> Tech Member @ SEDS/IRES CUSAT
<span class="warn">0000000</span> Initial commit: Hello, World!`),
    projects: () => print(PROJECTS.map((p) => `📁 <span class="info">${esc(p.name).padEnd(22)}</span> ${esc(p.tags.slice(0, 3).join(', '))}`).join('\n')),
    skills: () => print('{\n' + SKILLS.map(([s]) => `  "${esc(s)}": true`).join(',\n') + ',\n  "giving up": <span class="err">false</span>\n}'),
    contact: () => print('LinkedIn  → <a href="https://www.linkedin.com/in/santriptmehta/" target="_blank" rel="noopener">linkedin.com/in/santriptmehta</a>\nGitHub    → <a href="https://github.com/santriptmehta" target="_blank" rel="noopener">github.com/santriptmehta</a>\nTwitter   → <a href="https://twitter.com/santriptmehta" target="_blank" rel="noopener">@santriptmehta</a>'),
    resume: () => { print('<span class="ok">Opening resume.pdf ...</span>'); window.open('https://drive.google.com/file/d/15v4RLA3NLPB5BwJ_zF2w8hc4GsY-wbCn/view?usp=sharing', '_blank', 'noopener'); },
    joke: () => print(JOKES[Math.floor(Math.random() * JOKES.length)], 'warn'),
    cheats: () => print('<span class="info">Cheat codes:</span>\n  hesoyam   full tea, full health\n  wanted    five stars of bugs\n  radio     radio on / off\n  wasted    you know what it does'),
    hesoyam: () => { print('CHEAT ACTIVATED: full tea, full health. 🍵', 'ok'); toast('🍵 Cheat activated'); },
    wanted: () => { for (let k = 0; k < 5; k++) setTimeout(spawnBug, k * 150); print('★★★★★ Five bugs are after you. Squash them!', 'err'); },
    radio: () => { MUSIC.setMuted(!MUSIC.isMuted()); print(MUSIC.isMuted() ? '📻 Radio off.' : '📻 Radio on: Justice - Flower In A Hurricane.', 'info'); },
    wasted: () => banner('Wasted', 'It was a merge conflict', 'wasted'),
    tea: () => { print('Brewing 🍵 ...'); setTimeout(() => print('<span class="ok">🍵 Tea ready. Bugs fixed: +1</span>'), 900); },
    chai: () => CMDS.tea(),
    coffee: () => print('☕ Wrong drink. This shop runs on tea. Try <span class="info">tea</span> or <span class="info">mix</span>.', 'warn'),
    mix: () => {
      print('🤖 CodeBot: mixing tea with coffee...');
      setTimeout(() => print('✖ TypeError: Tea is not assignable to Coffee.', 'err'), 700);
      setTimeout(() => print('↑ Escalated to human.', 'warn'), 1400);
      setTimeout(() => print('✔ Santript: 🍵 + ☕ = Yuenyeung. Shipped.', 'ok'), 2400);
    },
    overthink: () => ['What if this command is wrong?', 'What if "help" was the better choice?', 'What would future me type?', '✔ Done overthinking. Nothing changed. Tea time. 🍵']
      .forEach((l, k) => setTimeout(() => print(l, k === 3 ? 'ok' : 'info'), k * 800)),
    agents: () => print(esc(AG.status().join('\n'))),
    assign: (args) => {
      if (!args) return print('usage: assign &lt;task&gt;   e.g. assign fix the build', 'warn');
      const who = AG.assignText(args);
      if (!who) return print('Backlog full. Even Jira has limits.', 'err');
      print(`<span class="ok">✔ "${esc(args.slice(0, 40))}" → ${esc(who)}.</span> Watch the agents section. 👆`);
    },
    bugs: () => { for (let k = 0; k < 6; k++) setTimeout(spawnBug, k * 200); print('<span class="err">🐞 Oops. Bugs released. Click them to squash!</span>'); },
    matrix: () => { matrix(); print('<span class="ok">Wake up, Neo...</span>'); },
    theme: () => $('#theme-btn').click(),
    clear: () => (out.innerHTML = ''),
    ls: () => print('about.md  experience/  projects/  skills.json  <span class="info">secrets/</span>'),
    'ls secrets': () => print('Nice try. 🔒', 'err'),
    'cd secrets': () => print('Permission denied. Try sudo? 😏', 'err'),
    pwd: () => print('/home/santript/portfolio'),
    date: () => print(new Date().toString()),
    echo: (args) => print(esc(args)),
    exit: () => print('There is no escape. Only <span class="info">clear</span>. 😈'),
    vim: () => print('You are now stuck in vim forever. Just kidding. Type :q! 😅', 'warn'),
    ':q!': () => print('Phew. You escaped vim. Achievement unlocked 🏆', 'ok'),
    'sudo hire-me': () => {
      print('[sudo] password for guest: ********');
      setTimeout(() => { print('<span class="ok">✔ Access granted. Excellent taste in engineers.</span>\nRedirecting to LinkedIn...'); banner('Mission passed', 'Hire Santript  ·  Respect +100', 'passed', 1000); }, 800);
      setTimeout(() => window.open('https://www.linkedin.com/in/santriptmehta/', '_blank', 'noopener'), 1800);
    },
    sudo: () => print('guest is not in the sudoers file. This incident will be reported. 🚨', 'err'),
    'rm -rf /': () => { print('<span class="err">Deleting everything...</span>'); banner('Wasted', 'You deleted prod', 'wasted', 1800); document.body.style.transition = 'transform 1s'; document.body.style.transform = 'rotate(180deg)'; setTimeout(() => { document.body.style.transform = ''; print('<span class="ok">Just kidding. Prod is safe. 😅</span>'); }, 1800); },
    'git push --force': () => print('😱 Whoa there! Not on main, buddy.', 'err'),
    hello: () => print('Hello, human! 👋'), hi: () => CMDS.hello(),
  };

  print('<span class="ok">Welcome to santript-sh v2.0</span> — type <span class="info">help</span> to see commands.');

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') { if (hi > 0) input.value = history[--hi]; e.preventDefault(); return; }
    if (e.key === 'ArrowDown') { input.value = hi < history.length - 1 ? history[++hi] : (hi = history.length, ''); return; }
    if (e.key === 'Tab') {
      e.preventDefault();
      const m = Object.keys(CMDS).filter((k) => k.startsWith(input.value));
      if (m.length === 1) input.value = m[0];
      else if (m.length) print(m.join('  '), 'info');
      return;
    }
    if (e.key !== 'Enter') return;
    const raw = input.value.trim();
    input.value = '';
    print(`<span class="prompt">guest@santript:~$</span> ${esc(raw)}`);
    if (!raw) return;
    history.push(raw); hi = history.length;
    const lower = raw.toLowerCase();
    if (CMDS[lower]) return CMDS[lower]();
    const [cmd, ...rest] = raw.split(' ');
    if (CMDS[cmd.toLowerCase()]) return CMDS[cmd.toLowerCase()](rest.join(' '));
    print(`command not found: ${esc(cmd)}. Did you mean <span class="info">help</span>? 🤔`, 'err');
  });
  $('#term').addEventListener('click', () => input.focus());
})();

/* ---------------- BUG GAME ---------------- */
let squashed = 0;
function spawnBug() {
  const layer = $('#bug-layer');
  const b = document.createElement('span');
  b.className = 'bug';
  b.textContent = ['🐞', '🐛', '🪲', '🦗'][Math.floor(Math.random() * 4)];
  b.style.left = Math.random() * (innerWidth - 40) + 'px';
  b.style.top = Math.random() * (innerHeight - 40) + 'px';
  layer.appendChild(b);
  const wander = setInterval(() => {
    b.style.left = Math.random() * (innerWidth - 40) + 'px';
    b.style.top = Math.random() * (innerHeight - 40) + 'px';
  }, 3000);
  setTimeout(() => {
    b.style.left = Math.random() * (innerWidth - 40) + 'px';
    b.style.top = Math.random() * (innerHeight - 40) + 'px';
  }, 50);
  b.onclick = () => {
    clearInterval(wander);
    b.classList.add('dead');
    setTimeout(() => b.remove(), 500);
    squashed++;
    $('#bug-count').textContent = squashed;
    // Wanted level: one star per squashed bug, up to five.
    const stars = Math.min(5, squashed);
    $('#wanted').textContent = '★'.repeat(stars) + '☆'.repeat(5 - stars);
    if (squashed === 5) for (let k = 0; k < 3; k++) setTimeout(spawnBug, 600 + k * 250);
    const msgs = { 1: '★ First bug down. Wanted level rising.', 5: '★★★★★ Five stars! The bugs sent backup. 🚁', 10: '🏆 10 bugs! You are now Senior QA.', 20: '🤯 20 bugs?! Who wrote this code?!' };
    if (msgs[squashed]) toast(msgs[squashed]);
  };
}
// a lonely bug appears every so often
if (!reduced) { setTimeout(spawnBug, 6000); setInterval(() => { if ($$('.bug:not(.dead)').length < 3) spawnBug(); }, 20000); }
$('#bug-hud').onclick = () => { spawnBug(); spawnBug(); };

/* ---------------- MATRIX ---------------- */
function matrix(ms = 4000) {
  const c = $('#matrix');
  const ctx = c.getContext('2d');
  c.width = innerWidth; c.height = innerHeight;
  const cols = Math.floor(c.width / 16);
  const drops = Array(cols).fill(1);
  const chars = 'アカサタナ01SANTRIPT{}<>/=;';
  c.classList.add('on');
  const id = setInterval(() => {
    ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#7ee787'; ctx.font = '16px JetBrains Mono';
    drops.forEach((y, i) => {
      ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * 16, y * 16);
      drops[i] = y * 16 > c.height && Math.random() > 0.97 ? 0 : y + 1;
    });
  }, 40);
  setTimeout(() => { c.classList.remove('on'); setTimeout(() => { clearInterval(id); ctx.clearRect(0, 0, c.width, c.height); }, 500); }, ms);
}

/* ---------------- KONAMI ---------------- */
(function konami() {
  const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let i = 0;
  addEventListener('keydown', (e) => {
    i = e.key === code[i] ? i + 1 : (e.key === code[0] ? 1 : 0);
    if (i === code.length) { i = 0; matrix(6000); toast('🎮 Konami unlocked! +30 lives. Still 0 bugs.'); }
  });
})();

/* ---------------- FLIP CARDS (tap on mobile) ---------------- */
$$('.flip').forEach((f) => (f.onclick = () => f.classList.toggle('flipped')));

/* ---------------- REVEAL ON SCROLL ---------------- */
$$('section .card, .commit, .flip, .section-title').forEach((el) => el.classList.add('reveal'));
const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
$$('.reveal').forEach((el) => io.observe(el));

/* ---------------- MISC ---------------- */
$('#year').textContent = new Date().getFullYear();
let leftAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { leftAt = Date.now(); document.title = '👀 Come back! Bugs miss you'; }
  else { document.title = 'Santript Mehta · Portfolio'; if (Date.now() - leftAt > 3000) toast('👋 Welcome back! Did you refill your tea?'); }
});
console.log('%c👋 Hey, fellow dev! Snooping the console? Respect.\n%cType help in the on-page terminal, or try the Konami code.', 'font-size:16px;color:#7ee787', 'color:#79c0ff');
