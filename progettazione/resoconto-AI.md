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