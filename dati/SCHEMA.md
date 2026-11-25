# Scheda dati — Programma di Segnale

## 1. Entità

- **Evento**: un appuntamento del festival (incontro, laboratorio o mostra). Scheda `eventi` del foglio Google «Segnale — dati».
- **Sede**: un luogo in cui si svolgono gli eventi. Scheda `sedi` dello stesso foglio.

## 2. Campi

Nel foglio la prima riga di ogni scheda contiene i nomi dei campi. Nel CSV pubblicato ogni valore arriva come testo.

### Evento

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | numero (testo nel CSV) | `1` |
| `titolo` | testo | `Lettere in movimento` |
| `data` | testo, data nel formato AAAA-MM-GG | `2026-06-12` |
| `orario` | testo, ora nel formato HH:MM | `10:00` |
| `categoria` | testo (Incontro, Laboratorio o Mostra) | `Incontro` |
| `descrizione` | testo | `Come cambia un messaggio quando cambiano le lettere? …` |
| `immagine` | testo, percorso del file | `assets/lettere-in-movimento.svg` |
| `immagine_alt` | testo alternativo dell'immagine | `Lettere geometriche disposte su una griglia` |
| `sede_id` | numero (testo nel CSV), riferimento a `Sede.id` | `1` |

### Sede

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | numero (testo nel CSV) | `1` |
| `nome` | testo | `Officina Nord — Sede centrale` |
| `indirizzo` | testo | `Corso Duca degli Abruzzi 24, Torino` |

## 3. Chiavi

- **Chiave primaria di Evento:** `id`, numerico, univoco fra gli eventi e stabile.
- **Chiave primaria di Sede:** `id`, numerico, univoco fra le sedi e stabile.
- **Chiave esterna:** `Evento.sede_id`, che fa riferimento a `Sede.id`.
- Gli `id` non devono essere consecutivi e non si rinumerano.

## 4. Relazione

Una sede può ospitare più eventi; ogni evento si svolge in una sede. `Evento.sede_id` fa riferimento a `Sede.id`.

Nome e indirizzo di una sede sono scritti solo nella scheda `sedi`: per cambiarli basta modificarli una volta e cambiano in tutti gli eventi di quella sede.

## 5. Quantità

- 6 eventi (id da 1 a 6), tre il venerdì 12 giugno e tre il sabato 13 giugno.
- 3 sedi (id da 1 a 3), ciascuna con due eventi.

## 6. Chi aggiorna i dati e come

I dati stanno nel foglio Google «Segnale — dati», con una scheda `eventi` e una scheda `sedi`, pubblicate sul web in formato CSV. Chi ha accesso al foglio modifica le celle: non servono commit né push, e la pagina mostra le modifiche ricaricandola, dopo pochi secondi o qualche minuto. Il foglio pubblicato si può leggere ma non modificare da chi ha l'indirizzo.

I file `dati/eventi.json`, `dati/sedi.json`, `dati/eventi.csv` e `dati/sedi.csv` restano nella repository come copia, ma la pagina non li legge più.

## 7. Che cosa mostra la pagina

La pagina **Programma** (`programma.html`) legge i due CSV pubblicati del foglio con `fetch`, li trasforma in elenchi di oggetti con la libreria Papa Parse e crea una scheda per ogni evento, con immagine e testo alternativo, data, orario e categoria, titolo, descrizione e nome della sede preso dalla scheda `sedi`. Nel CSV ogni valore è testo, quindi `sede_id` e `id` si confrontano come testo.

Mostra inoltre:

- «Caricamento del programma…» mentre legge i dati;
- «Nessun evento in programma.» se la scheda `eventi` ha solo la riga dei nomi dei campi;
- «Il programma non è disponibile.» se un indirizzo non risponde o non restituisce un CSV;
- «Sede da definire» se il `sede_id` di un evento non corrisponde a nessuna sede.

Il foglio contiene anche una scheda `notizie` (`titolo`, `link`, `data`), riempita dalla formula `IMPORTFEED` con le ultime cinque notizie del feed RSS di ANSA Piemonte e pubblicata in CSV. La Home la legge per la sezione «Notizie da Torino». Non è collegata a eventi e sedi.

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