# Come modificare i testi

Ogni capitolo è un file Markdown in `contenuti/capitoli/`. Le figure sono in `contenuti/figure/NN/` (NN = numero del capitolo), una per file, con l'id usato nel testo.

## Struttura di un capitolo

```
---
n: 4
chiave: Sorgenti
titoli: ["Titolo al livello 1", "al livello 2", "al livello 3", "al livello 4"]
---

## Titolo del paragrafo {#slug L2}

> riassunto 2-4: Il testo della colonna a sinistra.

::: 2-4
Testo visibile dal livello 2 al 4. Markdown normale: **grassetto**, elenchi, tabelle, [link](https://...).
I tasti del mixer si scrivono [[GAIN]], [[PFL]], [[48V]].
:::

::: 4
Solo al livello 4. I sottoparagrafi si fanno con ###.
:::

::: avviso 2-4
**Attenzione.** Riquadro con il bordo arancione.
:::

::: fig id-figura 2-4
Didascalia: testo sotto la figura (contenuti/figure/NN/id-figura.svg).
Disegno: descrizione per chi la disegna (non compare sul sito).
:::
```

Regole:
- `{#slug L2}` dopo il titolo: lo slug è l'ancora del link, `L2` è il primo livello in cui il paragrafo compare.
- I livelli dei blocchi sono `1`, `2`, `3`, `4` o intervalli come `2-4`, `3-4`, `2-3`. Ogni paragrafo deve avere testo e riassunto a ogni livello, dal suo primo fino al 4.
- Ogni blocco `:::` va chiuso con una riga che contiene solo `:::`. Niente testo fuori dai blocchi.
- `contenuti/scaletta.js` è la scaletta: se aggiungi, togli o rinomini un paragrafo, aggiornala, altrimenti il controllo segnala la differenza (è solo un avviso utile, non blocca la build).

## Pubblicare

Ogni commit su `main` fa ripartire Vercel, che ricostruisce il sito da solo. Se la build fallisce (un blocco non chiuso, un livello sbagliato), Vercel mostra l'errore e lascia online la versione precedente.

In locale: `npm install`, poi `npm run check` per controllare e `npm run build` per generare `public/`.
