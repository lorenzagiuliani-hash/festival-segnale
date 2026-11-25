// Notizie da Torino: titoli del feed RSS di ANSA Piemonte, letti attraverso il foglio pubblicato

// Indirizzo CSV della scheda «notizie» del foglio «Segnale — dati»
const indirizzoNotizie = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSJCw6YqYLcOX2njX43X0Q1mttfkl-gm4yw_zTQ0WgOe45cIRrIwuaQNzZngwy6G9GuZ5mYc0otYu6x/pub?gid=683303693&single=true&output=csv';

const statoNotizie = document.getElementById('stato-notizie');
const elencoNotizie = document.getElementById('elenco-notizie');

// Trasforma la data del feed in una data in italiano.
// "Sun, 22 Nov 2026 22:30:28 +0100" → "22 novembre 2026, 22:30"
// Se non la riconosce, la mostra com'è: una notizia non resta mai senza data.
function formattaDataNotizia(valore) {
  const testo = String(valore || '').trim();
  if (!testo) {
    return 'Data non disponibile';
  }

  let data = new Date(testo);

  // Data in formato italiano, per esempio "22/11/2026 22:30:28"
  if (isNaN(data.getTime())) {
    const italiana = testo.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);
    if (italiana) {
      const [, g, m, a, ore = '0', minuti = '0'] = italiana;
      data = new Date(Number(a), Number(m) - 1, Number(g), Number(ore), Number(minuti));
    }
  }

  if (isNaN(data.getTime())) {
    return testo;
  }

  return data.toLocaleString('it-IT', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Rome'
  });
}

async function caricaNotizie() {
  try {
    const risposta = await fetch(indirizzoNotizie);
    if (!risposta.ok) {
      throw new Error('Foglio delle notizie non disponibile');
    }
    const testo = await risposta.text();
    const risultato = Papa.parse(testo, { header: true, skipEmptyLines: 'greedy' });

    if (!risultato.meta.fields || !risultato.meta.fields.includes('titolo')) {
      throw new Error('La risposta non è il CSV delle notizie');
    }

    const notizie = risultato.data
      .filter((n) => n.titolo && n.link && n.link.startsWith('http'))
      .slice(0, 5);

    if (notizie.length === 0) {
      statoNotizie.textContent = 'Nessuna notizia disponibile in questo momento.';
      return;
    }

    notizie.forEach((notizia) => {
      const voce = document.createElement('li');

      const data = document.createElement('p');
      data.className = 'notizia-data';
      data.textContent = formattaDataNotizia(notizia.data);

      const collegamento = document.createElement('a');
      collegamento.href = notizia.link;
      collegamento.textContent = notizia.titolo;

      voce.append(data, collegamento);
      elencoNotizie.append(voce);
    });

    statoNotizie.hidden = true;
    elencoNotizie.hidden = false;
  } catch (errore) {
    console.error(errore);
    statoNotizie.textContent = 'Le notizie non sono disponibili in questo momento.';
    statoNotizie.classList.add('stato-errore');
  }
}

caricaNotizie();