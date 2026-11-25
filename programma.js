// Programma di Segnale: costruisce le schede degli eventi dal foglio Google pubblicato (CSV)

// Indirizzi CSV delle schede pubblicate del foglio «Segnale — dati»
const indirizzoEventi = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSJCw6YqYLcOX2njX43X0Q1mttfkl-gm4yw_zTQ0WgOe45cIRrIwuaQNzZngwy6G9GuZ5mYc0otYu6x/pub?gid=215475171&single=true&output=csv';
const indirizzoSedi = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSJCw6YqYLcOX2njX43X0Q1mttfkl-gm4yw_zTQ0WgOe45cIRrIwuaQNzZngwy6G9GuZ5mYc0otYu6x/pub?gid=1819541102&single=true&output=csv';

const griglia = document.getElementById('griglia-eventi');
const stato = document.getElementById('stato-programma');

// Legge un CSV pubblicato e lo trasforma in un elenco di oggetti, come i JSON di prima
async function leggiCsv(indirizzo) {
  const risposta = await fetch(indirizzo);
  if (!risposta.ok) {
    throw new Error('Foglio non disponibile: ' + indirizzo);
  }
  const testo = await risposta.text();
  const risultato = Papa.parse(testo, { header: true, skipEmptyLines: 'greedy' });

  // Se la scheda non è pubblicata, Google risponde con una pagina web invece che con un CSV
  if (!risultato.meta.fields || !risultato.meta.fields.includes('id')) {
    throw new Error('La risposta non è un CSV con i campi attesi: ' + indirizzo);
  }
  return risultato.data;
}

// "2026-06-12" → "Venerdì 12 giugno"
function formattaData(data) {
  const giorno = new Date(data + 'T12:00:00');
  const testo = giorno.toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });
  return testo.charAt(0).toUpperCase() + testo.slice(1);
}

// Crea un elemento con una classe e un testo
function crea(tag, classe, testo) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (testo) elemento.textContent = testo;
  return elemento;
}

// Costruisce la scheda di un evento, con lo stesso HTML delle schede di prima
function creaScheda(evento, sedi) {
  // Nel CSV ogni valore è testo: confronto "1" con "1", togliendo eventuali spazi
  const sede = sedi.find((s) => String(s.id).trim() === String(evento.sede_id).trim());
  const nomeSede = sede ? sede.nome : 'Sede da definire';

  const scheda = crea('article', 'event-card');

  const immagine = document.createElement('img');
  immagine.src = evento.immagine;
  immagine.alt = evento.immagine_alt;
  scheda.append(immagine);

  const corpo = crea('div', 'event-body');
  corpo.append(
    crea('p', 'event-meta', formattaData(evento.data) + ', ' + evento.orario + ' · ' + evento.categoria),
    crea('h3', '', evento.titolo),
    crea('p', '', evento.descrizione)
  );

  const luogo = crea('p', 'event-place');
  luogo.append(crea('strong', '', 'Sede:'), ' ' + nomeSede);
  corpo.append(luogo);

  scheda.append(corpo);
  return scheda;
}

async function caricaProgramma() {
  try {
    const [eventi, sedi] = await Promise.all([
      leggiCsv(indirizzoEventi),
      leggiCsv(indirizzoSedi)
    ]);

    if (eventi.length === 0) {
      stato.textContent = 'Nessun evento in programma.';
      return;
    }

    eventi.forEach((evento) => {
      griglia.append(creaScheda(evento, sedi));
    });
    stato.hidden = true;
  } catch (errore) {
    console.error(errore);
    stato.textContent = 'Il programma non è disponibile. Riprova più tardi.';
    stato.classList.add('stato-errore');
  }
}

caricaProgramma();