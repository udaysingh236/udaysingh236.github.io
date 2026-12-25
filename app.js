{
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const put = (id, list, f) => { $(id).innerHTML = list.map(f).join(''); };

/* ---------- Content: edit these lists to update the site ---------- */
const menu = [
  ['Node Masala Chai', 'Node.js, JavaScript, TypeScript, Express', 'One thread, many customers, zero blocking. Mostly.', '₹20'],
  ['Go Cutting', 'Go, goroutines, TCP servers', 'Half a glass, double the concurrency.', '₹15'],
  ['Kubernetes Special', 'Kubernetes, Docker, ECS, Rancher', 'Served in containers. Drop one and another appears.', '₹80'],
  ['Kafka Kadak', 'Kafka, Confluent, RabbitMQ, IBM MQ', 'Your order is never lost. It may arrive twice. Drink it.', '₹40, ₹40'],
  ['Redis Instant', 'Redis, Memcached', 'Already made before you asked. Freshness: ask the TTL.', '₹5'],
  ['Database Thali', 'Oracle, MongoDB, Couchbase, DB2', 'A full plate, properly indexed. No full table scans.', '₹120'],
  ['Cloud Malai', 'AWS, Azure (AZ-900, AZ-203), Oracle Cloud', "Someone else's kettle. You pay per sip.", '₹ see bill'],
  ['Terraform Tandoori', 'Terraform, Ansible, GitLab CI/CD, Jenkins', 'The recipe is in Git, so nobody blames the cook.', '₹60'],
  ['ELK Adrak', 'Elasticsearch, Logstash, Kibana, CloudWatch', 'So we know exactly what burnt, and when.', '₹35'],
  ['Mainframe Vintage', 'C, Assembler, IMS, DB2 on z/OS', 'Aged since 1964. Handle with respect.', 'Priceless'],
];
const ai = [
  ['LLM foundations', 'Neural networks, tokens and context windows, embeddings, transformers, sampling, hallucinations'],
  ['Prompt engineering', 'System prompts, few-shot, structured outputs, prompt chaining, context engineering, prompt caching'],
  ['RAG', 'Chunking, embedding models, vector databases, hybrid search, reranking, citations, GraphRAG'],
  ['Agents', 'Agent loop and ReAct, function calling, MCP, multi-agent systems, memory, human-in-the-loop'],
  ['Evals', 'Golden datasets, LLM-as-judge, agent evals, regression tests, red teaming'],
  ['Fine-tuning', 'SFT and RLHF, LoRA, QLoRA, quantization'],
  ['LLMOps', 'Model routing, token costs, latency, semantic caching, vLLM serving, observability, guardrails, CI/CD for LLM apps'],
];
const projects = [
  ['Senior Dev Notes', 'System design and production engineering for beginners, with 40+ hand-drawn, interactive topics.', 'https://seniordevnotes.in', 'Read the notes', '#c98446'],
  ['BadhaiBox', 'Group cards for colleagues: everyone adds a note, pools gift money over UPI and sends it. No envelope doing rounds of the office.', 'https://badhaibox.in', 'Send some badhai', '#ff8fa8'],
  ['odata-query-parser', 'A fast OData 4.01 parser in TypeScript, published on npm. Eats $filter for breakfast.', 'https://www.npmjs.com/package/@slackbyte/odata-query-parser', 'See it on npm', '#7a4326'],
  ['odata-sql-connect', 'Turns OData queries into SQL for MySQL, SQL Server, Oracle and Postgres, with bind variables by default.', 'https://www.npmjs.com/package/@slackbyte/odata-sql-connect', 'See it on npm', '#e0a04f'],
];
const jobs = [
  ['UBS', 'Associate Director', 'Current order', ['Technology in banking', 'Details withheld. Bank ka mamla hai.'], 'Status: still being served', ['Associate Director in technology.']],
  ['Accenture', 'Associate Manager', 'Aug 2019 to Oct 2025', ['Employee portal APIs in Node.js', 'Daily email digest on Kubernetes CronJobs', 'Live notifications', 'CI/CD pipelines, Oracle Cloud'], 'Tip: automate the timesheet'],
  ['Tata Consultancy Services', 'IT Analyst', 'Mar 2015 to Aug 2019', ['Mainframe to AWS migration for a car rental platform, leading a team of 8', 'IMS and DB2 data moved to Couchbase and MongoDB', 'TCP server and EDIFACT parser in Go', 'Assembler rewritten in C'], 'Tip: never trust endianness'],
];
const orders = [
  "Hi Uday, I saw your chai tapri. We have a role that needs someone who can scale systems and keep the kettle calm. Can we talk this week?",
  "Hi Uday, I have an idea that needs backend, cloud or AI skills, and possibly biscuits. Want to build it together?",
  "Hi Uday, no agenda, no slides, no 'quick sync'. Just chai. When are you free?",
];

put('items', menu, m => `<li><div><h3>${m[0]}</h3><b>${m[3]}</b></div><strong>${m[1]}</strong><span>${m[2]}</span></li>`);
put('pots', ai, (p, i) => `<li style="--d:${-i * .7}s"><h3>${p[0]}</h3><p>${p[1]}</p></li>`);
put('receipts', jobs, j => `<li><h3>${j[0]}</h3><b>${j[1]}</b><br>${j[2]}<ul>${j[3].map(x => `<li>${x}</li>`).join('')}</ul>${j[4]}</li>`);
put('shelfjars', projects, (p, i) => `<li><svg viewBox="0 0 220 250" aria-hidden="true">
  <path fill="#fff" opacity=".22" d="M16 60h84q10 10 10 24v134q0 12-12 12H18q-12 0-12-12V84q0-14 10-24z"/><path fill="#d81e5b" d="M12 38h92v24H12z"/>
  ${[0,1,2,3,4,5].map(k => `<circle cx="${34 + k % 2 * 46}" cy="${204 - (k >> 1) * 42}" r="20" fill="${p[4]}" stroke="#3b1028" stroke-opacity=".3" stroke-width="3"/>`).join('')}
  <path fill="#fff" opacity=".5" d="M16 90h7v110h-7z"/>
  <g class="bis" fill="${p[4]}"><path d="M144 50a26 26 0 0 1 52 0z"/><g class="chunk"><path d="M144 50h52a26 26 0 0 1-52 0z"/></g><g fill="#3b1028" opacity=".4"><circle cx="160" cy="42" r="3"/><circle cx="178" cy="38" r="3"/><circle cx="170" cy="46" r="3"/></g></g>
  <path fill="#c9742f" opacity=".92" d="M138 158h64l-7 72h-50z"/><path fill="#f6d2a2" d="M138 156h64v7h-64z"/><path fill="none" stroke="#fff" stroke-width="4" d="M134 136h72l-10 94h-52z"/></svg>
  <h3>${p[0]}</h3><p>${p[1]}</p><button class="big" data-j="${i}" aria-label="Dunk the ${p[0]} biscuit">Dunk it</button><output></output><a href="${p[2]}" target="_blank" rel="noopener">${p[3]}</a></li>`);
put('cvjobs', jobs, j => `<h3>${j[1]}, ${j[0]}</h3><p>${j[2] === 'Current order' ? 'Current' : j[2]}</p><ul>${(j[5] || j[3]).map(x => `<li>${x}</li>`).join('')}</ul>`);
put('cvskills', menu, m => `<li>${m[1]}</li>`);
put('cvai', ai, a => `<li><b>${a[0]}:</b> ${a[1]}</li>`);
put('cvproj', projects, p => `<li><a href="${p[2]}">${p[0]}</a>: ${p[1].split('. ')[0].replace(/\.$/, '')}.</li>`);

/* ---------- Stall drawing: the repeated bits ---------- */
const span = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
$('lights').innerHTML = span(60, i => `<path fill="#ffe08a" opacity=".8" d="M${(i * 137) % 1590} ${232 + (i * 53) % 56}h7v9h-7z"/>`);
$('scallop').innerHTML = span(13, i => `<path fill="${i % 2 ? '#fff6df' : '#d81e5b'}" d="M${62 + i * 52} 180h52v8a26 22 0 0 1-52 0z"/>`);
$('shelf').innerHTML = span(5, i => `<path fill="#fff" opacity=".6" d="M${166 + i * 36} 236h22l-3 26h-16z"/>`) + span(3, i => `<path fill="${['#ff8a3c', '#ffc21a', '#ff8fa8'][i]}" d="M${512 + i * 46} 222h32v40h-32z"/><path fill="#fff6df" d="M${510 + i * 46} 214h36v9h-36z"/>`);
$('art').innerHTML = span(4, i => { const x = 178 + i * 148; return `<path fill="#1559e8" d="M${x - 60} 460h120v116H${x - 60}z"/>` + span(8, k => `<ellipse cx="${x}" cy="494" rx="10" ry="22" fill="${k % 2 ? '#ffc21a' : '#ff5c8a'}" transform="rotate(${k * 45} ${x} 518)"/>`) + `<circle cx="${x}" cy="518" r="13" fill="#fff6df"/>`; });
$('fire').innerHTML = span(11, i => { const x = 90 + i * 60, y = i % 3 && i < 8 ? 590 : 440, h = 120 + (i * 47) % 90; const f = (w, t, c) => `<path fill="${c}" d="M${x - w} ${y}q-14-${t * .5} ${w * .8}-${t} 6 ${t * .3} ${w * .7} ${t * .4} 8-${t * .1} 6-${t * .2} 26 ${t * .5} ${w * .5} ${t * .8}z"/>`; return f(40, h, '#ff5a1a') + f(24, h * .6, '#ffc21a'); });
$('kettle').setAttribute('transform', 'translate(470 352)');

addEventListener('pointermove', e => {
  const r = $('kettle').getBoundingClientRect(); if (r.bottom < 0) return;
  const a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
  $('eyes').setAttribute('transform', `translate(${Math.cos(a) * 7} ${Math.sin(a) * 7})`);
}, { passive: true });

/* ---------- Pouring ---------- */
const lines = ['Garma garam! Careful, it is hotter than your laptop on a build.', 'One more? HR says there is no limit. I checked with nobody.', 'Extra adrak, no extra latency.', 'Third-party milk detected. Running a security scan.', 'You have had a lot of chai. You can now see the matrix, and it has a typo.'];
let cups = 0, busy = false;
const pour = () => {
  if (busy) return; busy = true;
  const s = $('stall').classList;
  s.add('reset'); s.remove('full'); $('stall').getBoundingClientRect(); s.remove('reset');
  s.add('pouring', 'full'); $('say').textContent = 'Pouring...';
  setTimeout(() => { s.remove('pouring'); $('say').textContent = lines[Math.min(cups++, lines.length - 1)]; busy = false; }, calm ? 300 : 2200);
};
$('pour').onclick = pour; $('kettle').style.cursor = 'pointer'; $('kettle').onclick = pour;
$('dog').onclick = () => { $('say').textContent = 'The dog is on call. Please do not page the dog.'; };

/* ---------- Break production ---------- */
$('break').onclick = () => {
  $('stall').classList.add('burn'); $('mouth').setAttribute('d', 'M-14 32Q0 12 14 32'); $('say').textContent = 'Arre! Who touched production?!';
  $('stall').scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
  setTimeout(() => $('incident').showModal(), calm ? 200 : 2000);
};
$('fix').onclick = () => $('incident').close();
$('incident').addEventListener('close', () => { $('stall').classList.remove('burn'); $('mouth').setAttribute('d', 'M-18 22Q0 38 18 22'); $('say').textContent = 'Kettle restarted. We shall never speak of this.'; });

/* ---------- Train follows the scroll ---------- */
document.querySelector('.cars').innerHTML = span(4, i => `<g transform="translate(${i * 112} 0)"><path fill="${i == 3 ? '#d81e5b' : '#1559e8'}" d="M0 206h${i == 3 ? 84 : 106}${i == 3 ? 'q26 6 30 58H0' : 'v58H0'}z"/><path fill="#ffc21a" d="M0 246h${i == 3 ? 111 : 106}v7H0z"/>${span(3, k => `<path fill="#fff6df" d="M${10 + k * 31} 216h22v20h-22z"/>`)}<circle cx="24" cy="267" r="10" fill="#2a1020"/><circle cx="82" cy="267" r="10" fill="#2a1020"/></g>`);
const ride = () => {
  const box = $('land').parentElement.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight * .95 - box.top) / (innerHeight * .95 + box.height * .3)));
  const x = 20 + p * 1000;
  $('train').setAttribute('transform', `translate(${x} 0)`);
  const w = $('land').getBoundingClientRect().width, over = w - box.width;
  $('land').style.transform = `translateX(${-Math.min(over, Math.max(0, (x + 225) / 1500 * w - box.width / 2))}px)`;
};
addEventListener('scroll', ride, { passive: true }); addEventListener('resize', ride); ride();

