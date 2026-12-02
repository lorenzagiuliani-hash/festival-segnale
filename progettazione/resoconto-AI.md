# Resoconto del lavoro con l'AI

Chatbot usato: Claude. Ho lavorato una richiesta alla volta, con un commit dopo ogni passaggio verificato.

## Sessione 1 · 18 novembre

- **Completare i JSON:** ho fornito i file `eventi.json` e `sedi.json` del docente e ho chiesto di aggiungere i 4 eventi e le 2 sedi mancanti, presi dal mio Programma e da Info e luoghi. Ho usato la proposta così com'era. Ho lasciato invariati i record forniti (eventi 1 e 4, sede 1), anche se la descrizione dell'evento 1 era diversa da quella del mio sito. Ho controllato che ci fossero 6 eventi, 3 sedi e che ogni `sede_id` esistesse.
- **Campi dei dati:** ho confrontato la descrizione dei dati fatta a lezione (con "tipologia" e "id_sede") con i file: ho tenuto i nomi dei JSON (`categoria`, `sede_id`), perché sono quelli che legge il codice.
- **Scheda dati e schema:** ho chiesto `dati/SCHEMA.md` con i 7 punti e lo schema Mermaid `erDiagram`. Ho controllato che ci fossero solo le due entità e i campi dei JSON, con `id` come chiave primaria e `sede_id` come chiave esterna. 
- **Programma dai JSON:** ho chiesto di generare le schede con `fetch` in un file `programma.js`, togliendo le sei schede scritte a mano da `programma.html`. Ho usato il codice proposto e aggiunto in `style.css` lo stile dei messaggi. Ho verificato con Live Preview e nella scheda Network che `eventi.json` e `sedi.json` avessero stato 200.
- **Meteo a Torino adesso:** ho chiesto una sezione in `info.html` con i dati di Open-Meteo in un file separato `meteo.js`, con fonte, licenza e una nota che non si tratta della previsione per le date del festival.
- **Verifiche:** ho fatto le cinque prove una alla volta, ripristinando ogni volta i file con `git restore`: nome di una sede cambiato, `eventi.json` vuoto, `sedi.json` rinominato, `sede_id` inesistente («Sede da definire») e indirizzo del meteo sbagliato (errore solo nel riquadro, galleria e mappa funzionanti). Ho controllato il sito in generale

### Problemi e soluzioni

- **La cartella del sito non era più collegata a Git** (VS Code proponeva "Initialize Repository"). Ho clonato di nuovo la repository da GitHub e ci ho copiato i file aggiornati con la cartella `dati/`, poi ho lavorato solo nella cartella clonata.
- Non sapevo dove trovare lo stato 200


## Sessione 2 · 25 novembre

