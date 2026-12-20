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

Il sito si apre anche come `tomru.it/impazienteaudio/`: tomru.it inoltra le richieste a questo deploy, con il percorso intatto. Per questo tutti i percorsi (pagine, CSS, font, figure) devono restare **relativi**, mai con `/` davanti, e `cleanUrls` resta spento: con `cleanUrls` acceso Vercel rimanda `/pagina.html` a `/pagina`, e quel rimando, letto da tomru.it, porterebbe fuori da `/impazienteaudio/`.

Font: Inter, Inter Tight e IBM Plex Mono, licenza SIL Open Font License.
