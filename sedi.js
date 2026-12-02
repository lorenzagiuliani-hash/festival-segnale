// Info e luoghi: galleria e schede delle sedi generate dalle tabelle Supabase «sedi» ed «eventi»

const statoGalleria = document.getElementById('stato-galleria');
const galleria = document.getElementById('galleria');
const slideSedi = document.getElementById('slide-sedi');
const statoSchede = document.getElementById('stato-schede');
const schedeSedi = document.getElementById('schede-sedi');

// Crea un elemento con una classe e un testo
function crea(tag, classe, testo) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (testo) elemento.textContent = testo;
  return elemento;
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

// Una slide della galleria: foto, testo alternativo, luogo e indirizzo
function creaSlide(sede) {
  const slide = crea('div', 'swiper-slide');
  const figura = crea('figure', 'slide-sede');

  const foto = document.createElement('img');
  foto.src = sede.immagine;
  foto.alt = sede.immagine_alt;

  const didascalia = document.createElement('figcaption');
  didascalia.append(
    crea('h3', '', sede.luogo),
    crea('p', '', sede.indirizzo + ' — ' + sede.nome + ' nel festival immaginario.')
  );

  figura.append(foto, didascalia);
  slide.append(figura);
  return slide;
}

// Una scheda: luogo, nome nel festival, indirizzo, indicazioni ed eventi ospitati
function creaScheda(sede, eventi) {
  const scheda = document.createElement('li');

  scheda.append(
    crea('strong', '', sede.luogo),
    crea('span', 'sede-nome', sede.nome),
    crea('span', '', sede.indirizzo)
  );

  const indicazioni = document.createElement('a');
  indicazioni.href = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(sede.indirizzo);
  indicazioni.textContent = 'Indicazioni per ' + sede.luogo;
  scheda.append(indicazioni);

  // Da Supabase id e sede_id arrivano già come numeri
  const eventiSede = eventi.filter((evento) => evento.sede_id === sede.id);

  scheda.append(crea('p', 'sede-eventi-titolo', 'Eventi in questa sede'));

  if (eventiSede.length === 0) {
    scheda.append(crea('p', 'sede-nessun-evento', 'Nessun evento in programma in questa sede.'));
  } else {
    const elenco = crea('ul', 'sede-eventi');
    eventiSede.forEach((evento) => {
      elenco.append(crea('li', '', formattaData(evento.data) + ', ' + evento.orario + ' · ' + evento.titolo));
    });
    scheda.append(elenco);
  }

  return scheda;
}

// Swiper si avvia solo dopo che le slide sono state create
function avviaGalleria() {
  new Swiper('.galleria-sedi', {
    slidesPerView: 1,
    spaceBetween: 16,
    navigation: {
      prevEl: '.swiper-button-prev',
      nextEl: '.swiper-button-next'
    },
    keyboard: {
      enabled: true,
      onlyInViewport: true
    },
    a11y: {
      prevSlideMessage: 'Foto precedente',
      nextSlideMessage: 'Foto successiva',
      firstSlideMessage: 'Questa è la prima foto',
      lastSlideMessage: "Questa è l'ultima foto",
      slideLabelMessage: 'Foto {{index}} di {{slidesLength}}'
    }
  });
}

async function caricaSedi() {
  try {
    const [sedi, eventi] = await Promise.all([
      leggiTabella('sedi'),
      leggiTabella('eventi')
    ]);

    if (sedi.length === 0) {
      statoGalleria.textContent = 'Nessuna sede disponibile.';
      statoSchede.textContent = 'Nessuna sede disponibile.';
      return;
    }

    sedi.forEach((sede) => {
      slideSedi.append(creaSlide(sede));
      schedeSedi.append(creaScheda(sede, eventi));
    });

    statoGalleria.hidden = true;
    galleria.hidden = false;
    avviaGalleria();

    statoSchede.hidden = true;
    schedeSedi.hidden = false;
  } catch (errore) {
    console.error(errore);
    statoGalleria.textContent = 'Le sedi non sono disponibili in questo momento.';
    statoGalleria.classList.add('stato-errore');
    statoSchede.textContent = 'Le sedi non sono disponibili in questo momento.';
    statoSchede.classList.add('stato-errore');
  }
}

caricaSedi();