/* ---------- Biscuits ---------- */
$('shelfjars').onclick = e => {
  const b = e.target.closest('[data-j]'); if (!b) return;
  const li = b.parentElement, out = li.querySelector('output'); b.disabled = true; li.classList.remove('gone'); li.classList.add('dunk');
  const lost = Math.random() < .4;
  setTimeout(() => { if (lost) li.classList.add('gone'); li.classList.remove('dunk'); b.disabled = false; b.textContent = 'Dunk again';
    out.textContent = lost ? 'Half the biscuit is in the chai. Partial failure, as designed.' : 'Perfect dunk. Ship it.'; }, calm ? 100 : 1300);
};

/* ---------- Boring mode ---------- */
$('boring').onclick = () => {
  const on = document.body.classList.toggle('boring');
  $('fun').hidden = on; $('cv').hidden = !on; $('boring').setAttribute('aria-pressed', on);
  $('boring').textContent = on ? 'Bring back the chai' : 'Boring recruiter mode'; scrollTo(0, 0); if (!on) { ride(); size(); }
};

/* ---------- Orders ---------- */
const picks = [...document.querySelectorAll('[data-o]')];
const pick = i => { picks.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); $('msg').textContent = orders[i]; $('tok').textContent = [42, 404, 418][i]; $('mail').href = `mailto:udaysingh236@gmail.com?subject=${encodeURIComponent(['A role for you', 'Let us build something', 'Just chai'][i])}&body=${encodeURIComponent(orders[i])}`; $('copied').textContent = i == 2 ? '418: I am a teapot. Best possible status code.' : ''; };
picks.forEach((b, i) => b.onclick = () => pick(i)); pick(0);
$('copy').onclick = async () => { try { await navigator.clipboard.writeText($('msg').textContent); $('copied').textContent = 'Copied. Now paste it in a mail or on LinkedIn.'; } catch { $('copied').textContent = 'Copy was blocked. Select the text above instead.'; } };

