// Legge i capitoli Markdown a livelli e li trasforma in una struttura dati.
import fs from 'node:fs';
import path from 'node:path';

export function levels(spec) {
  const m = String(spec).match(/^([1-4])(?:-([1-4]))?$/);
  if (!m) return null;
  const a = +m[1], b = m[2] ? +m[2] : a;
  return a <= b ? [a, b] : null;
}

export function parseChapter(file) {
  const src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const errs = [];
  const fm = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) throw new Error(file + ': manca il front matter');
  const meta = {};
  for (const line of fm[1].split('\n')) {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (m) meta[m[1]] = m[2].trim();
  }
  const ch = {
    file: path.basename(file),
    n: meta.n.replace(/^['"]|['"]$/g, ''),
    chiave: meta.chiave,
    titoli: JSON.parse(meta.titoli),
    intro: [],
    sezioni: [],
  };
  const lines = src.slice(fm[0].length).split('\n');
  let sec = null, block = null;
  const target = () => (sec ? sec.blocchi : ch.intro);
  lines.forEach((line, i) => {
    const ln = i + 1;
    if (block) {
      if (/^:::\s*$/.test(line)) { target().push(block); block = null; }
      else if (/^:::\s+\S/.test(line)) errs.push(`${ch.file}:${ln} blocco aperto dentro un altro blocco`);
      else block.testo += line + '\n';
      return;
    }
    let m;
    if ((m = line.match(/^##\s+(.+?)\s*\{#([\w-]+)\s+L([1-4])\}\s*$/))) {
      sec = { titolo: m[1], slug: m[2], min: +m[3], riassunti: [], blocchi: [] };
      ch.sezioni.push(sec);
      return;
    }
    if (/^##\s/.test(line)) { errs.push(`${ch.file}:${ln} titolo ## senza {#slug Ln}: ${line}`); return; }
    if ((m = line.match(/^>\s*riassunto\s+([1-4](?:-[1-4])?)\s*:\s*(.+)$/))) {
      if (!sec) { errs.push(`${ch.file}:${ln} riassunto fuori da una sezione`); return; }
      sec.riassunti.push({ lv: levels(m[1]), testo: m[2] });
      return;
    }
    if ((m = line.match(/^:::\s+(\S+)(?:\s+(\S+))?(?:\s+(\S+))?\s*$/))) {
      let tipo = 'testo', id = null, spec = m[1];
      if (['intro', 'avviso'].includes(m[1])) { tipo = m[1]; spec = m[2]; }
      else if (m[1] === 'fig') { tipo = 'fig'; id = m[2]; spec = m[3]; }
      const lv = levels(spec);
      if (!lv) errs.push(`${ch.file}:${ln} livello non valido: ${line}`);
      if (tipo === 'intro' && sec) errs.push(`${ch.file}:${ln} intro dentro una sezione`);
      block = { tipo, id, lv: lv || [1, 4], testo: '', riga: ln };
      return;
    }
    if (line.trim() && !/^>\s*$/.test(line)) {
      errs.push(`${ch.file}:${ln} testo fuori da un blocco: ${line.slice(0, 60)}`);
    }
  });
  if (block) errs.push(`${ch.file}: blocco non chiuso (riga ${block.riga})`);

  // Controlli di copertura
  for (const s of ch.sezioni) {
    const testo = s.blocchi.filter(b => b.tipo !== 'fig');
    for (let l = 1; l <= 4; l++) {
      const has = testo.some(b => b.lv[0] <= l && l <= b.lv[1]);
      if (l >= s.min && !has) errs.push(`${ch.file} "${s.titolo}": nessun testo al livello ${l}`);
      const sum = s.riassunti.some(r => r.lv && r.lv[0] <= l && l <= r.lv[1]);
      if (l >= s.min && !sum) errs.push(`${ch.file} "${s.titolo}": nessun riassunto al livello ${l}`);
    }
    for (const b of s.blocchi) if (b.lv[0] < s.min) errs.push(`${ch.file} "${s.titolo}": blocco sotto il livello minimo (riga ${b.riga})`);
    for (const r of s.riassunti) if (r.lv && r.lv[0] < s.min) errs.push(`${ch.file} "${s.titolo}": riassunto sotto il livello minimo`);
  }
  const ids = ch.sezioni.flatMap(s => s.blocchi.filter(b => b.tipo === 'fig').map(b => b.id));
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (dup.length) errs.push(`${ch.file}: figure duplicate ${dup.join(', ')}`);
  if (/—/.test(src)) errs.push(`${ch.file}: contiene em dash`);
  if (/\bCMD\b/.test(src) && !/^00-/.test(ch.file)) errs.push(`${ch.file}: nomina il CMD`);
  return { ch, errs };
}

export function loadAll(dir) {
  const files = fs.readdirSync(dir).filter(f => /^\d\d-.*\.md$/.test(f)).sort();
  const out = [], errs = [];
  for (const f of files) {
    const r = parseChapter(path.join(dir, f));
    out.push(r.ch); errs.push(...r.errs);
  }
  return { chapters: out, errs };
}
