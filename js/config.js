/* Conexão com o Supabase. A chave "publishable" é pública por design:
   quem protege os dados são as regras RLS do banco (sql/setup.sql). */
const SUPABASE_URL = 'https://kqotbcedptulnhgwwmrm.supabase.co';
const SUPABASE_KEY = 'sb_publishable_RRmphgqcBSyU58uNMz80HQ_mma9c1zi';
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
