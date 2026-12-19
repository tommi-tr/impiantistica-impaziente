# Impiantistica per l'impaziente

Guida agli impianti audio a quattro livelli di impazienza, da "mi serve adesso" a "tutto il mixer".

- `contenuti/capitoli/` — i capitoli in Markdown a livelli (formato descritto in `build/parse.mjs`)
- `contenuti/figure/NN/` — le figure SVG di ogni capitolo (colori con variabili CSS, per il tema chiaro e scuro)
- `contenuti/COME-SCRIVERE.md` — come modificare i testi e le figure
- `contenuti/scaletta.js` — la scaletta
- `build/` — script che genera il sito statico in `public/`

```
npm install
npm run check   # controlla formato e scaletta
npm run build   # genera public/
```

Su Vercel: importa la repo, il resto lo dice `vercel.json` (build `npm run build`, cartella `public`).

Font: Inter, Inter Tight e IBM Plex Mono, licenza SIL Open Font License.
