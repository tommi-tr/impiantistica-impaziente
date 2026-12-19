---
n: 6
chiave: Canale
titoli: ["Un cavo, un canale", "Il canale", "Il canale", "Il canale, pezzo per pezzo"]
---

::: intro 1
Un cavo, un canale. Imposta il gain con il [[PFL]], alza il cursore, e hai finito. Per ogni sorgente ripeti la stessa routine.
:::

::: intro 2-4
Il canale è la striscia verticale dove ogni sorgente viene sistemata prima di finire nel main. Sono tante manopole, ma si leggono **dall'alto in basso**, nello stesso ordine in cui il segnale le attraversa: entra in cima, scende, esce in fondo. Se capisci una striscia le capisci tutte e 22. Al livello 3 vediamo cosa fa ogni manopola. Al livello 4 apriamo il manuale: dB, Hz, soglie, e le ricette per voce, chitarra e cajón.
:::

## Il canale dall'alto in basso: la mappa {#canale-mappa L2}

> riassunto 2-4: Ordine sul mixer, dall'alto: ingressi, insert, gain, low cut, EQ, mon, fx, pan, OL, mute, assign, PFL, cursore. Il segnale scende come te.

::: 2-4
Prima di entrare nei dettagli, ecco la striscia di un canale mono **dall'alto in basso**, nello stesso ordine in cui il segnale la attraversa. Tienila come indice del capitolo.

| Dall'alto | Cosa | Dove ne parliamo |
|---|---|---|
| 1 | Ingresso: cannon e jack | Ingresso |
| 2 | Insert (jack in basso). Sui canali 11-14 c'è il compressore | Insert, Compressore |
| 3 | [[GAIN]] | Gain |
| 4 | [[LOW CUT]] (tasto) | Low cut |
| 5 | [[EQ]]: HI, MID, FREQ, LOW | EQ |
| 6 | [[MON]] 1 e 2 | MON |
| 7 | [[FX]] | FX |
| 8 | [[PAN]] | PAN |
| 9 | Led [[OL]] | OL |
| 10 | [[MUTE]] | MUTE |
| 11 | Assegnazioni: [[L-R]], 1-2, 3-4 | Assegnazioni |
| 12 | [[PFL]] solo | Gain, PFL |
| 13 | **Cursore** | Cursore |

Le **strisce stereo** hanno quasi gli stessi comandi: niente insert né compressore, il PAN si chiama BAL, il medio non ha la manopola di frequenza e il low cut c'è solo dove c'è il microfono (15/16 e 17/18).
:::

::: 4
Per chi usa il manuale ufficiale, la stessa lista con i numeri dei comandi (sezioni 5-27): ingressi microfono (5), ingressi linea (7) e stereo (8), insert (9), gain (10), low cut (12), EQ hi/mid/freq/low (13-17), aux mon (18), aux fx (19), pan/bal (20), OL (21), mute (22), assign (23), PFL solo (24), cursore (25), compressore (26), switch USB (27). Elettricamente, però, il segnale passa in questo ordine: **ingresso, gain, low cut, insert (o compressore), EQ, (derivazioni per OL e PFL), mute, (aux mon), cursore, (aux fx), pan, assign**. L'ordine sul pannello è un po' diverso da quello elettrico, per comodità delle dita: la mappa vera è lo schema a blocchi del capitolo 5 (*Schema a blocchi: il viaggio del segnale dentro il mixer*).
:::

::: fig canale-mappa 2-4
Didascalia: La striscia del canale, dall'alto in basso.
Disegno: pannello di un canale mono in verticale. Dall'alto, nell'ordine del mixer: i tre fori (cannon, jack, insert), gain, tasto low cut, le quattro manopole EQ (HI, MID, FREQ, LOW, ciascuna con il nome), MON 1 e 2 (affiancate e numerate), FX, PAN, led OL, MUTE, tre tasti di assegnazione, PFL, cursore. A destra un numero cerchiato da 1 a 13 con il nome, come nella tabella. Una freccia a sinistra lunga tutto il canale: "il segnale scende". Si ispira alla vista "Channel Strip" a pag. 9 del manuale.
:::

## Ingresso: cannon o jack, mai tutti e due {#ingresso L1}

> riassunto 1: Ricorda: metti in ogni canale un solo cavo, cannon oppure jack, mai tutti e due.
> riassunto 2-3: In alto ci sono tre buchi: cannon, jack, insert. Usa uno dei primi due. Un canale, un segnale.
> riassunto 4: Mic e linea condividono il preamplificatore: il cannon (con 48V) è per i microfoni, il jack (senza 48V) è per le sorgenti di linea. Mai collegare entrambi.

::: 1
1. Attacca il microfono con un cavo **cannon** nel buco in alto.
2. Attacca strumenti e computer con un cavo **jack** nel buco sotto il cannon.
3. Metti **un solo cavo** per canale, mai due.
:::

