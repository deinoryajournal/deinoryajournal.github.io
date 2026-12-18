// ============================================================
// Deinorya Journal — configurazione Supabase
// ------------------------------------------------------------
// Sostituisci i due placeholder qui sotto con i valori del TUO
// progetto Supabase (Dashboard Supabase > Project Settings > API):
//   - SUPABASE_URL:      l'URL del progetto, es. https://abcd1234.supabase.co
//   - SUPABASE_ANON_KEY: la chiave "anon / public"
//
// La chiave anon è pensata per stare nel frontend: la sicurezza
// vera la fanno le policy RLS definite in schema.sql.
//
// ATTENZIONE: non inserire MAI qui la chiave "service_role".
// Quella chiave salta tutte le protezioni e non deve mai finire
// in un sito pubblico.
//
// Finché restano i placeholder, il sito funziona in MODALITÀ DEMO:
// mostra l'articolo sulla Triphala e salva le modifiche solo nel
// browser (localStorage), senza alcun server.
// ============================================================
window.DEINORYA_CONFIG = {
  SUPABASE_URL: "https://xpgkvytukcobzswwpzyj.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_NTLA3yTp8PeB0tu2uXLsug_qTsx4-hy"
};
