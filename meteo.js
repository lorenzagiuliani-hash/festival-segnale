// Meteo a Torino adesso: dati da Open-Meteo (https://open-meteo.com/), licenza CC BY 4.0

const indirizzoMeteo = 'https://api.open-meteo.com/v1/forecast?latitude=45.0703&longitude=7.6869&current=temperature_2m,wind_speed_10m&timezone=Europe%2FRome';

const statoMeteo = document.getElementById('stato-meteo');
const datiMeteo = document.getElementById('dati-meteo');

// "2026-11-18T17:15" → "18 novembre, ore 17:15"
function formattaOra(tempo) {
  const [data, ora] = tempo.split('T');
  const giorno = new Date(data + 'T12:00:00').toLocaleDateString('it-IT', {
    day: 'numeric',
    month: 'long'
  });
  return giorno + ', ore ' + ora;
}

async function caricaMeteo() {
  try {
    const risposta = await fetch(indirizzoMeteo);
    if (!risposta.ok) {
      throw new Error('Risposta non valida: ' + risposta.status);
    }

    const meteo = await risposta.json();
    const attuale = meteo.current;
    const unita = meteo.current_units;

    if (!attuale || attuale.temperature_2m === undefined || attuale.wind_speed_10m === undefined) {
      throw new Error('Dati meteo incompleti');
    }

    document.getElementById('meteo-temperatura').textContent =
      Math.round(attuale.temperature_2m) + ' ' + unita.temperature_2m;
    document.getElementById('meteo-vento').textContent =
      Math.round(attuale.wind_speed_10m) + ' ' + unita.wind_speed_10m;
    document.getElementById('meteo-ora').textContent = formattaOra(attuale.time);

    statoMeteo.hidden = true;
    datiMeteo.hidden = false;
  } catch (errore) {
    console.error(errore);
    statoMeteo.textContent = 'Il meteo non è disponibile in questo momento.';
    statoMeteo.classList.add('stato-errore');
  }
}

caricaMeteo();