::: 2-4
Il segnale entra nel canale dall'alto mediante un ingresso **cannon** o **jack**. Nella parte alta del canale sono infatti presenti tre buchi: cannon, jack, jack (dall'alto in basso). Il segnale entra dal cannon o dal jack che sta sotto il cannon; il jack più in basso (l'**insert**) lo ignoriamo.

In un canale numerato ci va **un solo segnale**, quindi un solo cavo. Nel canale 1 ci va un cavo, nel canale 2 ci va un cavo... Nella striscia doppia 21/22 posso mettere due cavi, perché nonostante la striscia sia una sola i canali sono due.

Chi va dove:
- **microfoni a cavo:** cavo cannon-cannon dal microfono al cannon del canale;
- **microfoni aerei:** il cavo parte dalla base (la stazione) e va nel mixer;
- **strumenti:** cavo diretto, cannon o jack a seconda dell'uscita;
- **computer o telefono:** il cavo con i due jack grandi (se il segnale è stereo), nelle strisce doppie, così un computer = una striscia;
- **chitarra o basso senza preamplificatore:** prima una DI box, poi il cannon (il perché al livello 4).

Se hai la scelta, usa le strisce giuste per la sorgente: le voci nei canali con il compressore (11-14), il computer nelle strisce doppie. E segnati chi hai messo dove: a metà spettacolo "qual era il canale del presentatore?" non è una bella domanda.
:::

::: 4
Nei canali mono il cannon e il jack sono **due porte per lo stesso preamplificatore** (lo stesso [[GAIN]] li regola tutti e due). Quello che cambia:
- il **cannon** riceve il segnale microfonico, con un guadagno da 0 a +50 dB, e **riceve il 48V**;
- il **jack** (bilanciato TRS o sbilanciato TS) riceve un segnale di linea, con un guadagno da -20 a +30 dB, e **non riceve il 48V**.

Se inserisci due cavi nello stesso canale, le due sorgenti finiscono nello stesso preamplificatore con un solo gain per tutte e due: una sarà troppo forte o l'altra troppo debole, e non le separi più. Quindi: **un cavo, un canale**.

**Prima del 48V:** controlla sempre la posizione del tasto [[48V]] prima di collegare un microfono (e tieni abbassato il [[MAIN MIX]], per evitare "pop" nelle casse). Non collegare al cannon microfoni a nastro o sbilanciati con il 48V acceso, né strumenti, a meno che tu non sappia per certo che è sicuro.
Impedenza d'ingresso dichiarata dal manuale: cannon microfono 3,3 kΩ, ingressi di linea almeno 20 kΩ (cosa vuol dire: *Impedenza, in due parole*, capitolo 1). Livello massimo accettato da qualsiasi ingresso: +22 dBu.
:::

::: fig ingresso 1-4
Didascalia: Dove collegare: il cannon, il jack e l'insert da non toccare.
Disegno: ingrandimento della parte alta di un canale mono con i tre buchi in verticale. Cannon con freccia e scritta "microfoni (48V se serve)", jack con freccia "strumenti, computer, linea", insert con una X e "non usare". Sotto, un cavo cannon e un cavo jack con un divieto sul "tutti e due nello stesso canale: mai". Si ispira al disegno "Mic Inputs / Line Inputs" a pag. 8-9 del manuale.
:::

## Il terzo buco (insert): ignoralo {#terzo-buco L1}

> riassunto 1: Ricorda: non toccare il jack in basso.
> riassunto 2-4: Il terzo buco è l'insert, serve per collegare processori esterni. Non usarlo: un jack normale dentro interrompe il segnale.

::: 1
Non usare il jack più in basso, quello sotto il cannon e il jack d'ingresso. Lascialo vuoto.
:::

::: 2-4
Il terzo foro jack (l'**insert**) ignoriamolo, non va usato. Serve per infilare un altro apparecchio (compressore, gate...) in mezzo al canale: roba da chi sa cosa fa. Se ci infili un cavo a caso, il segnale del canale può interrompersi: il microfono è collegato, il gain è giusto, e non si sente niente. Mezz'ora persa a cercare il guasto, garantita.

C'è solo sui canali 1-10. Nei canali 11-14 al suo posto c'è un compressore (dal livello 3 vediamo cos'è).
:::

## Gain con il PFL: lucine verdi, mai rosse {#gain-con-pfl L1}

> riassunto 1: Ricorda: premi [[PFL]], suona forte, gira [[GAIN]] fino al verde, mai rosso.
> riassunto 2-3: Il gain regola quanto il segnale è potenziato all'ingresso. Con il PFL premuto le lucine a destra mostrano il livello: tienile verdi e non rosse.
> riassunto 4: Il gain regola il preamplificatore. Con il PFL il meter sinistro mostra il canale prima del cursore: punta al led "0" (level set), qualche picco poco sopra e mai OL.

::: 1
1. Abbassa il cursore del canale.
2. Premi [[PFL]] in fondo al canale.
3. Fai suonare la sorgente come durante lo spettacolo (voce forte, strumento a volume normale).
4. Gira [[GAIN]] finché le lucine verticali a destra stanno nel **verde**.
5. Non arrivare mai al **rosso**.
6. Togli il [[PFL]].
:::

::: 2-4
Una volta che il segnale è entrato, subito sotto incontra il **gain**. Per capire di cosa si tratta salteremo da una parte all'altra del mixer, abbiate pazienza.

Il gain è la potenza che il segnale deve acquistare grazie al mixer. **Non è il volume** di uscita del segnale dal canale (che vediamo dopo)!

Per regolare la potenza, ovvero il gain:
1. Premi il pulsante **PFL SOLO** in fondo al canale. Le lucine verticali alla destra del mixer (i meter) indicheranno il gain di quel canale (del canale in cui è premuto il PFL). A conferma che le lucine stanno indicando il PFL si accende anche la spia **RUDE SOLO** e si illumina una sola colonna di lucine.
2. **Prova lo strumento**, cioè fai arrivare un segnale audio al mixer: parla nel microfono, suona, fai partire il brano.
3. Gira la manopola di gain in modo che le lucine siano **più verdi possibili ma non arrivino al rosso**.

Regolare bene il gain di ogni canale è essenziale, altrimenti durante lo spettacolo fischierà tutto. Può comunque capitare che durante lo spettacolo qualcosa fischi: in questi casi ricontrolla i gain.

Un dettaglio importante: **regola il gain con il segnale vero**, cioè con la voce forte come canterà davvero, o lo strumento al volume dello show. Se lo regoli con il "prova, prova, sa, sa" sussurrato, alla prima urlata va tutto nel rosso.
:::

::: 3-4
Il gain è la **sensibilità d'ingresso**: serve a portare i segnali, che arrivano con livelli diversissimi (un microfono dà pochi millivolt, un computer quasi un volt), tutti allo stesso livello "di lavoro" dentro il mixer. Troppo gain: distorce (clip), e nessun cursore lo ripara. Troppo poco: il segnale è debole e, quando lo alzi dopo con il cursore, alzi anche il fruscio.

Come capire "più verdi possibili": sul mixer di riferimento il led "0" del meter di sinistra ha accanto la scritta **LEVEL SET**. È lì che vuoi i picchi mentre regoli il gain con il PFL. Qualche lampo sopra va bene; il rosso in cima (OL) no.
:::

::: 4
Il manuale ufficiale propone la stessa procedura (sezione "Getting Started", punti 8-13): collega la sorgente, premi il PFL, **fai suonare la sorgente come farà durante l'uso normale** (altrimenti dovrai riaggiustare il gain nel mezzo del set, con tutti che ti guardano), regola il gain finché il led OL del canale non si accende nemmeno nei passaggi più forti, poi premi [[L-R]], alza il cursore del canale a "U" e porta lentamente il main a un volume comodo. Ripeti per ogni canale. Se vuoi ascoltare in cuffia mentre regoli, alza il volume cuffie **piano**.

Escursioni del gain, tabella e consigli per ogni tipo di sorgente: *Il gain nei dettagli: microfono, linea, strumento*, più avanti.
:::

::: fig gain-pfl 1-4
Didascalia: Regolare il gain: PFL premuto, lucine nel verde.
Disegno: a sinistra il canale con PFL (passo 1) e GAIN (passo 2) evidenziati e numerati. A destra il meter a due colonne (passo 3): colonna sinistra accesa dal basso fino al led "0" (level set), destra spenta, fascia verde chiara sotto lo 0, scritta "OL: mai" in cima e una freccia che indica il led 0 ("i picchi arrivano qui"). In basso il led RUDE SOLO acceso (PFL attivo). Si ispira ai meter a pag. 19 e al disegno "Parti utili per regolare il gain".
:::

## MUTE prima di staccare un cavo {#mute-prima-di-staccare L1}

> riassunto 1: Ricorda: prima di staccare un cavo, il canale va in muto.
> riassunto 2-4: Un cavo staccato (o attaccato) con il canale aperto fa un botto nelle casse. Prima premi [[MUTE]], poi tocca i cavi.

::: 1
**Prima di staccare un cavo, premi [[MUTE]] su quel canale.**
:::

::: 2-4
Prima di staccare un cavo, assicurarsi che il canale sia in muto. (!) Staccare o attaccare un cavo con il canale aperto produce un colpo secco nelle casse: il pubblico salta sulla sedia, e le casse, a forza di colpi, non ringraziano. Vale anche quando attacchi: prima mute, poi cavo, poi (se serve) togli il mute.
:::

::: 4
Il colpo ("thump") nasce da un cambio improvviso di tensione all'ingresso del preamplificatore, che l'amplificatore e le casse si ritrovano moltiplicato. Il mute interrompe il canale **dopo** il preamplificatore, l'insert e l'EQ, ma prima delle mandate aux, del cursore, del pan e delle assegnazioni: il colpo non arriva né al main né alle spie. Con il 48V attivo la regola vale doppio (le precauzioni del manuale sono in *Ingresso: cannon o jack, mai tutti e due*). E il 48V stesso si accende o si spegne a volumi giù, non mentre qualcuno canta.
:::

## Il cursore: più su, più forte {#cursore-piu-su L1}

> riassunto 1: Ricorda: premi [[L-R]] e porta il cursore a "U". Alzalo per più volume, abbassalo per meno.
> riassunto 2-4: Il cursore è il volume del canale. In fondo non senti niente, a "U" il segnale passa invariato, in cima c'è un po' di extra.

::: 1
1. Premi [[L-R]] sopra il cursore (senza, il canale non va alle casse).
2. Alza il cursore fino al segno **U**.
3. Alzalo ancora per far sentire di più, abbassalo per far sentire di meno.
:::

::: 2-4
Il cursore in basso regola il **volume del canale**, quindi quanto si sente in uscita la sorgente del canale. Eh niente, se lo alzi senti di più, se lo abbassi senti di meno. Se al minimo non senti niente. Se al massimo probabilmente fischia o rompe qualcosa.

C'è un segno **U** sulla corsa del cursore: significa "unity gain", cioè il segnale passa **senza essere né alzato né abbassato**. È la posizione di partenza giusta. Se il suono è troppo forte o troppo piano con il cursore a U, di solito non è colpa del cursore, ma del gain (controlla quello).

E se il cursore è su, il gain è giusto e non si sente niente? Guarda il tasto [[L-R]] sopra il cursore: se non è premuto, il canale non va alle casse.
:::

::: 4
Sopra la "U" il cursore ha ancora +10 dB di riserva: numeri, scala e trucchi in *Il cursore e la scala in dB*, in fondo al capitolo.
:::

## Gain non è volume (!) {#gain-non-e-volume L2}

> riassunto 2-4: Gain e volume sono cose diverse: il gain si regola con il PFL, anche con il cursore giù o il canale in muto. Non si usa per "alzare un po'".

::: 2-4
Il **gain** è quanto il segnale viene potenziato **all'ingresso**. Il **volume** (il cursore) è quanto del canale mandi poi in uscita. Sono cose diverse (!).

Una conseguenza comoda: si possono regolare i gain anche dei canali con volume basso o muti. Per regolare il gain non c'è bisogno di sentire niente, basta premere PFL, guardare le lucette verticali e girare la manopola di gain. Il pubblico non si accorge di nulla.

E una conseguenza pericolosa: **non usare il gain per alzare il volume di un canale** durante lo spettacolo. Se il canale è troppo basso, alza il cursore. Se il cursore è già in cima e il canale è comunque basso, allora forse il gain era troppo basso fin dall'inizio: rifallo con il PFL.
:::

::: 3-4
Un'analogia: il gain è il rubinetto sotto il lavandino (decide quanta acqua entra nel tubo, una volta per tutte), il cursore è il rubinetto sopra (quello che apri e chiudi mentre ti lavi le mani). Se il rubinetto di sotto è mezzo chiuso, anche aprendo del tutto quello di sopra l'acqua è poca; se è aperto troppo, il tubo scoppia. Il segnale è lo stesso: dal gain dipende quanto "spazio" hai prima che il segnale distorca.
:::

## Il meter del PFL e la spia RUDE SOLO {#meter-pfl-rude-solo L2}

> riassunto 2-4: Il PFL manda il canale sul meter di sinistra e sulle cuffie e accende la spia RUDE SOLO, per ricordarti che non stai sentendo il mix normale.

::: 2-4
Le lucine che hai guardato per il gain si chiamano **meter**. Di solito mostrano il main; quando premi un PFL smettono e ti fanno vedere **solo il livello di quel canale**. La spia che si accende a conferma è una grossa luce rossa che lampeggia, la **RUDE SOLO**. "Rude" vuol dire "maleducata": si accende per ricordarti che stai ascoltando in solo e non il mix normale. È maleducata ma ha ragione: se te ne dimentichi, ti sembra che il mixer sia guasto.

Nel mixer di riferimento le lucine sono due colonne di 12 led. Con il PFL premuto si illumina solo la colonna di **sinistra**: l'altra resta spenta.

**Quando hai finito, controlla che la spia RUDE SOLO sia spenta**: se lampeggia ancora, c'è un PFL premuto da qualche parte.
:::

::: 3-4
Il PFL (*pre-fader listen*, ascolto prima del cursore) preleva il segnale **prima del cursore e dopo l'EQ** e lo manda, al posto di quello che stavi ascoltando, alla **cuffia** e alle uscite **CR** (control room), oltre che al meter di sinistra. Il volume della cuffia e delle uscite CR è la manopola **CR / PHONES**. Il meter, invece, non dipende da quella manopola: vedi il livello vero del canale, comunque sia il volume nelle cuffie.

Il PFL **non cambia** quello che esce dal main: il pubblico non sente niente di strano mentre tu fai il solo.
:::

::: 4
Dal manuale:
- il PFL è "pre-fader, post-EQ" e il **mute non lo influenza**: puoi regolare un canale in muto;
- il PFL preleva il segnale **prima** del cursore: se il cursore è molto sotto la "U", il PFL non lo sa e manda alla cuffia, ai meter e alle uscite CR un segnale come se il cursore fosse a U. "Può alzare qualche sopracciglio";
- prima di cambiare quello che ascolti in cuffia (e quindi anche prima di premere un solo), il manuale vuole la manopola **CR/PHONES** tutta giù: un canale in solo può arrivare molto forte, e le orecchie sono due e basta;
- ogni colonna del meter ha 12 led, da **-30** (in basso) a **0** (a metà) a **+20, OL** (in cima), con i colori "da semaforo": verde, giallo, rosso;
- a mix fatto, sul main, il manuale consiglia picchi tra **0 e +6**: la maggior parte degli amplificatori satura intorno a +10 dBu.
:::

::: fig pfl-meter 2-4
Didascalia: Il meter a due colonne, con PFL premuto e RUDE SOLO acceso.
Disegno: il meter verticale a due colonne da 12 led ciascuna, intestate "sinistra" e "destra". Colonna sinistra con i led accesi dal basso fino a "0", colonna destra tutta spenta. Le scritte dei led: OL (+20), +15, +10, +6, +3, 0 (con la dicitura "level set"), -2, -4, -7, -10, -20, -30. Sotto, il led RUDE SOLO acceso di rosso con un fumetto che lo indica: "PFL premuto: il meter mostra un solo canale". Si ispira al disegno a pag. 18-19 del manuale.
:::

## Un PFL alla volta {#un-pfl-alla-volta L2}

> riassunto 2-4: Premi un solo PFL alla volta: il gain si regola per ogni canale separatamente.

::: 2-4
Premere **un solo PFL alla volta**, ovvero fare questa regolazione per ogni singolo canale separatamente. Il meter mostra quello che gli arriva: se due PFL sono premuti ti mostra la somma, e non capisci più di chi è il segnale (e regoli il gain del canale 3 guardando il canale 7). Quindi: premi, regola, togli. Poi il canale successivo.
:::

::: 3-4
Con più PFL premuti i segnali si sommano nel solo. È una funzione voluta (il "solo" multiplo serve a sentire insieme due o tre canali in cuffia), ma durante la regolazione del gain ti inganna: il meter ti mostra un livello che non è di nessun canale in particolare.
:::

## MUTE batte il cursore, BREAK batte MUTE {#mute-batte-cursore L2}

> riassunto 2-4: MUTE azzera il canale senza spostare il cursore. BREAK zittisce tutti i canali insieme.

::: 2-4
Il pulsante **MUTE** sopra il cursore azzera il volume di quel canale, senza la necessità di spostare il cursore al minimo. Il MUTE è quindi **dominante** sul cursore di volume. Comodo: il cursore resta dov'era, riattivi il canale e il suo volume è già a posto.

Alla destra del mixer, accanto alla scritta MAIN, c'è il pulsante **BREAK** (mutes all ch). Serve per mettere in muto **tutti i canali** indifferentemente dai singoli cursori o MUTE dei canali. Si può quindi dire che **BREAK domina su MUTE**. Lo usi tra un pezzo e l'altro, o durante la pausa, per non avere microfoni aperti (e sorprese) quando nessuno parla.

BREAK può essere comodo nel caso fischi tutto e non si sappia da che parte è il problema: si mette tutto in muto con BREAK, poi con i singoli MUTE, poi si riprende gradualmente finché non si trova il canale che dà problemi. (Ne riparliamo nel capitolo 12, *Fischia!*)
:::

::: 3-4
In ordine di "potere": **BREAK > MUTE > cursore**. Il cursore abbassa un canale, il MUTE lo spegne, il BREAK li spegne tutti. Quando il BREAK è attivo si accende il suo led: se dal mixer non esce niente e non capisci perché, guarda lì per primo.

Ma i due muti non zittiscono le stesse cose:
- il **MUTE** spegne il canale **ovunque**: main, sub, e anche le mandate verso spie ed effetti;
- il **BREAK** spegne i canali verso il main (e la cuffia), ma **non** le spie e gli effetti: le uscite Mon Send e FX Send continuano a suonare. Quindi se a fischiare è la spia, il BREAK non ti salva: lì servono i MUTE (o il master delle spie, capitolo 7).
:::

::: 4
Il manuale lo chiama tasto "prenditi una pausa": silenzia microfoni e ingressi di linea verso main, CR e cuffie quando la band è tra un set e l'altro, così "nessun contestatore o cantante di karaoke abusivo prende d'assalto il palco nell'intervallo". La musica di sottofondo invece passa: gli ingressi Tape (RCA) e il ritorno dal computer (sezione 2-Track Return) non sono canali, e il BREAK non li tocca. Comodo: BREAK, parte la musica dal computer, tutti a prendere il caffè. Occhio però: se il computer entra nella striscia 21/22 (dai jack o con il tasto USB), quello è un canale a tutti gli effetti, e il BREAK zittisce anche lui.

Specifiche del manuale: con MUTE o BREAK il segnale residuo a 1 kHz è tra -90 e -100 dBu, cioè silenzio vero (con il cursore tutto giù, invece, -75 dBu: un filo di segnale c'è ancora, ma non lo sentirai).
:::

## Low cut per i panoramici {#low-cut-panoramici L3}

> riassunto 3-4: Il low cut taglia i bassi inutili. Premilo sui microfoni, soprattutto sui panoramici, dove entra facilmente rumore di fondo.

::: 3-4
Il **low cut** cancella alcune frequenze di sottofondo: i bassi più bassi, quelli che non ti interessano. È utile attivarlo (cliccando il bottoncino) per i panoramici/ambientali, in cui entra facilmente rumore di fondo (passi sul palco, il camion che passa fuori, il treppiede urtato).

Come regola pratica: su un **microfono** (gelato o panoramico) il low cut ci sta quasi sempre. Non ci sta su **strumenti con bassi veri**: basso, cassa della batteria, tastiere con bassi profondi. Il tasto c'è sui canali con ingresso microfono (1-14, 15/16 e 17/18).
:::

## EQ: alti, medi, bassi {#eq-alti-medi-bassi L3}

> riassunto 3-4: Quattro manopole: HI (alti), MID (medi), FREQ (quali medi), LOW (bassi). A metà non fanno niente. Pochissime modifiche.

::: 3-4
In questa sezione con 4 manopole si regolano **alti, medi e bassi** del segnale in ingresso. È un vero e proprio equalizzatore, come quelli che si trovano su cellulari o computer. Agisce solo sul canale in cui si trova.

- **HI:** gli alti (acuti, "luce", sibilanti).
- **MID:** i medi (la parte che definisce la voce, il "corpo").
- **FREQ:** quali medi stai regolando (sposta il punto del MID).
- **LOW:** i bassi (il "pugno").

A metà (nello scatto centrale) le manopole non cambiano niente. Giri a destra: aumenti quella zona. Giri a sinistra: la riduci.

Non andrebbe toccato tanto: **lascia le manopole a metà** finché non hai una ragione per muoverle (e "vediamo cosa succede" non è una ragione, durante lo spettacolo). Un'EQ tutta al massimo fa solo poltiglia. Sulle strisce stereo la manopola FREQ non c'è: il medio è fisso.
:::

::: fig eq 3-4
Didascalia: Le quattro manopole dell'EQ e le zone di frequenza che regolano.
Disegno: in alto le quattro manopole impilate nell'ordine del canale (HI, MID, FREQ, LOW), tutte a metà con la tacca evidenziata. Sotto tre barre su un asse delle frequenze logaritmico (20 Hz, 100, 1k, 10k): HI sopra 12 kHz, MID da 100 Hz a 8 kHz (la sposta FREQ), LOW sotto 80 Hz. Si ispira ai grafici EQ a pag. 12 del manuale.
:::

## MON: quanto canale va nelle spie {#mon-spie L3}

> riassunto 3-4: Le manopole MON decidono quanto del canale va nelle spie. A metà sono neutre; alza solo su richiesta del musicista.

::: 3-4
Le cosiddette **spie** sono le casse audio dedicate alla scena, cioè utili ai musicisti e agli attori, non al pubblico. Un musicista ha necessità diverse dal pubblico: magari deve sentire di più il proprio strumento rispetto a quanto lo deve sentire il pubblico.

A questo mixer si attaccano **due spie** e il volume del canale che deve andare a ciascuna spia è regolato dalle manopole **MON 1** e **MON 2**.

Quindi se al canale arriva la chitarra e il chitarrista vuole più chitarra nella propria spia (la MON 1, per esempio), ma il pubblico ne ha già abbastanza, alzo MON 1 dal canale della chitarra. **Non cambia il volume per il pubblico.**

E vale anche al contrario: il cursore del canale **non cambia** quello che arriva alle spie. Le MON prendono il segnale prima del cursore (si dice *pre-fader*): puoi abbassare la chitarra in sala e il chitarrista nella spia non se ne accorge. Il [[MUTE]] invece sì: un canale in muto sparisce anche dalle spie.

Se non ci sono richieste, lascia le manopole MON allo stesso livello in ogni canale (**a metà**, sul segno centrale, che è il guadagno unitario). Le richieste arrivano, tranquillo: di solito con il cantante che ti guarda, indica la spia e alza il pollice. (Il manuale fa notare che il pollice verso il basso non si vede mai.)
:::

## FX: quanto effetto sul canale {#fx-canale L3}

> riassunto 3-4: La manopola FX decide quanto effetto (riverbero, eco...) ha quel canale. Se non lo vuoi, minimo.

::: 3-4
Gli **effetti** sono modifiche della sorgente audio (riverbero, eco, ecc.). La manopola **FX** del gruppo AUX del canale regola la **quantità di effetto nel singolo canale**. Nel nostro mixer si sceglie un unico effetto per tutti i canali, scenderemo nei dettagli nel capitolo 8 (la storia degli effetti non finisce sul canale).

Se non si vogliono usare gli effetti, tenere la manopola **al minimo** (in basso a sinistra).

Un esempio: vuoi un po' di riverbero sulla voce del cantante e niente sulla chitarra. Alzi FX sul canale della voce e lo lasci al minimo su quello della chitarra.

A differenza delle MON, la mandata FX prende il segnale **dopo** il cursore (*post-fader*): se abbassi il cursore della voce, si abbassa anche il suo riverbero. Ed è giusto così: abbassi la voce, non vuoi che resti l'eco da sola come un fantasma.
:::

## PAN: destra e sinistra (e il treno che passa) {#pan L3}

> riassunto 3-4: PAN sposta il canale a sinistra, al centro, a destra. Al centro è la scelta giusta quasi sempre.

::: 3-4
Generalmente si collegano due casse o due gruppi di casse, alla destra e alla sinistra del palco. In inglese destra e sinistra sono *left* e *right*, indicate nel mixer come **L** e **R**.

È possibile aumentare il volume di un canale da un lato o dall'altro del palco usando la manopola di **PAN**. Agli estremi della manopola la sorgente del canale va tutta a destra o tutta a sinistra. Nel mezzo è bilanciato. Quindi se non si ha necessità di qualche effetto destra/sinistra (quasi sempre), **tieni PAN a metà**.

Un effetto destra/sinistra può essere per esempio simulare il **passaggio di un treno**. Se il suono del treno in passaggio è costante, si "panna" da destra a sinistra (si gira lentamente la manopola) per far avere l'effetto che il treno sia passato da destra a sinistra. Il pubblico gira la testa. Soddisfazione.

Sulle strisce stereo la manopola si chiama **BAL**: lasciala al centro, se no il computer suona da una parte sola.
:::

::: fig pan 3-4
Didascalia: PAN: tutto a sinistra, al centro, tutto a destra.
Disegno: manopola PAN al centro con tre posizioni disegnate: ore 7 (L), ore 12 (centro, scatto), ore 17 (R). Sotto ciascuna una coppia di casse sinistra/destra con onde sonore: tutte a sinistra, bilanciate, tutte a destra. In basso un piccolo treno che passa da destra a sinistra con una freccia, collegata alla manopola che gira.
:::

## Compressore sui canali 11–14 {#compressore-11-14 L3}

> riassunto 3-4: Sui canali 11-14 il compressore ammorbidisce i picchi di volume. Usalo per i microfoni (voci che urlano): manopola da OFF in su.

::: 3-4
Il compressore non è presente in tutti i canali ma solo in **11, 12, 13 e 14**, al posto dell'insert (il jack che ignoriamo).

A cosa serve? **Limita il volume in ingresso** alla soglia impostata con la manopola: quando la voce supera una certa forza, il compressore la "schiaccia" automaticamente. È particolarmente utile per i microfoni che possono fischiare o che possono essere usati da gente che urla a caso.

Quindi è consigliato **dedicare i canali con compressore ai microfoni** (cantanti, parlato).

Come si usa: manopola tutta a sinistra = **OFF** (nessuna compressione). Giri a destra e il compressore comincia a lavorare sui picchi, sempre di più fino a **MAX**. Prima il gain, poi il compressore. Se non sai cosa fare, lasciala spenta: un compressore spento non ha mai rovinato nessuno spettacolo.
:::

::: fig compressore-semplice 3-4
Didascalia: Compressore spento e acceso: i picchi si abbassano.
Disegno: due forme d'onda una sopra l'altra. In alto: voce con picchi molto alti (una linea orizzontale tratteggiata "limite" attraversata dai picchi). In basso: la stessa voce con i picchi abbassati sotto la linea. Al centro la manopola COMP con le posizioni OFF e MAX e una freccia "più a destra = più compressione".
:::

## Assegnazioni: main o sub {#assegnazioni L3}

> riassunto 3-4: I tre tasti sopra il cursore decidono dove va il canale: L-R è il main (premilo sui canali che usi), 1-2 e 3-4 sono i sub. Se non premi nulla, il canale non arriva in sala.

::: 3-4
Sopra il cursore di ogni canale ci sono tre tasti, le **assegnazioni**: dicono **dove** manda il suo segnale il canale.

- **L-R** (nel manuale: *main mix*): il segnale va nel main, cioè alle casse. È quello che premi normalmente.
- **1-2** e **3-4**: il segnale va nei **subcanali** (gruppi). I sub servono per raggruppare più canali (per esempio tutti i coristi) e regolarli con un solo cursore. Se non ti serve, ignorali.

Come si usa nelle serate normali: premi **L-R** su ogni canale che vuoi sentire in sala; lascia 1-2 e 3-4 liberi.

**Attenzione:** se nessun tasto di assegnazione è premuto, il canale **non arriva né al main né ai sub**: il gain è giusto, il cursore è alto e in sala non senti niente. (Nelle spie magari sì, perché le MON prendono il segnale prima del cursore e delle assegnazioni: ecco perché il chitarrista giura che il suo canale funziona.) Tra i primi sospetti quando "un canale non si sente": controlla le assegnazioni.
:::

::: 4
Le assegnazioni lavorano insieme al [[PAN]]. Con il PAN tutto a sinistra, il segnale va al main L, al sub 1 o al sub 3 (a seconda dei tasti premuti); con il PAN tutto a destra, va al main R, al sub 2 o al sub 4. Le coppie 1-2 e 3-4 sono quindi coppie stereo. Se mandi un canale a un sub e poi il sub torna nel main, **non premere anche L-R**: il segnale arriverebbe due volte nel main (una diretta e una dal sub) e il cursore del sub non lo controllerebbe più davvero.

Gli usi dei sub (e come riportarli nel main con i tasti sopra i loro cursori) sono nel capitolo 7, *Sub 1–4: gruppi per voci, strumenti, coro*.
:::

::: fig assegnazioni 3-4
Didascalia: I tre tasti di assegnazione e dove portano.
Disegno: i tre tasti L-R, 1-2, 3-4 in basso sul canale. Da ciascuno parte una freccia: L-R verso un blocco "MAIN (casse)", 1-2 verso "SUB 1-2" e 3-4 verso "SUB 3-4". Un piccolo cerchio sul PAN con la scritta "sinistra: L / sub 1 / sub 3; destra: R / sub 2 / sub 4".
:::

## Line, Hi-Z e il led di livello {#line-hi-z-led L4}

> riassunto 4: Il jack del canale è un ingresso di linea; l'ingresso Hi-Z per chitarre non c'è su questo modello (serve una DI box). Il "led di livello" è sul meter, non sul canale.

::: 4
Sul mixer di riferimento (ProFX22v2) il jack di ogni canale mono è un ingresso **di linea**. Non ha un interruttore "Hi-Z": il manuale descrive l'interruttore **Line / Hi-Z** solo sui modelli piccoli (8 e 12), e solo sul canale 1. Sul 22v2 se vuoi collegare una chitarra o un basso passivi devi usare una **DI box** (capitolo 4, *Chitarre e bassi: l'ingresso Hi-Z e la DI box*): senza, il suono viene spento e senza alti, e nessuna EQ lo resuscita.

**Linea vs Hi-Z:** un ingresso di linea ha un'impedenza d'ingresso relativamente bassa (nel mixer, almeno 20 kΩ) pensata per sorgenti che hanno un'uscita già forte e robusta (tastiere, computer, lettori). Un ingresso Hi-Z ("high impedance", alta impedenza) è pensato per strumenti passivi con pickup (chitarre, bassi) che non riescono a pilotare un ingresso a bassa impedenza senza perdere gli alti. Cosa significhi "impedenza": *Impedenza, in due parole*, capitolo 1.

**Il led di livello:** i modelli piccoli (8 e 12) hanno un led "level set" su ogni canale, perché non hanno il PFL. Il 22v2 non ce l'ha: il suo "level set" è il led "0" del **meter di sinistra** con il PFL premuto. Sul canale l'unico led è l'**[[OL]]** (sovraccarico), più avanti. Se leggi il manuale e cerchi il led "level set" sul tuo canale, non perdere tempo: non c'è.
:::

## Il gain nei dettagli: microfono, linea, strumento {#gain-dettagli L4}

> riassunto 4: Microfono 0/+50 dB, linea mono -20/+30 (U a ore 12), linea stereo -20/+20. Il gain agisce prima dell'EQ e del cursore.

::: 4
Il [[GAIN]] regola la sensibilità d'ingresso. Cosa fa dipende da quale ingresso stai usando.

| Ingresso | Sorgenti tipiche | Escursione del gain |
|---|---|---|
| **Cannon** (mic), canali mono 1-14 | microfoni dinamici, a condensatore, a nastro | **0 dB** (tutto giù) a **+50 dB** (tutto su) |
| **Jack** (linea), canali mono 1-14 | tastiere, computer, DI box, lettori | **-20 dB** (tutto giù) a **+30 dB** (tutto su), **U a ore 12** |
| **Jack stereo**, canali 19-22 | computer, tastiere stereo | **-20 dB** a **+20 dB** |
| **Strisce ibride** 15/16, 17/18 | un cannon + due jack di linea | il gain agisce **solo sul microfono** (0 / +50 dB); sui jack di linea non ha effetto: il loro livello lo regoli alla sorgente e con il cursore |

### L'attenuazione di 20 dB
Sui jack di linea mono il gain può anche **abbassare** il segnale di 20 dB (tutto giù): il manuale lo chiama "pad virtuale". È utile se la sorgente è molto forte (un computer a volume alto, una tastiera con uscita calda), o se pensi di dare molta EQ: meno rischio di far saturare il canale.

### Quanto gain serve?
- **Microfono dinamico a bocca (gelato):** serve parecchio gain. Una voce urlata arriva con più segnale di una parlata: regola con la voce **più forte** che userà.
- **Panoramico (a condensatore):** sta lontano dalle bocche, quindi di solito serve parecchio gain, e con il gain salgono anche fruscio e rumore di fondo: regola con cura e usa il low cut.
- **Linea (tastiera, computer):** poco o niente. Spesso il gain sta vicino a U (ore 12).
- **Strumento amplificato con DI box:** a seconda della DI, da poco a medio.

Sono indicazioni a spanne: la regola vera resta sempre "PFL, lucine verdi, mai rosse".

### Dove sta il gain nella catena
Il gain è il **primo** stadio dopo l'ingresso: tutto quello che viene dopo (low cut, insert, EQ, cursore) riceve il segnale già sistemato dal gain. Per questo il gain è l'impostazione più importante: un gain troppo basso fa risalire il fruscio quando alzi il cursore; troppo alto satura l'ingresso e nessun cursore potrà salvare il suono. Per approfondire (rumore, clip, headroom) vedi *La struttura del guadagno*, nel capitolo 1.

### Ordine consigliato
1. Cursore del canale giù, [[MUTE]] premuto (il PFL funziona lo stesso, e intanto in sala non esce niente), [[PFL]] premuto. Con il mute inserito il led [[OL]] del canale resta acceso: è normale, qui guardi il meter.
2. Fai suonare la sorgente a pieno regime.
3. Regola il gain: i picchi nel meter vanno intorno al led "0" (level set), qualche lampo sopra e **mai** in OL.
4. Togli il PFL e il mute, premi [[L-R]], alza il cursore a U.
5. Se manca volume in sala: è ora del cursore e del main, non del gain.
:::

::: fig gain-dettagli 4
Didascalia: La manopola del gain e le sue tre scale.
Disegno: in alto la manopola GAIN con i tre punti "tutta giù", "ore 12" e "tutta su". Sotto tre barre orizzontali allineate alla corsa della manopola: MIC (cannon) da 0 a +50 dB; LINEA mono (jack, canali 1-14) da -20 a +30 dB con U al centro (ore 12); LINEA stereo (jack, 19/20 e 21/22) da -20 a +20 dB con U al centro. Nota: sulle strisce 15/16 e 17/18 il gain agisce solo sul microfono. Si ispira alla pagina 11 del manuale ("U like unity gain").
:::

## Low cut a 100 Hz: cosa taglia {#low-cut-100hz L4}

> riassunto 4: Filtro passa-alto a 100 Hz, 18 dB/ottava, su tutti i canali mono. Si usa su ogni microfono tranne cassa, basso e sintetizzatori bassi.

::: 4
Il tasto [[LOW CUT]] inserisce un filtro **passa-alto** (*high-pass filter*, HPF): lascia passare le frequenze alte e taglia quelle basse. Dal manuale:
- si trova su **tutti i canali mono** (e sull'ingresso microfono delle strisce ibride);
- taglia sotto i **100 Hz**;
- con una pendenza di **18 dB per ottava**: ogni volta che dimezzi la frequenza il taglio aumenta di altri 18 dB (a 50 Hz circa 18 dB, a 25 Hz circa 36 dB, contando da 100 Hz). Non è un muro verticale: è una discesa.

### Quando usarlo
Il manuale lo raccomanda su **ogni microfono** tranne cassa della batteria, basso e suoni di sintetizzatore molto bassi: "a parte questi, laggiù non c'è molto che vuoi sentire".

### Perché fa bene
- **Toglie rumori sotto:** il rombo del palco, i colpi di microfono (maneggiandolo), i "pop" delle "p" e delle "b" sulla voce, il vento sul panoramico.
- **Aiuta contro il larsen:** meno bassi in giro significa meno energia in cui il feedback può innescarsi.
- **Risparmia potenza** all'amplificatore e alle casse: non spendi watt per riprodurre rumori che nessuno vuole sentire.
- **Ti permette di usare l'EQ sui bassi:** con il low cut attivo puoi dare un po' di LOW alla voce per "ingrossarla" senza amplificare anche i rumori sotto.

### Quando NON usarlo
Cassa, basso, tastiere con bassi profondi, tom molto gravi, il cajón (di solito): se il suono "serve" sotto i 100 Hz, il low cut lo rovina.

### Il nome
Si chiama "low cut" (taglia i bassi) ma è la stessa cosa dell'"HPF" o "high-pass" (lascia passare gli alti): sono due modi per dire lo stesso filtro.
:::

::: fig low-cut 4
Didascalia: Cosa fa il low cut: rampa sotto i 100 Hz.
Disegno: grafico di risposta in frequenza (asse x logaritmico 20 Hz-20 kHz, asse y in dB) con una linea piatta a 0 dB da 100 Hz in su che scende a destra verso sinistra con pendenza 18 dB/ottava. Segnare il punto 100 Hz, il punto 50 Hz (circa -18 dB) e 25 Hz (circa -36 dB). Aree sotto 100 Hz ombreggiate con le etichette "rombo, colpi di microfono, pop, vento". Sulla destra la scritta "NON per cassa e basso".
:::

## EQ a tre bande con medio sweep {#eq-tre-bande L4}

> riassunto 4: HI +/-15 dB a 12 kHz (shelving), LOW +/-15 dB a 80 Hz (shelving), MID +/-15 dB con FREQ da 100 Hz a 8 kHz (a campana). Sugli stereo il medio è fisso a 2,5 kHz.

::: 4
L'equalizzatore del canale mono ha tre bande, con un medio "semi-parametrico" (la frequenza si sposta). Valori dal manuale:

| Banda | Tipo | Frequenza | Escursione |
|---|---|---|---|
| **HI** | shelving (a scaffale) | sopra **12 kHz** | **±15 dB** |
| **MID** | peaking (a campana) | spostabile con **FREQ** da **100 Hz a 8 kHz** | **±15 dB** |
| **LOW** | shelving (a scaffale) | sotto **80 Hz** | **±15 dB** |

Tutte e tre sono "piatte" (nessun cambiamento) allo **scatto centrale**. Sulle **strisce stereo** il medio **non ha la manopola FREQ ed è fisso a 2,5 kHz**.

### Hi, Mid, Freq, Low
- **HI** (12 kHz e oltre): il "brillante", l'aria, la lucentezza dei piatti, delle voci, delle chitarre. Il manuale: serve ad aggiungere "sfrigolio ai piatti, trasparenza, un bordo a tastiere, voci, chitarre e pancetta che frigge". Abbassalo per ridurre le sibilanti ("s" troppo taglienti) o per mascherare il fruscio.
- **MID** (con **FREQ**): la zona più importante: quasi tutto ciò che identifica un suono sta qui. MID dice **di quanto** alzare o abbassare; FREQ dice **dove**.
- **LOW** (80 Hz e sotto): il "pugno" di cassa, basso, sintetizzatori grassi, e (dice il manuale) "cantanti maschi seri che mangiano carne cruda a colazione".

### Shelving e a campana
- **Shelving (a scaffale):** HI e LOW. Il circuito alza o abbassa **tutte** le frequenze oltre un certo punto (HI: tutto sopra i 12 kHz; LOW: tutto sotto gli 80 Hz). Disegna una "mensola": da un certo punto in poi la curva sale (o scende) e poi resta.
- **Peaking (a campana):** MID. Alza o abbassa **un gruppo di frequenze attorno a un centro**, formando una "collina" (o una "valle"). Più ti allontani dal centro, meno cambia.

### Togliere prima di aggiungere
Il manuale lo dice chiaro: con troppa EQ rovini tutto. Se metti al massimo l'EQ su ogni canale ottieni *mix mush*, poltiglia. Equalizza con delicatezza e usa **anche la parte sinistra delle manopole** (taglio), non solo la destra (aggiunta). E se ti accorgi di usare sempre tanta EQ sulla stessa sorgente, cambia la sorgente: sposta il microfono, prova un altro microfono, cambia le corde, cambia cantante... o fagli fare i gargarismi (sempre il manuale).

Perché togliere funziona meglio: se qualcosa è "fangoso", abbassare la zona del fango pulisce senza far salire il volume complessivo (e quindi senza avvicinarti al larsen). Alzare tutto il resto fa il contrario.

### Come trovare il punto da correggere (il "sweep")
1. Alza MID di circa +10 dB.
2. Ruota **FREQ** lentamente mentre la sorgente suona: noterai che a un certo punto il suono "esplode", diventa fastidioso, nasale, boxy. Quella è la zona che disturba.
3. Lascia FREQ lì e porta MID **sotto** lo zero (taglio, fino a -5 / -8 dB circa).
4. Ascolta il suono: se è meglio, fermati.

### Che suono è che zona (valori indicativi)
| Zona | Cosa si sente |
|---|---|
| 60-100 Hz | rombo, "pugno" di cassa e basso |
| 100-250 Hz | corpo, calore; troppo = "ovattato" |
| 250-500 Hz | "fango", scatolato; il taglio qui pulisce molto |
| 500 Hz-1 kHz | suono "nasale", "di telefono" |
| 1-3 kHz | intelligibilità, presenza; troppo = aggressivo |
| 3-6 kHz | attacco, consonanti, definizione delle voci |
| 6-8 kHz | sibilanti "s", piatti taglienti |
| oltre 12 kHz | aria, brillantezza |

### Ricette: voce, chitarra, cajón
Sono punti di partenza: ogni sorgente e ogni stanza cambia le cose. Parti sempre dal gain a posto, poi tocca poco.

**Voce (microfono gelato, canto o parlato)**
- [[LOW CUT]]: premuto.
- LOW: a metà, o una spinta piccola (+2/+3 dB) se la voce è sottile (con il low cut puoi).
- MID: taglio di qualche dB intorno a **300-400 Hz** se è fangosa; in alternativa leggera spinta intorno a **3-4 kHz** se manca chiarezza.
- HI: a metà, leggera spinta se è spenta; **riduci** se le "s" sono taglienti.

**Chitarra acustica (con microfono o presa)**
- [[LOW CUT]]: premuto (a meno di chitarra bassa).
- MID: piccolo taglio intorno a **200-300 Hz** se rimbomba la cassa; taglio intorno a **500 Hz** se è "scatolata".
- HI: leggera spinta per le corde chiare.

**Cajón (microfono dietro)**
- [[LOW CUT]]: di solito **non** premuto, perché il suono pieno sta sotto i 100 Hz. Premilo solo se rimbomba.
- LOW: spinta moderata per il "colpo" della cassa; MID: taglio a **400-500 Hz** se è "di cartone"; spinta a **2-3 kHz** per il "colpo di taglio" (slap).
- Con il bongo vicino alla pelle puoi aggiungere HI per la brillantezza.

**Panoramico (coro, palco)**
- [[LOW CUT]]: sempre premuto.
- MID: taglio intorno a **300-400 Hz** per la "stanza" che si sente; leggera spinta a **3-5 kHz** per la chiarezza.
- Non spingere troppo nulla: più guadagno e più EQ vuol dire più larsen.
:::

::: fig eq-curve 4
Didascalia: Le tre bande dell'EQ: shelving e campana.
Disegno: tre grafici di risposta in frequenza uno sopra l'altro, nello stesso ordine delle manopole sul canale (asse x log 20 Hz-20 kHz, asse y da -15 a +15 dB). (1) HI: scaffale sopra 12 kHz. (2) MID: campana a 500 Hz alzata (continua) e abbassata (tratteggio), una campana pallida a 3 kHz e una freccia "FREQ" per mostrare che il centro si sposta da 100 Hz a 8 kHz. (3) LOW: scaffale sotto 80 Hz. Legenda: linea continua = manopola tutta a destra, tratteggio = tutta a sinistra. A destra le manopole corrispondenti. Si ispira ai grafici di pag. 12 del manuale.
:::

## Aux Mon prima del cursore, Aux FX dopo {#aux-mon-fx L4}

> riassunto 4: MON 1/2: pre-fader, fino a +15 dB, off al minimo, U al centro. FX: post-fader, stesso intervallo. Il mute silenzia anche le mandate.

::: 4
Le manopole di **aux** prelevano una parte del segnale del canale per mandarla altrove. Sul 22v2 sono tre per canale: **MON 1**, **MON 2**, **FX**.

### MON 1 e 2 (manuale, sezione 18)
- Servono a creare un **mix per le spie**, indipendente dal main.
- **Spente** a fondo scala sinistro, **guadagno unitario** (nessun cambiamento) al **centro**, fino a **+15 dB** tutto a destra.
- Sono **pre-fader**: il cursore del canale e il [[MAIN MIX]] **non** cambiano il suono delle spie. Cambiano invece quello che precede: gain, EQ e low cut.
- Il segnale delle spie è la **somma** di tutti i canali con MON sopra il minimo. Il livello totale si regola con il **master MON** (capitolo 7).
- La posizione di [[PAN]] non influisce sulle mandate.
- Il [[MUTE]] del canale **silenzia anche le mandate** nel 22v2 (nei modelli piccoli no).
- L'effetto interno può entrare nelle spie con le manopole "Internal FX to Mon" (capitolo 8).
- Con l'interruttore Main Mix / Mon 1 del master puoi dare l'equalizzatore grafico alla spia 1 e combattere il larsen sulle spie (capitolo 7).
- Partenza consigliata in questa guida: **a metà** su tutti i canali, poi su e giù su richiesta.

### FX (sezione 19)
- Mandano il canale al **processore di effetti interno** e all'uscita **FX Send** (per effetti esterni).
- Stessa scala: off a sinistra, unity al centro, **+15 dB** a destra.
- Sono **post-fader**: se abbassi il cursore, scende anche l'effetto, e il rapporto tra segnale pulito e effetto resta lo stesso. Se il cursore è giù, anche l'effetto è giù.
- Il mute, il cursore e le altre manopole del canale influenzano la mandata FX; il [[PAN]] **no**.
- Il segnale che arriva all'effetto è la **somma** di tutti i canali con FX sopra il minimo. Il master FX regola il totale.

### Il punto da ricordare
**Pre** (MON): "quanto ne mando alla spia" indipendentemente da quanto ne mando in sala. **Post** (FX): "quanto effetto ci metto" proporzionale a quanto il canale suona.
:::

::: fig aux 4
Didascalia: MON esce prima del cursore, FX dopo.
Disegno: la parte bassa della striscia, con EQ → MUTE → cursore → PAN → ASSIGN in verticale. Una freccia verde "MON 1, MON 2" esce a sinistra prima del cursore; una freccia arancione "FX" esce a destra dopo il cursore. Da ciascuna parte un canale che porta a un riquadro: "SPIE" per il verde, "EFFETTI INTERNI + FX SEND" per l'arancione. Annotazione "PAN non influisce" sui due rami. Si ispira alla pagina del manuale su Aux Mon / Aux FX (pag. 12-13).
:::

## PAN e BAL sui canali stereo {#pan-e-bal L4}

> riassunto 4: Sui mono il PAN usa la regola "constant loudness" (-3 dB al centro). Sugli stereo la manopola si chiama BAL e bilancia i due lati.

::: 4
Il **[[PAN]]** distribuisce il segnale del canale mono tra sinistra e destra (main L/R, ma anche sub 1-2 e 3-4). Il manuale spiega:
- al **centro** i due lati ricevono lo **stesso livello**;
- tutto a **sinistra**, il segnale va su main L, sub 1 o sub 3 (secondo le assegnazioni);
- tutto a **destra**, va su main R, sub 2 o sub 4.

### Constant loudness
Il PAN usa un progetto detto "constant loudness" (volume costante): quando sposti un canale dall'estremo (tutto a un lato) verso il centro, il segnale viene **attenuato di circa 3 dB** per mantenere la stessa sensazione di volume. Senza questa regola, un suono al centro, che arriva da entrambe le casse, suonerebbe molto più forte di uno spostato a un lato.

### BAL nelle strisce stereo
Nelle strisce stereo (19/20, 21/22 e le ibride) la manopola si chiama **BAL** (balance, bilanciamento). Non "sposta" una sorgente: **regola il rapporto fra i due lati**. Al centro passano entrambi alla pari; girando verso un lato, l'altro lato si abbassa. Per questo il computer o la tastiera stereo stanno con BAL al centro: se lo giri, metà della canzone sparisce da una cassa.

### Cosa ti serve in pratica
- Voce, chitarra, parlato: **PAN al centro**, tutto in mono.
- Coro di 4 persone, panoramici: **centro**, a meno di un buon motivo.
- Strumenti stereo (tastiera, computer): BAL **al centro**.
- Effetti "treno che passa": PAN gira lentamente.
:::

## Il led OL: quando il canale satura {#led-ol L4}

> riassunto 4: Il led OL si accende se il segnale è troppo forte dopo gain ed EQ, prima del cursore. Sul 22v2 si accende anche con il MUTE premuto.

::: 4
Il led **OL** (*overload*) mostra se il segnale **dopo gain ed EQ, ma prima del cursore** è troppo forte. Perché prima del cursore? Perché anche se tieni il cursore a zero, il canale può comunque essere in sovraccarico: lo vedi.

- Quando si accende, il segnale **distorce**: da evitare.
- Se si accende spesso: controlla il **gain** (troppo alto) e l'**EQ** (troppa spinta: un +15 dB su una banda ti fa saturare il canale anche con il gain giusto).
- Sul mixer di riferimento (e sui modelli 16 e 30) il led OL **si accende anche quando premi il MUTE**: è un segnale di conferma, non un guasto. Se vuoi verificare il livello vero di un canale in muto, usa il PFL.

### Come lo uso con il gain
Con il PFL e il meter regoli il gain. Il led OL conferma: se nei momenti più forti non si accende mai, il canale ha il suo margine. Se si accende, i rimedi sono due: gain più basso o meno spinta di EQ. Il cursore non c'entra: l'OL guarda prima del cursore.

### Headroom
Il livello massimo accettato da qualsiasi ingresso è **+22 dBu**: il margine fra il livello di lavoro (intorno a 0 dBu sui meter) e quello di distorsione si chiama *headroom*. Il led OL ti avverte che lo hai consumato.
:::

## Compressore: soglia, rapporto, cosa succede alla voce {#compressore-dettaglio L4}

> riassunto 4: Soglia regolabile da OFF a 0 dBu, rapporto circa 6:1, ginocchio morbido, attacco e rilascio fissi. Si imposta dopo il gain.

::: 4
Il compressore dei canali 11-14 è "in linea" (*in-line*, nel canale): la manopola sposta la **soglia** (*threshold*). Dal manuale:
- manopola tutta a sinistra: **OFF**, nessuna compressione (ingresso = uscita);
- ruotando in senso orario la compressione **comincia** e poi aumenta: la soglia scende fino a **0 dBu** nella posizione massima ("MAX"). Più giri a destra, prima il compressore interviene;
- **rapporto** fisso, circa **6:1**;
- **ginocchio morbido** (*soft knee*): la compressione cresce gradualmente fino a 6:1, senza scatti;
- **attacco e rilascio** non regolabili: scelti dal costruttore per funzionare bene in generale.

### Cosa significa 6:1
Dopo la soglia, ogni **6 dB** in più in ingresso diventano **1 dB** in più in uscita. Il segnale non viene bloccato, viene "frenato".

### L'esempio del manuale (soglia al massimo, 0 dBu)
| Ingresso | Uscita (circa) |
|---|---|
| -5 dBu (sotto la soglia) | -5 dBu |
| 0 dBu (alla soglia) | un po' meno di 0 dBu |
| +5 dBu | +2 dBu |
| +10 dBu | +3 dBu |

Quindi, anche se il cantante urla e arriva 10 dB sopra la soglia, in uscita sono circa +3 dBu (un po' più di quanto daresti con un 6:1 "secco", perché il ginocchio morbido entra piano). Ecco la protezione contro urla, colpi, "pop" e "cattiva tecnica microfonica" (il manuale aggiunge, speranzoso: "dite che non è vero").

### Cosa succede alla voce
- La **dinamica** (la differenza tra sussurro e urlo) si riduce: il volume risulta più costante.
- La voce "sta" meglio nel mix, perché le parti piano non sprofondano e quelle forti non sovrastano.
- Troppa compressione: la voce suona "piatta", senza vita, e si sente il fruscio quando c'è silenzio.

### Come regolarlo
1. Prima regola il **gain** con il PFL (il compressore agisce dopo il gain: se il gain è sbagliato la soglia non fa quello che pensi).
2. Parti con la manopola su **OFF**.
3. Fai urlare o cantare forte il cantante (il manuale: "fai qualche prova di urlo e note alte").
4. Ruota la manopola piano finché i picchi sono domati ma la voce suona ancora viva.
5. Non esagerare: meglio poco che tanto.

### Quali sorgenti
Voci (soprattutto con gente imprevedibile), rullante, tutto ciò che ha picchi forti. **Non** serve per sorgenti già regolari (tastiere, computer).

### Se hai bisogno di un compressore altrove
I canali 1-10 hanno l'insert (vedi dopo): puoi usare un compressore esterno.
:::

::: fig compressore 4
Didascalia: Il compressore dei canali 11-14: ingresso contro uscita.
Disegno: ridisegno del grafico di pag. 14 del manuale: assi x (ingresso, dBu, da -10 a +20) e y (uscita, dBu). Diagonale 1:1 tratteggiata ("OFF: esce quanto entra"). Curva spessa per soglia a 0 dBu (MAX) che segue la diagonale fino a 0 dBu, poi si piega con ginocchio morbido verso la pendenza 6:1; punti (-5 → -5), (+5 → +2), (+10 → +3). Una curva sottile per la manopola a metà (soglia più alta). Un riquadro con la manopola COMP "OFF ... MAX" in un angolo libero.
:::

## Insert: compressori e gate esterni {#insert-esterni L4}

> riassunto 4: L'insert (canali 1-10) si trova dopo il gain, prima di EQ e cursore. Con un cavo a Y (punta=mandata, anello=ritorno) ci metti un processore esterno; a metà inserimento è un'uscita diretta.

::: 4
L'**insert** (manuale, sezione 9) è un jack **sbilanciato** da 6,3 mm che ti permette di inserire un **processore in serie** (compressore, equalizzatore, de-esser, gate, filtro) nel mezzo del canale. Il segnale esce dal canale, passa dal processore e ritorna nello **stesso jack**.

### Dove si trova nella catena
Dopo il **gain**, **prima** dell'**EQ** e del **cursore**. Quindi un processore inserito qui lavora sul segnale già regolato e non è influenzato dal cursore.

### Il cavo giusto (cavo a Y)
Serve un cavo **insert** con un jack **stereo (TRS)** da un lato e due jack **mono (TS)** dall'altro:
- **punta** (*tip*) = **mandata** (*send*, verso il processore);
- **anello** (*ring*) = **ritorno** (*return*, dal processore);
- **corpo** (*sleeve*) = massa in comune.

La piedinatura è nel capitolo 3, *Il cavo a Y per l'insert*. Il lato TRS va nell'insert del mixer, il TS "send" nell'ingresso del processore e il TS "return" nella sua uscita.

### L'insert come uscita diretta
Il manuale mostra un trucco utile:
- Se infili un jack **mono (TS)** solo a **metà**, fino al **primo click**, il segnale **continua** nel canale **e** lo prelevi anche fuori: è un'**uscita diretta senza interruzione**. Il segnale esce dopo il gain e prima dell'EQ.
- Se lo infili fino al **secondo click**, apri il circuito del canale: il segnale esce dall'insert ma **non prosegue** nel mixer. È un'uscita diretta **con interruzione**.
- Non sovraccaricare né mandare in corto il segnale che stai prelevando: influenza il segnale interno.

Per questo il consiglio base ("il terzo buco: ignoralo") è serio: un jack infilato a caso può interrompere il canale. Ah, e i canali con l'insert sono solo 1-10: sugli 11-14 c'è il compressore, sulle strisce stereo niente.

### Quando serve un insert
- Un compressore **migliore** o diverso da quello interno.
- Un **gate** (silenzia il canale quando il segnale è sotto una soglia) per ridurre i rumori.
- Un **de-esser** per le "s" troppo taglienti.
- Registrare un canale **da solo** (uscita diretta).

### Impedenza
L'ingresso di ritorno dell'insert ha **10 kΩ** di impedenza (specifiche del manuale).
:::

::: fig insert 4
Didascalia: Il cavo a Y dell'insert: mandata e ritorno nello stesso jack.
Disegno: in alto il buco insert del canale con il jack TRS inserito (punta, anello, corpo in tre colori, ciascuno con la sua etichetta). Dal jack due cavi si separano in due jack mono: "SEND" (punta) con freccia verso l'ingresso IN di un processore esterno, "RETURN" (anello) con freccia dall'uscita OUT del processore. Sotto un piccolo schema con i due "click" del jack mono: 1° click = uscita diretta, il canale continua; 2° click = uscita con canale interrotto. Si ispira a pag. 10 del manuale.
:::

## L'interruttore USB del canale doppio {#interruttore-usb L4}

> riassunto 4: Il tasto USB della striscia 21/22 sostituisce i jack con l'audio del computer collegato via USB; il gain della striscia ne regola il livello.

::: 4
La striscia **21/22** ha un tasto **USB** (manuale, sezione 27). Premuto, la striscia legge **l'audio che arriva dal computer via USB** (un'interfaccia 2x2) invece degli ingressi jack: il tasto "sovrascrive" i jack.

Cosa puoi farci:
- Il segnale USB è come qualunque altro canale: ha **EQ**, **mandate aux** (spie, effetti), **PAN/BAL**, [[MUTE]], **assegnazioni** e **cursore**. Lo mandi a main, a sub, a spie.
- Per il livello: prima il volume del computer (non al massimo, non a zero), poi il [[GAIN]] della striscia con il PFL, come per qualunque sorgente.

Cose da ricordare:
- Se il computer è collegato via USB e premi USB, **i jack di quel canale non suonano**. Se non senti il computer, controlla che il tasto sia nella posizione giusta; se non senti la tastiera che avevi nei jack 21/22, controlla che il tasto USB sia **rilasciato**.
- C'è anche una seconda via del computer verso il main (la sezione "2-Track Return" con interruttore Tape/USB): sono due strade diverse. La differenza pratica: la striscia 21/22 è un canale vero (EQ, spie, effetti, MUTE, e il BREAK la zittisce), il 2-Track Return no (e il BREAK non lo tocca: per questo è la strada della musica nell'intervallo). Dettagli nel capitolo 9, *USB e registrazione*.
:::

## Il cursore e la scala in dB {#cursore-db L4}

> riassunto 4: Il cursore va da off a +10 dB oltre la U. A U il segnale passa invariato.

::: 4
Il cursore (manuale, sezione 25) è l'**ultimo controllo** del canale e regola il **livello del canale nel main**.
- In fondo: **segnale spento** (nessun segnale).
- **U** (*unity*): nessun cambiamento di livello.
- Tutto su: **+10 dB** di spinta in più rispetto a U, "se hai bisogno di alzare una parte di un brano".

Se con il cursore vicino a U l'insieme è troppo forte o troppo piano, il manuale suggerisce di controllare che il **gain sia regolato bene**: non è il cursore che deve fare tutto il lavoro.

### Perché la U è la partenza giusta
Sulla maggior parte dei cursori le tacche sono più fitte in basso e più larghe intorno a U: lì hai più **precisione**. Se lavori con il cursore molto basso, un millimetro cambia parecchio il volume (guarda la scala stampata: in fondo i dB scappano via). Se sei sempre in cima, non hai margine per alzare un cantante che si è appena allontanato dal microfono. Con il cursore a U hai +10 dB di riserva sopra e tanto spazio sotto.

### Una scala in dB
Le tacche del cursore sono in dB. Pochi numeri ti bastano per ragionare:
- **+6 dB** = il doppio della **tensione** (dell'ampiezza del segnale); **+10 dB**, il massimo del cursore, sono circa tre volte;
- **-6 dB** = **metà**;
- **+3 dB** = il doppio della **potenza**; è il tipo di cambio che noti appena, un "poco più forte";
- **+10 dB** = all'orecchio, più o meno "il doppio più forte". Quindi il cursore in cima rispetto a U è circa il doppio del volume percepito. Non poco.

La scala del cursore è fatta così perché l'orecchio ragiona in decibel (capitolo 1, *Decibel senza paura*).

### Quando usare il cursore e quando no
- **Per il bilanciamento** del mix (la voce sopra la chitarra, e così via): cursore.
- **Per variazioni rapide** durante il pezzo: cursore.
- **Per correggere un canale troppo basso o troppo alto in generale:** controlla il gain.
- **Per sparire:** cursore giù, oppure meglio [[MUTE]] (così il cursore non si sposta).
:::

::: fig cursore 4
Didascalia: Il cursore: spento, U, +10 dB.
Disegno: il cursore del canale, con la corsa in verticale. In basso: "OFF". Vicino alla cima: segno "U" in evidenza con "unity gain: nessun cambio". In cima: "+10 dB". Alla destra una freccia verde che parte da U e va verso l'alto con la scritta "riserva", e una freccia grigia verso il basso con "attenuazione". Un cerchio giallo intorno a U: "parti da qui".
:::
