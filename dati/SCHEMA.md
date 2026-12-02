# Scheda dati — Programma e Info e luoghi di Segnale

## 1. Entità

- **Sede**: un luogo in cui si svolgono gli eventi. Tabella `sedi` del database Supabase.
- **Evento**: un appuntamento del festival (incontro, laboratorio o mostra). Tabella `eventi` dello stesso database.

## 2. Campi

### Sede (tabella `sedi`)

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | `int8`, chiave primaria | `1` |
| `nome` | `text`, nome nel festival | `Officina Nord — Sede centrale` |
| `indirizzo` | `text` | `Corso Duca degli Abruzzi 24, Torino` |
| `luogo` | `text`, luogo reale | `Politecnico, sede centrale` |
| `immagine` | `text`, percorso del file | `assets/luoghi/sede-centrale.jpg` |
| `immagine_alt` | `text`, testo alternativo | `Facciata della sede centrale del Politecnico, con l’ingresso su corso Duca degli Abruzzi` |
| `latitudine` | `float8` | `45.0619` |
| `longitudine` | `float8` | `7.6607` |

### Evento (tabella `eventi`)

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | `int8`, chiave primaria | `1` |
| `titolo` | `text` | `Lettere in movimento` |
| `data` | `text`, formato AAAA-MM-GG | `2026-06-12` |
| `orario` | `text`, formato HH:MM | `10:00` |
| `categoria` | `text` (Incontro, Laboratorio o Mostra) | `Incontro` |
| `descrizione` | `text` | `Come cambia un messaggio quando cambiano le lettere? …` |
| `immagine` | `text`, percorso del file | `assets/lettere-in-movimento.svg` |
| `immagine_alt` | `text`, testo alternativo | `Lettere geometriche disposte su una griglia` |
| `sede_id` | `int8`, chiave esterna verso `sedi.id` | `1` |

Da Supabase `id`, `sede_id`, `latitudine` e `longitudine` arrivano come numeri.

## 3. Chiavi

- **Chiave primaria di Sede:** `id`, numero intero, univoco fra le sedi e stabile.
- **Chiave primaria di Evento:** `id`, numero intero, univoco fra gli eventi e stabile.
- **Chiave esterna:** `eventi.sede_id` fa riferimento a `sedi.id` (vincolo `eventi_sede_id_fkey`). Supabase rifiuta un `sede_id` che non corrisponde a nessuna sede.

## 4. Relazione

Una sede può ospitare zero o più eventi; ogni evento si svolge in una sede. Nome, indirizzo, foto e coordinate di una sede sono scritti solo nella tabella `sedi`: cambiandoli una volta, cambiano in tutte le pagine.

## 5. Quantità

- 3 sedi (id da 1 a 3).
- 6 eventi (id da 1 a 6), tre il venerdì 12 giugno e tre il sabato 13 giugno; ogni sede ne ospita due.

## 6. Chi aggiorna i dati e come

I dati stanno nelle tabelle `sedi` ed `eventi` del progetto Supabase «segnale». Chi gestisce il sito li modifica dal pannello di Supabase, nel Table Editor: non servono commit né push, e la pagina mostra le modifiche ricaricandola.

**Regole di accesso:** su entrambe le tabelle è attiva la Row Level Security, con una sola regola, «Enable read access for all users» (`SELECT` per tutti, condizione `true`), e il permesso `grant select … to anon`. Chi visita il sito può quindi **solo leggere**: non esistono regole per inserire, modificare o cancellare.

Il sito usa l'indirizzo del progetto e la **publishable key**, scritti in `database.js`. La secret key non è mai nel sito né nella repository.

I file `dati/eventi.csv` e `dati/sedi.csv` sono i dati usati per riempire le tabelle; `dati/eventi.json` e `dati/sedi.json` sono le versioni precedenti. Le pagine non li leggono più.

## 7. Che cosa mostrano le pagine

- **Programma** (`programma.html`): legge `eventi` e `sedi` con la libreria `supabase-js` e crea una scheda per ogni evento, con immagine, data, orario, categoria, titolo, descrizione e nome della sede. Mostra «Caricamento del programma…», «Nessun evento in programma.» se la tabella è vuota o non leggibile per mancanza della regola, «Il programma non è disponibile.» in caso di errore, e «Sede da definire» se una sede non si trova.
- **Info e luoghi** (`info.html`): crea dalla tabella `sedi`:
  - la **galleria**, con una foto per sede, testo alternativo, luogo e indirizzo; Swiper si avvia dopo l'arrivo dei dati;
  - la **mappa Leaflet**, con un indicatore per ogni sede da `latitudine` e `longitudine`, creata dopo l'arrivo dei dati e con la citazione di OpenStreetMap;
  - una **scheda per ogni sede**, con luogo, nome nel festival, indirizzo, indicazioni ed eventi ospitati, presi da `eventi`.

  Mostra i messaggi di caricamento, di nessuna sede e d'errore senza bloccare il meteo.

La scheda `notizie` del foglio Google, letta dalla Home, resta una sorgente esterna separata e non è collegata a eventi e sedi.

## Schema Sede–Evento

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita
    SEDE {
        int8 id PK
        text nome
        text indirizzo
        text luogo
        text immagine
        text immagine_alt
        float8 latitudine
        float8 longitudine
    }
    EVENTO {
        int8 id PK
        text titolo
        text data
        text orario
        text categoria
        text descrizione
        text immagine
        text immagine_alt
        int8 sede_id FK
    }
```