- **CSV:** ho chiesto di convertire `eventi.json` e `sedi.json` in `dati/eventi.csv` e `dati/sedi.csv`. Ho controllato che ci fossero 6 eventi e 3 sedi con i nomi dei campi nella prima riga, e li ho copiati nella cartella `dati` con il Finder.
- **Foglio Google:** ho importato i CSV nel foglio «Segnale — dati» senza convertire il testo in numeri e date, ho eliminato la scheda vuota e ho pubblicato le schede `eventi` e `sedi` in CSV.
- **Programma dal foglio:** ho chiesto di modificare `programma.js` perché leggesse i due indirizzi CSV con Papa Parse da CDN. Ho usato il codice proposto, che confronta `sede_id` e `id` come testo e segnala un errore se la risposta non è un CSV. Ho verificato che le 6 schede comparissero con il nome della sede.
- **Notizie da Torino (facoltativo):** ho aggiunto la scheda `notizie` con la formula `IMPORTFEED` del feed di ANSA Piemonte e l'ho pubblicata in CSV. Ho chiesto una sezione nella Home con al massimo cinque notizie, data in italiano, titolo collegato all'articolo e fonte, in un file separato `notizie.js`.
- **Verifiche:** nome di una sede cambiato nel foglio (cambiato nelle schede senza commit), `sede_id` inesistente («Sede da definire»), righe degli eventi tagliate («Nessun evento in programma.»), indirizzo degli eventi e delle notizie sbagliato nel codice (messaggio d'errore solo nella sezione interessata). Ho ripristinato ogni volta foglio e file.
- **Scheda dati:** ho aggiornato `dati/SCHEMA.md` con chi aggiorna i dati (dal foglio, senza commit) e cosa legge ora la pagina.

### Problemi e soluzioni

- **Importazione del CSV:** la prima volta ho scelto «Crea nuovo foglio di lavoro» e il CSV è finito in un file separato. L'ho rifatta con «Inserisci uno o più nuovi fogli».
- **Formula delle notizie:** compariva `#VALUE!` perché Google chiedeva il permesso di leggere dati esterni. Ho cliccato «Consenti accesso» e le notizie sono comparse.
- **Formato della data delle notizie:** la data arriva come `Sun, 22 Nov 2026 22:30:28 +0100`. Ho controllato il foglio e ho chiesto di adattare il codice perché la mostrasse in italiano.
- **Nomi dei file:** il resoconto si chiamava `resoconto-AI.md`. L'ho rinominato `resoconto-ai.md` con `git mv`, perché su GitHub maiuscole e minuscole contano.
- **Notizie non recenti:** il foglio mostra notizie di qualche giorno prima, perché Google conserva una copia del feed. Come indicato nella consegna, non è un errore.


## Sessione 3 · 2 dicembre

- **Progetto Supabase:** ho creato l'organizzazione e il progetto «segnale» con il piano gratuito e una regione europea, lasciando senza spunta il permesso automatico alle nuove tabelle e attivando la Row Level Security automatica.
- **CSV:** ho chiesto di preparare `sedi.csv` partendo da quello dello ZIP, mantenendo il nome della mia sede 2 («Spazio Forma — Politecnico al Valentino») e controllando che i percorsi delle foto coincidessero con i file in `assets/luoghi/`. Per gli eventi ho usato il mio `eventi.csv`.
- **Tabelle:** la prima tabella `sedi` creata dal pannello era rimasta vuota e senza le colonne giuste. Ho chiesto un comando SQL che creasse `sedi` ed `eventi` con i tipi richiesti (`int8`, `float8`, `text`), le chiavi primarie, la chiave esterna `sede_id → sedi.id` e la Row Level Security, poi ho importato i CSV: prima `sedi` (3 righe), poi `eventi` (6 righe).
- **Regole e permessi:** ho aggiunto con l'SQL Editor la regola «Enable read access for all users» su entrambe le tabelle e i permessi `grant select … to anon`.
- **Programma:** ho chiesto di sostituire Papa Parse con `supabase-js` da CDN e di mettere indirizzo e publishable key in un file `database.js`. Il resto del Programma è rimasto uguale; ora `id` e `sede_id` arrivano come numeri.
- **Info e luoghi:** ho chiesto di generare galleria e schede delle sedi dalle tabelle in un file `sedi.js`, con gli eventi di ogni sede e i messaggi di stato. Swiper ora parte dopo l'arrivo dei dati.
- **Mappa Leaflet (facoltativo):** ho chiesto di sostituire la mappa uMap con una mappa Leaflet con un indicatore per sede, creato da latitudine e longitudine dopo l'arrivo dei dati, con l'altezza del contenitore nel CSS e la citazione di OpenStreetMap. Ho controllato che i tre indicatori fossero sulle sedi giuste.
- **Verifiche:** nome di una sede cambiato dal pannello (cambiato subito in entrambe le pagine), `sede_id` inesistente (rifiutato dalla chiave esterna), regola di lettura eliminata («Nessun evento in programma.»), publishable key sbagliata (messaggi d'errore, meteo funzionante), galleria con tutte le sedi.

### Problemi e soluzioni

- **Tabella creata vuota:** avevo salvato la tabella prima di importare il CSV. Ho risolto creando le tabelle con un comando SQL e importando poi i dati.
- **Pagina senza stile:** avevo sostituito tutto `style.css` con le poche righe nuove invece di aggiungerle in fondo. Ho rimesso il file completo.
- **Mappa uMap con errore 403 nell'anteprima di VS Code:** il browser interno di VS Code viene bloccato da uMap; in Chrome con Live Preview funzionava. Poi l'ho sostituita con Leaflet.
- **Chiavi:** ho dato all'AI solo l'indirizzo del progetto e la publishable key, mai la secret key.