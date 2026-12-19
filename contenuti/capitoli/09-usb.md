---
n: 9
chiave: USB
titoli: [null, null, "Musica dal computer via USB", "USB e registrazione"]
---

::: intro 3
Se hai un computer, puoi collegarlo al mixer con un cavo USB invece dei soliti jack. Un cavo solo, audio digitale, e il mixer lo vede come un canale in più. Funziona meglio dei jack (niente ronzii strani, niente adattatori) e puoi anche fare il percorso inverso: registrare la serata sul computer (come si fa, lo trovi al livello 4: qui ci basta far suonare la musica).
:::

::: intro 4
Il mixer ha dentro una piccola **scheda audio USB 2x2**: due canali in ingresso dal computer (stereo) e due canali in uscita verso il computer (stereo). Con questo cavetto puoi riprodurre musica dal computer, registrare il main o i sub, e (con un po' di attenzione) fare entrambe le cose insieme. In questo capitolo c'è tutto: come collegare, come registrare, come impostare Mac e Windows, e come evitare il "giro vizioso" in cui il computer registra se stesso.
:::

## Il computer nel mixer con un cavo USB {#computer-usb L3}

> riassunto 3: Collega il computer alla porta USB del mixer, premi il tasto USB del canale 21/22, alza il cursore: la musica del computer esce dalle casse.
> riassunto 4: Il canale 21/22 ha un tasto USB che sostituisce gli ingressi jack con il segnale del computer: tutto il resto (gain, EQ, aux, assegnazioni) funziona come negli altri canali.

::: 3-4
Per far suonare il computer dal mixer via USB:
1. Collega un cavo USB dalla porta **USB** sul **retro** del mixer al computer (di solito serve il cavo con un capo "quadrato", quello delle stampanti: guarda la presa prima di partire da casa).
2. Sul **canale 21/22**, premi il tasto `[[USB]]`.
3. Cursore di quel canale a **U**, manopola `[[BAL]]` al centro, tasto `[[MAIN MIX]]` premuto.
4. Sul computer, nelle impostazioni audio, scegli il mixer come uscita (come si fa su Mac e Windows lo trovi in *Impostare il computer, Mac e Windows*, al livello 4).
5. Fai partire un brano bello forte e regola il **gain** del 21/22 come per ogni altro canale: [[PFL]] premuto, e il led **0** della colonna di sinistra che si accende sui pezzi forti, senza arrivare al rosso. Poi togli il PFL.
6. Alza piano il MAIN MIX.

**Perché il 21/22 e non un altro?** È l'unico canale con il tasto USB, punto.

**Attenzione**: finché il tasto USB è premuto, **i jack del 21/22 sono esclusi**: il computer prende il loro posto. Se lì avevi attaccato una tastiera, la tastiera tace. Non è rotta: è il tasto USB.

Se non senti niente: il cavo è saldo? Il tasto USB è premuto? Il computer ha scelto il mixer come uscita? Il volume del computer è alzato? (Quanto alto, lo spieghiamo in *Volume del computer: quanto alto*, nel capitolo 4, *Le sorgenti*.)
:::

::: 4
Dal manuale (sezioni 3 e 27): la porta USB è un'**interfaccia 2x2** (stereo in, stereo out) e il segnale del computer può arrivare a "quasi qualunque uscita o coppia di uscite del mixer". Le strade per farlo entrare sono **due**:

1. **Il tasto USB del canale 21/22.** Il computer entra come un normale canale stereo: **EQ, manopole MON e FX, BAL, MUTE, PFL, cursore, assegnazioni a main e sub**, tutto come negli altri canali. Il **gain** del canale regola il livello in arrivo dal computer. È la strada giusta per la musica che **fa parte dello spettacolo**: basi, effetti sonori, la canzone che il cantante vuole anche in spia.
2. **Il 2-Track Return** con il tasto TAPE/USB su USB. Il computer va dritto nel **main**, con una sola manopola di livello e niente spie né EQ (vedi *Tape In/Out e 2-Track Return*, capitolo 7). È la strada giusta per la **musica d'intervallo**, perché sopravvive al tasto `[[BREAK]]`.

**Non usarle tutte e due insieme**: lo stesso brano arriverebbe al main due volte, con un effetto "doppione" che non vuoi.

Il 21/22 ha un **BAL** al posto del PAN, perché il canale è stereo: non sposta un suono da un lato all'altro, ma dosa quanto lato sinistro e quanto lato destro del brano arrivano al main. Per un brano stereo, **BAL al centro** e via. I dettagli sono in *PAN e BAL sui canali stereo*, nel capitolo 6.
:::

::: fig usb-playback 3-4
Didascalia: Computer nel mixer: il cavo USB e il canale 21/22.
Disegno: un portatile a sinistra, collegato con un cavo USB (disegnato con il connettore quadrato tipo B lato mixer, tipo A lato computer) a una porta etichettata "USB" sul retro di un mixer disegnato in prospettiva semplice. Una freccia dal retro del mixer sale al canale 21/22 (striscia a destra della fila dei canali): il tasto "USB" è evidenziato (LED acceso, colore verde) accanto alla manopola GAIN. Da lì una freccia verso il cursore del canale e poi verso "MAIN". Etichette: "porta USB (retro)", "tasto USB del canale 21/22", "gain = livello dal computer". Ispirata ai pannelli a pag. 7 e 15 del manuale.
:::

## USB Input Level e USB Thru {#usb-input-level-thru L4}

> riassunto 4: USB Input Level e USB Thru sono comandi dei modelli piccoli (8 e 12 canali). Sul 22 canali il loro compito è svolto dal gain del 21/22, dal 2-Track Return e dall'interruttore USB Out.

::: 4
Questo paragrafo esiste per salvarti da una caccia al tesoro. Il manuale è unico per cinque mixer (8, 12, 16, 22 e 30 canali), e nelle sezioni 52 e 53 descrive due comandi: **USB Input Level** e **USB Thru**. Accanto al titolo c'è scritto, in piccolo, *[ProFX8v2, ProFX12v2]*: sono **solo dei modelli piccoli**. Sul 22 canali **non ci sono**. Puoi cercarli sul pannello finché vuoi: non li trovi, e non è colpa tua.

Cosa facevano, in due righe:
- **USB Input Level**: una manopola che regola quanto forte entra nel main la musica del computer. Sui modelli piccoli il ritorno USB va solo al main, e quella è l'unica regolazione.
- **USB Thru**: un tasto che decide se nella registrazione verso il computer finisce **anche** quello che il computer stesso sta suonando. Sollevato: al computer va solo il main dei canali (il manuale lo consiglia per le sovraincisioni, cioè suoni la chitarra sopra una base e registri solo la chitarra, e come protezione dal feedback). Premuto: al computer va il main **più** la riproduzione.

Sul 22 canali lo stesso lavoro lo fanno altri comandi, che hai già incontrato:

| Cosa vuoi | Sui modelli piccoli (8 e 12) | Sul 22 canali |
|---|---|---|
| Regolare il livello della musica dal computer | **USB Input Level** | **Gain** del canale 21/22 (con USB premuto) oppure manopola del **2-Track Return** (con TAPE/USB su USB) |
| Registrare **anche** la musica che suona il computer | **USB Thru** premuto | **USB OUT** sollevato (main mix): se il canale 21/22 è assegnato al main, la musica è nella registrazione |
| Registrare **solo** i microfoni, senza la musica del computer | **USB Thru** sollevato | **USB OUT** premuto (sub 1-2): mandi ai sub 1-2 i canali dei microfoni e **non** il canale 21/22 |

In pratica, sul 22 canali il "Thru" non è un tasto ma una **scelta di instradamento**: il computer registra quello che c'è nel main (o nei sub 1-2), e quindi la musica del computer è nella registrazione se e solo se la mandi lì. La ricetta completa per registrare i microfoni senza la base è in *Il giro vizioso: registrare e riprodurre insieme*.

Un dubbio che il manuale non scioglie: la musica che entra dal **2-Track Return** (su USB o su Tape) finisce nella registrazione USB del main? Il manuale dice che il return va "al main", ma non dice se prima o dopo il punto da cui parte l'USB. Se ti interessa, **prova**: dieci secondi di registrazione e lo sai.

Morale: quando nel manuale leggi *USB Input Level* o *USB Thru*, gira pagina.
:::

## Registrare la serata: main o sub 1/2 {#registrare-serata L4}

> riassunto 4: L'interruttore USB OUT sceglie cosa va al computer: main mix (sollevato) o sub 1-2 (premuto). Il prelievo è prima del cursore main: i fade della serata non finiscono nella registrazione.

::: 4
Per registrare la serata sul computer serve decidere **cosa** registrare. L'interruttore `[[USB OUT]]` (sezione 54) ha due posizioni:

- **Sollevato (default): main mix L/R.** Il computer riceve lo stesso mix delle casse, in stereo. È la "registrazione della serata", pronta da riascoltare.
- **Premuto: sub 1-2.** Il computer riceve ciò che hai mandato ai sub 1 e 2, come "registrazione alternativa a 2 tracce". Comodo per registrare, per esempio, solo il coro (e non gli annunci), assegnando ai sub 1-2 i canali del coro.

**Punti di prelievo (dal manuale, sezione 3):**
- Il segnale del **main** che va all'USB è **prima del cursore main**. Perciò i **fade-in/out** e gli abbassamenti fatti durante lo spettacolo **non** finiscono nella registrazione: li fai dopo, nel computer, con calma.
- Il segnale dei **sub** per l'USB è **pre-fader** (prima dei cursori sub) e dipende dal PAN dei canali. Se hai due sub per una batteria con immagine stereo (tom a sinistra e a destra), quell'immagine **si conserva** nel computer.
- Quello che registri **dipende dai canali**: cursori, PAN e assegnazioni *dei canali* sì; cursori main e sub no. Quindi: **se abbassi il cursore di un canale, anche la registrazione lo sente.**

**Come fare, passo per passo:**
1. Collega il computer (cavo USB) e scegli il mixer come **ingresso** nel programma di registrazione (Audacity va benissimo).
2. Interruttore `[[USB OUT]]` in posizione **main** (sollevato) per la serata intera.
3. Crea una traccia stereo, premi *Registra*, guarda i livelli del programma.
4. Dopo qualche secondo di prova con il segnale vero, guarda i picchi nel programma: **non** devono toccare lo 0 del programma (indicativamente, stare qualche tacca sotto, attorno a -12/-6, è una buona zona). L'USB di questo mixer è a 16 bit: registra troppo basso e quando alzi dopo alzi anche il fruscio; registra troppo alto e il clip non si ripara più.
5. Qui c'è il trucco: il livello della registrazione lo decidono **i canali** (gain e cursori), non il cursore MAIN. Quindi non hai una manopola "solo per la registrazione". La buona notizia: se il mix dal vivo è fatto bene (gain col PFL, cursori attorno alla U), la registrazione è già nei paraggi giusti. Se proprio sfora, abbassa il livello d'ingresso nel programma (se la scheda lo permette) o, in ultima istanza, i gain di un filo, sapendo che cambia anche quello che sente la sala.

**Consiglio**: fai una **registrazione di prova** nel soundcheck, riascoltala in cuffia, e solo dopo vai in scena. Una registrazione che non parte è uno dei classici "peccato".
:::

::: fig usb-out 4
Didascalia: Cosa va al computer con l'interruttore USB OUT.
Disegno: schema a blocchi. A sinistra i canali con i tasti [MAIN MIX] [1-2] [3-4]. Al centro due percorsi: in alto "MAIN MIX" con la scritta "prelievo prima del cursore main" (il cursore main disegnato dopo il punto di prelievo, con una forbice sul cavo per dire "fade non registrati"); in basso "SUB 1-2" con la scritta "pre-fader". A destra un commutatore a due posizioni "USB OUT" con le posizioni "MAIN (sollevato)" e "SUB 1-2 (premuto)", e una freccia in uscita verso un portatile. Sotto, piccolo, la freccia opposta dal portatile verso il canale 21/22 con "riproduzione".
:::

## Impostare il computer, Mac e Windows {#impostare-computer L4}

> riassunto 4: Il mixer è una scheda audio USB: scegli "USB Audio" come uscita (per suonare) e come ingresso (per registrare). A 44,1 o 48 kHz, 16 bit.

::: 4
Il mixer ha una **scheda audio a 16 bit, 44,1 kHz o 48 kHz** (specifiche del manuale: USB 1.1, stereo in e stereo out). Sul computer deve essere impostata la stessa cosa, e il mixer deve essere selezionato come dispositivo.

**Prima di tutto:** accendi il mixer e collega il cavo USB **prima** di aprire i programmi audio. Se il programma era già aperto, chiudilo e riaprilo.

### Windows
1. Collega il cavo: Windows in genere riconosce il mixer da solo come "USB Audio Device" (periferica generica). Se vuoi essere sicuro di avere gli ultimi driver, il manuale rimanda al sito del produttore (sezione Support).
2. Clic destro sull'icona del volume, **Impostazioni audio** (o *Suoni*).
3. **Uscita**: scegli il dispositivo del mixer. Questo è ciò che farà suonare il computer *nel mixer*.
4. **Ingresso**: scegli il mixer, se vuoi registrare.
5. Nelle proprietà del dispositivo, **Avanzate**: formato **2 canali, 16 bit, 44100 o 48000 Hz**.
6. **Importante**: in *Suoni*, scheda *Suoni*, scegli **Nessun suono** per gli avvisi di sistema (ricordi *Togli i suoni di sistema*, nel capitolo 4? Se il mixer è l'uscita predefinita, il "dlin" di una mail finisce dritto nelle casse, a volume da concerto).

### Mac
1. Collega il cavo: macOS riconosce il mixer come dispositivo USB audio, senza installare niente.
2. **Impostazioni di Sistema → Suono**: scegli il mixer come **uscita** (e come **ingresso** per registrare).
3. Per la frequenza di campionamento: app **Configurazione Audio MIDI**, seleziona il dispositivo, imposta **2 canali, 16 bit, 44100 o 48000 Hz**.
4. Anche qui: gli **avvisi sonori** di sistema vanno spenti o rimandati all'altoparlante interno (opzione "Riproduci effetti sonori tramite" nelle impostazioni Suono).

### Trucco da vero tecnico
Se il computer usa **due** schede audio (il mixer e quella interna), puoi lasciare l'**uscita di sistema** sull'altoparlante interno e usare solo il **mixer** nel player. Così gli avvisi non partono mai nelle casse.

**Cose che vanno male e come sistemarle:**
- *Il computer non vede il mixer*: cambia cavo, cambia porta (meglio una porta diretta del computer che un hub), riaccendi il mixer.
- *Gracchia o salta*: chiudi i programmi pesanti, usa una frequenza di 48 kHz in tutto (o 44,1 in tutto), disattiva il risparmio energetico del computer.
- *Si sente ma troppo basso*: alza il volume del computer (non del mixer): ricorda che sul computer non vuoi partire a zero.
:::

## Le uscite RCA del Tape {#uscite-rca-tape L4}

> riassunto 4: Le due prese RCA Tape Out sono una copia del main: ci puoi collegare un registratore, o un amplificatore per un'altra zona.

::: 4
Se non vuoi (o non puoi) usare l'USB, sul mixer c'è l'alternativa vecchio stile: le due prese **RCA Tape OUT** (sezione 36), che portano fuori il **mix stereo del main**, sbilanciato, pensato per apparecchi da hi-fi. Si usano con i classici **cavi RCA** da hi-fi.

Cosa ci attacchi:
- Un **registratore** esterno, con ingressi RCA (un registratore a stato solido, un masterizzatore, un lettore con ingresso *line*).
- Un **amplificatore o un paio di casse per un'altra zona** (il bar, il cortile): sono un secondo main, con in più il vantaggio di non essere toccate dal tasto PFL come le uscite CR.
- Il **computer**, con un cavo RCA-jack e l'ingresso *line* della scheda audio, se non hai l'USB.

**Cose da sapere:**
- Il segnale Tape Out è un **segnale di linea sbilanciato**: cavi corti (pochi metri), cavi buoni, e lontani dai cavi di corrente.
- Se il cursore main controlli il Tape Out o no, il manuale si contraddice (ne parliamo in *Il cursore MAIN MIX*, capitolo 7): nel dubbio, **fai una prova** prima della serata.
- Il Tape Out **non** passa dall'EQ grafico (l'EQ lavora sulle uscite di linea, non su tape, cuffie e USB). Se hai "sistemato" la sala con l'EQ grafico e registri dal Tape Out, la registrazione **non ha** l'EQ della sala, che è proprio quello che vuoi.
- Il Tape *Out* (uscita) non va confuso con il Tape *In* (ingresso): sono due coppie di RCA diverse. Per non confonderti, ricorda che **In = entra la musica nel mixer**, **Out = esce il main dal mixer**.
:::

## Il giro vizioso: registrare e riprodurre insieme {#giro-vizioso L4}

> riassunto 4: Se il computer registra il main, e nel main c'è la musica che sta suonando il computer stesso, la registrazione contiene la riproduzione. A volte voluto, a volte un disastro: attento al loop.

::: 4
Il computer può fare **due cose insieme** con lo stesso cavo: ricevere (registrare) e mandare (riprodurre). E qui si crea il **giro vizioso**.

**Il giro**: il computer suona un brano → il brano va nel canale 21/22 → il canale va nel main → il main va al computer (USB OUT) → il computer registra il brano che stava suonando, dentro la registrazione della serata. Fin qui nessun problema: è una registrazione che contiene il brano. A volte è proprio ciò che vuoi.

**Dove diventa un guaio:**
1. **Il monitoring del programma.** Se il programma di registrazione ha attivo il "monitoraggio software" dell'ingresso (sente quello che sta registrando e lo rimanda in uscita), il segnale del main viene **rimandato** al canale 21/22, che lo manda al main, che lo manda al computer... Risultato: **un fischio digitale**, un eco che si accumula o un suono "metallico". Soluzione: **disattiva il monitoraggio software** nel programma (o ascolta dal mixer, non dal computer).
2. **Registrazione di una base.** Se registri una voce *sopra* una base che esce dal computer, e USB OUT è sul main, la base finisce anche nella nuova traccia, e quando riascolti la senti doppia (quella che avevi già più quella registrata di nuovo). La ricetta pulita sul 22 canali: assegna i microfoni a `[[MAIN MIX]]` **e** a `[[1-2]]`, lascia il canale 21/22 **solo** su `[[MAIN MIX]]`, premi `[[USB OUT]]` (sub 1-2) e **non** assegnare i sub 1-2 al main (altrimenti i microfoni arrivano due volte alle casse). Nel computer entrano solo i microfoni, nelle casse senti tutto. Resta solo quel poco di base che i microfoni prendono dalle casse: per quello, spie basse o cuffie.
3. **Due strade per il computer.** Canale 21/22 con USB e 2-Track Return su USB insieme: la riproduzione arriva due volte al main (l'abbiamo visto in *Il computer nel mixer con un cavo USB*).

**Regole pratiche per non finire nel giro:**
- Se ti serve **solo registrare** (e non riprodurre): tasto USB del 21/22 **sollevato**, 2-Track Return su TAPE, programma in sola registrazione.
- Se ti serve **registrare con una base che parte dal computer**: con USB OUT sul main la base finisce nella registrazione. Se non la vuoi, usa i **sub 1-2** come nella ricetta qui sopra.
- Se ti serve **riprodurre e registrare insieme** (musica che fa parte dello spettacolo): main mix sulla USB OUT e occhio al monitoraggio software.
- **Prova sempre** con una registrazione di 10 secondi.
:::

::: fig loop-usb 4
Didascalia: Il giro vizioso: il computer che registra se stesso.
Disegno: un cerchio di frecce che passa per quattro blocchi. 1. "Computer: riproduce" → 2. "Canale 21/22 (tasto USB)" → 3. "MAIN MIX" → 4. "USB OUT" → di nuovo in "Computer: registra". Evidenziato in rosso il punto "monitoraggio software" nel computer, che chiude un secondo giro verso il canale 21/22 (freccia tratteggiata rossa con un simbolo di avvertimento). In verde la scorciatoia sicura: "USB OUT = SUB 1-2" che esce dal giro. Didascalie brevi accanto ai blocchi.
:::