/* ---------- Game: queueing theory, but thirsty ---------- */
const fresh = () => ({ t: 0, cash: 40, served: 0, lost: 0, heat: 20, q: [], stalls: 1, cache: 0, token: 0, arr: 0, work: 0, on: false, end: '' });
let g = fresh();
const cost = { stall: s => 30 + 30 * s.stalls, cache: s => 90 + 90 * s.cache, token: () => 50 };
const step = (s, dt) => {
  s.t += dt;
  const rush = s.t > 38 && s.t < 48;
  s.arr += (.8 + s.t * .17) * (rush ? 2 : 1) * dt;
  while (s.arr >= 1) { s.arr--; if (Math.random() < s.cache * .25) { s.served++; s.cash += 10; } else s.q.push({ w: 0, c: Math.random() }); }
  s.work = s.q.length ? s.work + s.stalls * 1.1 * dt : 0;
  while (s.work >= 1 && s.q.length) { s.work--; s.q.shift(); s.served++; s.cash += 10; }
  const patience = s.token ? 9 : 5;
  s.q.forEach(c => c.w += dt);
  const n = s.q.length; s.q = s.q.filter(c => c.w < patience); const left = n - s.q.length;
  s.lost += left; s.heat = Math.min(100, Math.max(20, s.heat + left * 4 - (s.q.length < s.stalls * 3 ? 5 : 1) * dt));
  if (s.heat >= 100) { s.on = false; s.end = 'lost'; } else if (s.t >= 60) { s.on = false; s.end = 'won'; }
};
const cv = $('gv'), c = cv.getContext('2d'); let W = 600;
const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth || 600; cv.width = W * d; cv.height = 250 * d; c.setTransform(d, 0, 0, d, 0, 0); draw(); };
const R = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); }, O = (x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const shirts = ['#d81e5b', '#1559e8', '#ff8a3c', '#7d0c32', '#2f8f5b'], skins = ['#8d5a3a', '#a86f48', '#c08457'];
const draw = () => {
  R(0, 0, W, 250, g.t > 38 && g.t < 48 && g.on ? '#ff9c7a' : '#ffd3a8'); for (let i = 0; i * 46 < W; i++) R(i * 46, 118 - 24 - (i * 37) % 62, 47, 90, g.t > 38 && g.t < 48 && g.on ? '#e0705f' : '#f0a98c'); R(0, 118, W, 132, '#b9826a');
  const n = g.stalls, sw = Math.min(110, (W - 20) / n);
  for (let i = 0; i < n; i++) { const x = 10 + i * sw, w = sw - 8;
    R(x + 4, 40, w - 8, 60, '#7a2550'); R(x, 78, w, 40, '#0b3fa3'); R(x, 74, w, 7, '#ffc21a'); R(x, 26, w, 18, i % 2 ? '#d81e5b' : '#1559e8');
    O(x + w / 2, 62, Math.min(13, w / 4), g.heat > 70 ? '#ff7a5c' : '#dfe7f0'); O(x + w / 2 - 4, 60, 2, '#2a1020'); O(x + w / 2 + 4, 60, 2, '#2a1020'); }
  for (let i = 0; i < g.cache; i++) { R(W - 34 - i * 26, 84, 18, 32, '#d81e5b'); R(W - 31 - i * 26, 76, 12, 9, '#2a1020'); }
  const per = Math.max(6, Math.floor((W - 20) / 30)), limit = g.token ? 9 : 5;
  g.q.slice(0, per * 3).forEach((p, i) => { const x = 24 + i % per * 30, y = 150 + Math.floor(i / per) * 36 + (calm || !g.on ? 0 : Math.sin(g.t * 9 + i) * 2), mad = p.w / limit;
    R(x - 9, y + 5, 18, 20, shirts[Math.floor(p.c * 5)]); O(x, y - 3, 9, mad > .65 ? '#e0402f' : skins[Math.floor(p.c * 30) % 3]); O(x - 3, y - 4, 1.5, '#1a0a10'); O(x + 3, y - 4, 1.5, '#1a0a10');
    c.strokeStyle = '#1a0a10'; c.lineWidth = 1.5; c.beginPath(); mad > .5 ? c.arc(x, y + 4, 3, 3.5, 5.9) : c.arc(x, y - 1, 3, .4, 2.7); c.stroke(); });
  if (!g.q.length && !g.on) { c.fillStyle = '#3b1028'; c.font = '600 17px Mukta,sans-serif'; c.textAlign = 'center'; c.fillText(g.end ? '' : 'The crowd arrives when you press start', W / 2, 190); }
};
const hud = () => {
  $('gT').textContent = Math.max(0, Math.ceil(60 - g.t)); $('gC').textContent = g.cash; $('gS').textContent = g.served; $('gL').textContent = g.lost; $('gHt').textContent = Math.round(g.heat); $('gH').style.transform = `scaleX(${g.heat / 100})`;
  const b = (id, price, max) => { $(id).disabled = !g.on || max || g.cash < price; $(id).lastElementChild.textContent = max ? 'Sold out' : '₹' + price; };
  b('bStall', cost.stall(g), g.stalls >= 5); b('bCache', cost.cache(g), g.cache >= 2); b('bQueue', 50, g.token);
};
const tell = m => { if ($('gM').textContent !== m) $('gM').textContent = m; };
let last = 0;
const loop = now => {
  const dt = Math.min(.1, (now - last) / 1000); last = now; step(g, dt);
  if (g.on) { if (g.t > 38 && g.t < 48) tell('The office crowd is here. All of them. At once.'); else if (g.heat > 65) tell('The kettle is whistling. That is not a good whistle.'); else if (g.t > 48) tell('Hold on, almost closing time!'); requestAnimationFrame(loop); }
  else { tell(g.end === 'won' ? `You survived! ${g.served} chais served, ${g.lost} lost. You may now add "distributed systems" to your CV.` : `Kettle down after ${Math.floor(g.t)} seconds. Hint: stalls alone will not save you. Try a thermos before the crowd.`); $('gGo').textContent = 'Play again'; $('gGo').disabled = false; }
  draw(); hud();
};
$('gGo').onclick = () => { g = fresh(); g.on = true; $('gGo').disabled = true; tell('Shutters up. Customers incoming.'); last = performance.now(); hud(); requestAnimationFrame(loop); };
const buy = (k, f, m) => () => { const p = cost[k](g); if (!g.on || g.cash < p) return; g.cash -= p; f(); tell(m); hud(); };
$('bStall').onclick = buy('stall', () => g.stalls++, 'New stall open. Same recipe, more hands.');
$('bCache').onclick = buy('cache', () => g.cache++, 'Thermos filled. Some customers skip the line completely.');
$('bQueue').onclick = buy('token', () => g.token = 1, 'Tokens given. People wait more happily with a number in hand.');
addEventListener('resize', size); size(); hud();
window.__tapri = { step, fresh, cost };
}
