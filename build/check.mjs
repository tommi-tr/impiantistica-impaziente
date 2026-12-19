import { loadAll } from './parse.mjs';
import fs from 'node:fs';
const { chapters, errs } = loadAll(process.argv[2]);
// confronto con la scaletta
const s = fs.readFileSync(process.argv[3], 'utf8');
const CH = new Function(s + ';return CH')();
for (const c of chapters) {
  const sc = CH.find(x => x.n === c.n);
  if (!sc) { errs.push(`${c.file}: capitolo ${c.n} non in scaletta`); continue; }
  const got = c.sezioni.map(x => x.titolo);
  for (const [t, l] of sc.s) {
    const sec = c.sezioni.find(x => x.titolo === t);
    if (!sec) errs.push(`${c.file}: manca o è rinominato "${t}"`);
    else if (sec.min !== l) errs.push(`${c.file}: "${t}" livello ${sec.min}, scaletta ${l}`);
  }
  for (const t of got) if (!sc.s.some(x => x[0] === t)) errs.push(`${c.file}: paragrafo extra "${t}"`);
  if (JSON.stringify(c.titoli) !== JSON.stringify(sc.t)) errs.push(`${c.file}: titoli ${JSON.stringify(c.titoli)} diversi dalla scaletta`);
}
console.log(errs.join('\n') || 'OK');
console.log(chapters.length, 'capitoli', chapters.reduce((a, c) => a + c.sezioni.length, 0), 'sezioni');
