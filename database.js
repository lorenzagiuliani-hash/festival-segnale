// Collegamento al database Supabase del progetto «segnale».
// La publishable key può stare nel sito: i dati sono protetti dalle regole di sola lettura.
// La secret key non va mai qui.

const SUPABASE_URL = 'https://eckxtdnjzrlgahtkwhuj.supabase.co';
const SUPABASE_KEY = 'sb_publishable_CV-elFi5p4MWrBmTmBe5EA_7b3ENrip';

const database = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Legge tutte le righe di una tabella, in ordine di id
async function leggiTabella(nome) {
  const { data, error } = await database.from(nome).select('*').order('id');
  if (error) {
    throw error;
  }
  return data;
}