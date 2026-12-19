// Costruisce il sito statico da contenuti/capitoli/*.md e contenuti/figure/NN/*.svg
// Uso: node build/build.mjs   (dalla radice della repo)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import { loadAll } from './parse.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const SRC = path.join(ROOT, 'contenuti', 'capitoli');
const FIG = path.join(ROOT, 'contenuti', 'figure');
const OUT = path.join(ROOT, 'public');
const ASSETS = path.join(HERE, 'assets');

const NOMI = ['Mi serve adesso', '…ma voglio capire', 'La teoria che serve', 'Tutto il mixer'];
const NOMI_LUNGHI = ['Mi serve adesso', 'Mi serve adesso, ma voglio capirci qualcosa', 'La teoria che serve', 'Tutto il mixer'];

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Markdown: [[TASTO]] diventa <kbd>, link esterni in nuova scheda
marked.use({
  gfm: true,
  extensions: [{
    name: 'kbd', level: 'inline',
    start: src => src.indexOf('[['),
    tokenizer(src) {
      const m = /^\[\[([^\]\n]+?)\]\]/.exec(src);
      if (m) return { type: 'kbd', raw: m[0], text: m[1] };
    },
    renderer: t => `<kbd>${esc(t.text)}</kbd>`,
  }],
  renderer: {
    link(href, title, text) {
      const ext = /^https?:/.test(href);
      return `<a href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
    },
    table(header, body) {
      return `<div class="tw"><table><thead>${header}</thead><tbody>${body}</tbody></table></div>`;
    },
  },
});
const md = s => marked.parse(s);
const mdi = s => marked.parseInline(s);

const rc = lv => `r${lv[0]}${lv[1]}`; // classe di visibilità
const slugFile = c => `${c.file.replace(/\.md$/, '')}`;

const { chapters, errs } = loadAll(SRC);
const fatal = errs.filter(e => !/paragrafo extra/.test(e));
if (fatal.length) { console.error(fatal.join('\n')); process.exit(1); }

function figura(c, b) {
  const nn = c.file.slice(0, 2);
  const f = path.join(FIG, nn, b.id + '.svg');
  let svg = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  svg = svg.replace(/<\?xml[^>]*>\s*/, '').replace(/<!DOCTYPE[^>]*>\s*/i, '').trim();
  const wide = /data-wide="1"/.test(svg.slice(0, 400));
  const cap = (b.testo.match(/^Didascalia:\s*(.+)$/m) || [])[1] || '';
  return { wide, html: `<figure class="fig ${rc(b.lv)}${wide ? ' wide' : ''}" id="fig-${esc(b.id)}">${svg}${cap ? `<figcaption>${mdi(cap)}</figcaption>` : ''}</figure>` };
}

function sezione(c, s) {
  const riass = s.riassunti.map(r => {
    const m = r.testo.match(/^(Ti serve|Ricorda|In breve)\s*:\s*(.*)$/i);
    const lab = m ? m[1][0].toUpperCase() + m[1].slice(1).toLowerCase() : 'In breve';
    return `<div class="box ${rc(r.lv)}"><b>${lab}</b>${mdi(m ? m[2] : r.testo)}</div>`;
  }).join('');
  const body = [], figs = [], wides = [];
  for (const b of s.blocchi) {
    if (b.tipo === 'fig') { const f = figura(c, b); (f.wide ? wides : figs).push(f.html); continue; }
    if (b.tipo === 'avviso') { body.push(`<div class="warn ${rc(b.lv)}">${md(b.testo)}</div>`); continue; }
    body.push(`<div class="${rc(b.lv)}${b.lv[0] === 1 && b.lv[1] === 1 ? ' l1' : ''}">${md(b.testo)}</div>`);
  }
  return `<section class="sec r${s.min}4" id="${esc(s.slug)}">
 <div class="sum">${riass}</div>
 <div class="body"><h3><a href="#${esc(s.slug)}">${mdi(s.titolo)}</a></h3>${body.join('\n')}</div>
 <div class="figs">${figs.join('')}</div>
 ${wides.length ? `<div class="wides">${wides.join('')}</div>` : ''}
</section>`;
}

const badge = c => (c.n === 'A' ? 'APP' : c.n === '0' ? 'INTRO' : 'CH ' + c.n);
const titoloA = (c, l) => c.titoli[l - 1];
const primoLv = c => c.titoli.findIndex(Boolean) + 1;

function titoli(c, tag = 'h1') {
  // un titolo per ogni gruppo di livelli con lo stesso testo
  const groups = [];
  c.titoli.forEach((t, i) => {
    const g = groups[groups.length - 1];
    if (g && g.t === t) g.b = i + 1; else groups.push({ t, a: i + 1, b: i + 1 });
  });
  return groups.map(g => g.t
    ? `<${tag} class="r${g.a}${g.b}">${esc(g.t)}</${tag}>`
    : `<${tag} class="r${g.a}${g.b} absent">${esc(c.titoli.find(Boolean))}</${tag}>`).join('');
}

function shell({ title, desc, body, rel = '' }) {
  return `<!DOCTYPE html>
<html lang="it" data-lv="2">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="claude:search" content="Guida agli impianti audio per chi va di fretta, divisa in quattro livelli scelti con un cursore a fader: dai passi essenziali a tutto il mixer comando per comando. Stile da manuale di mixer, con schemi vettoriali, tema chiaro e scuro.">
<meta name="description" content="${esc(desc)}">
<link rel="icon" href="${rel}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${rel}style.css">
<script>try{var d=document.documentElement,l=localStorage.getItem('ipi-lv'),t=localStorage.getItem('ipi-theme');if(l)d.dataset.lv=l;if(t)d.dataset.theme=t}catch(e){}</script>
</head>
<body>
<header id="bar"><div class="in">
  <a class="home" href="${rel}index.html" aria-label="Indice">Impiantistica<span> per l'impaziente</span></a>
  <div id="fader">
    <label for="lv">Quanto vai di fretta?</label>
    <input id="lv" type="range" min="1" max="4" step="1" value="2" aria-valuetext="Livello 2">
    <div class="stops" id="stops">${NOMI.map((n, i) => `<button type="button" data-v="${i + 1}">${i + 1} <span>${n}</span></button>`).join('')}</div>
  </div>
  <button type="button" id="mode" aria-label="Cambia tema chiaro o scuro"><span class="d">Notte</span><span class="n">Giorno</span></button>
</div></header>
${body}
<footer><div class="in">
  <p><b>Impiantistica per l'impaziente.</b> Di Tommaso Ruscitti, da tutto quello che gli ha insegnato Giovanni Gasperi. Scritto da amatori per inesperti: se volete saperne davvero, scegliete un manuale scritto da chi queste cose le ha studiate seriamente.</p>
  <p>I nomi dei comandi seguono il mixer di riferimento, un analogico da 22 canali (Mackie ProFX22v2). Marchi e nomi dei prodotti appartengono ai rispettivi proprietari.</p>
</div></footer>
<script src="${rel}app.js"></script>
</body>
</html>`;
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

// Pagine dei capitoli
chapters.forEach((c, i) => {
  const prev = chapters[i - 1], next = chapters[i + 1];
  const intro = c.intro.map(b => `<div class="intro ${rc(b.lv)}">${md(b.testo)}</div>`).join('');
  const fl = primoLv(c);
  const assente = fl > 1 ? `<div class="absent-note r1${fl - 1}"><p>Questo capitolo comincia al livello ${fl}, <i>${esc(NOMI_LUNGHI[fl - 1])}</i>. Ai livelli più bassi non ti serve.</p><button type="button" class="go" data-go="${fl}">Passa al livello ${fl}</button></div>` : '';
  const more = [1, 2, 3].map(l => `<button type="button" class="go more r${l}${l}" data-go="${l + 1}">Vuoi sapere di più? Livello ${l + 1}, ${esc(NOMI_LUNGHI[l].toLowerCase())} →</button>`).join('');
  const nav = `<nav class="pn">${prev ? `<a href="${slugFile(prev)}.html"><span>← ${badge(prev)}</span>${titoli(prev, 'b')}</a>` : '<span></span>'}${next ? `<a class="nx" href="${slugFile(next)}.html"><span>${badge(next)} →</span>${titoli(next, 'b')}</a>` : ''}</nav>`;
  const toc = `<details class="loc"><summary>In questo capitolo</summary><ol>${c.sezioni.map(s => `<li class="r${s.min}4"><a href="#${esc(s.slug)}">${mdi(s.titolo)}</a></li>`).join('')}</ol></details>`;
  const body = `<main class="chap">
<div class="in">
 <div class="head"><p class="badge"><span>${badge(c)}</span>${esc(c.chiave)}</p>${titoli(c)}${intro}${toc}</div>
 ${assente}
 <div class="secs${fl > 1 ? ` r${fl}4` : ''}">${c.sezioni.map(s => sezione(c, s)).join('\n')}</div>
 <div class="end">${more}</div>
 ${nav}
</div>
</main>`;
  const title = `${c.titoli[1] || c.titoli.find(Boolean)} · Impiantistica per l'impaziente`;
  const desc = (c.intro.find(b => b.lv[0] <= 2 && b.lv[1] >= 2) || c.intro[0] || { testo: '' }).testo.replace(/[*_\[\]]/g, '').trim().slice(0, 155);
  fs.writeFileSync(path.join(OUT, slugFile(c) + '.html'), shell({ title, desc, body }));
});

// Indice
const tocRows = chapters.map(c => {
  const lv = [1, 2, 3, 4].map(l => c.sezioni.filter(s => s.min <= l).length);
  const sub = c.sezioni.slice(0, 40).map(s => `<span class="r${s.min}4">${mdi(s.titolo)}</span>`).join('');
  return `<li class="${primoLv(c) > 1 ? 'opt-' + primoLv(c) : ''}"><a href="${slugFile(c)}.html">
   <span class="n">${badge(c)}</span>
   <span class="tt">${titoli(c, 'b')}</span>
   <span class="cnt">${lv.map((n, i) => `<span class="r${i + 1}${i + 1}">${n ? n + ' paragrafi' : 'dal livello ' + primoLv(c)}</span>`).join('')}</span>
   <span class="sub">${sub}</span></a></li>`;
}).join('');
const cable = fs.readFileSync(path.join(ASSETS, 'cavo.svg'), 'utf8');
const words = chapters.reduce((a, c) => a + c.sezioni.reduce((b, s) => b + s.blocchi.reduce((x, k) => x + k.testo.split(/\s+/).length, 0), 0), 0);
const indexBody = `<main>
<section id="top"><div class="in">
  <div class="cable" aria-hidden="true">${cable}</div>
  <div class="hero">
    <h1>Impiantistica per l'impaziente</h1>
    <p class="lead">Come far funzionare un impianto audio facendo meno danni possibili. Scritto da amatori per inesperti.</p>
    <p class="by">Tommaso Ruscitti<br><span>da tutto quello che mi ha insegnato Giovanni Gasperi. Inchinatevi al suo passaggio.</span></p>
  </div>
  <div class="spec">
    <div><span>Mixer di riferimento</span><b>analogico, 22 canali</b></div>
    <div><span>Livelli</span><b>4</b></div>
    <div><span>Capitoli</span><b>12 + premesse e appendici</b></div>
    <div><span>Figure</span><b>${chapters.reduce((a, c) => a + c.sezioni.reduce((b, s) => b + s.blocchi.filter(k => k.tipo === 'fig').length, 0), 0)}</b></div>
    <div><span>Livello attuale</span><b id="curlv">2</b></div>
  </div>
</div></section>
<section class="in how">
  <h2>Prima scegli quanto vai di fretta</h2>
  <ol class="lvls">${NOMI_LUNGHI.map((n, i) => `<li><button type="button" class="go" data-go="${i + 1}"><b>${i + 1}</b><span>${esc(n)}</span><i>${['Cosa attaccare, cosa premere, in che ordine.', 'Cosa stai facendo e perché, senza teoria.', 'La teoria di base, solo quella che serve spesso.', 'Tutto il mixer, comando per comando, con i numeri.'][i]}</i></button></li>`).join('')}</ol>
  <p class="note">Il cursore resta lì in alto in ogni pagina: lo cambi quando vuoi, anche a metà capitolo. Il sito se lo ricorda.</p>
</section>
<section class="in idx">
  <h2>Indice</h2>
  <ol class="toc">${tocRows}</ol>
</section>
</main>`;
fs.writeFileSync(path.join(OUT, 'index.html'), shell({ title: "Impiantistica per l'impaziente", desc: "Guida agli impianti audio a quattro livelli di impazienza: dal 'mi serve adesso' a tutto il mixer, comando per comando.", body: indexBody }));

// CSS di visibilità per livelli
let vis = '';
for (let a = 1; a <= 4; a++) for (let b = a; b <= 4; b++) {
  const hide = [1, 2, 3, 4].filter(l => l < a || l > b);
  if (hide.length) vis += hide.map(l => `html[data-lv="${l}"] .r${a}${b}`).join(',') + '{display:none!important}\n';
}
for (let l = 1; l <= 4; l++) vis += `html[data-lv="${l}"] .stops [data-v="${l}"]{color:var(--ink);font-weight:700}\n`;
for (let f = 2; f <= 4; f++) vis += [1, 2, 3, 4].filter(l => l < f).map(l => `html[data-lv="${l}"] .toc li.opt-${f}`).join(',') + '{opacity:.45}\n';

fs.writeFileSync(path.join(OUT, 'style.css'), fs.readFileSync(path.join(ASSETS, 'style.css'), 'utf8') + '\n/* livelli */\n' + vis);
for (const f of ['app.js', 'favicon.svg']) fs.copyFileSync(path.join(ASSETS, f), path.join(OUT, f));
fs.cpSync(path.join(ASSETS, 'fonts'), path.join(OUT, 'fonts'), { recursive: true });
console.log(`ok: ${chapters.length} pagine + indice, circa ${words} parole`);
