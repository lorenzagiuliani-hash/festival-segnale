// Programma di Segnale: costruisce le schede degli eventi da dati/eventi.json e dati/sedi.json

const griglia = document.getElementById('griglia-eventi');
const stato = document.getElementById('stato-programma');

// Legge un file JSON; se non arriva, segnala un errore
async function leggiJson(percorso) {
  const risposta = await fetch(percorso);
  if (!risposta.ok) {
    throw new Error('File non disponibile: ' + percorso);
  }
  return risposta.json();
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
  const sede = sedi.find((s) => s.id === evento.sede_id);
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
      leggiJson('dati/eventi.json'),
      leggiJson('dati/sedi.json')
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