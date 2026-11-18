# Scheda dati — Programma di Segnale

## 1. Entità

- **Evento**: un appuntamento del festival (incontro, laboratorio o mostra). File: `dati/eventi.json`.
- **Sede**: un luogo in cui si svolgono gli eventi. File: `dati/sedi.json`.

## 2. Campi

### Evento

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | numero | `1` |
| `titolo` | testo | `"Lettere in movimento"` |
| `data` | testo, data nel formato AAAA-MM-GG | `"2026-06-12"` |
| `orario` | testo, ora nel formato HH:MM | `"10:00"` |
| `categoria` | testo (Incontro, Laboratorio o Mostra) | `"Incontro"` |
| `descrizione` | testo | `"Come cambia un messaggio quando cambiano le lettere? …"` |
| `immagine` | testo, percorso del file | `"assets/lettere-in-movimento.svg"` |
| `immagine_alt` | testo alternativo dell'immagine | `"Lettere geometriche disposte su una griglia"` |
| `sede_id` | numero, riferimento a `Sede.id` | `1` |

### Sede

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | numero | `1` |
| `nome` | testo | `"Officina Nord — Sede centrale"` |
| `indirizzo` | testo | `"Corso Duca degli Abruzzi 24, Torino"` |

## 3. Chiavi

- **Chiave primaria di Evento:** `id`, numerico, univoco fra gli eventi e stabile: non cambia se l'evento viene modificato o spostato nel file.
- **Chiave primaria di Sede:** `id`, numerico, univoco fra le sedi e stabile.
- **Chiave esterna:** `Evento.sede_id`, che fa riferimento a `Sede.id`.
- Gli `id` non devono essere consecutivi e non si rinumerano.

## 4. Relazione

Una sede può ospitare più eventi; ogni evento si svolge in una sede. `Evento.sede_id` fa riferimento a `Sede.id`.

Nome e indirizzo di una sede sono scritti solo in `sedi.json`: per cambiarli basta modificarli una volta e cambiano in tutti gli eventi di quella sede.

## 5. Quantità

- 6 eventi (id da 1 a 6), tre il venerdì 12 giugno e tre il sabato 13 giugno.
- 3 sedi (id da 1 a 3), ciascuna con due eventi.

## 6. Chi aggiorna i dati e come

Chi gestisce il sito modifica i file `dati/eventi.json` e `dati/sedi.json` nella repository, fa commit e push su GitHub e GitHub Pages pubblica la nuova versione. Non serve modificare l'HTML: le schede si aggiornano da sole.

## 7. Che cosa mostra la pagina

La pagina **Programma** (`programma.html`) legge i due file con `fetch` e crea una scheda per ogni evento, con immagine e testo alternativo, data, orario e categoria, titolo, descrizione e nome della sede preso da `sedi.json`.

Mostra inoltre:

- «Caricamento del programma…» mentre legge i file;
- «Nessun evento in programma.» se `eventi.json` è vuoto;
- «Il programma non è disponibile.» se un file non si legge;
- «Sede da definire» se il `sede_id` di un evento non corrisponde a nessuna sede.

## Schema Evento–Sede

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita
    SEDE {
        number id PK
        string nome
        string indirizzo
    }
    EVENTO {
        number id PK
        string titolo
        string data
        string orario
        string categoria
        string descrizione
        string immagine
        string immagine_alt
        number sede_id FK
    }
```