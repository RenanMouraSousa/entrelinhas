/* Conexão com o Supabase. A chave "publishable" é pública por design:
   quem protege os dados são as regras RLS do banco (sql/setup.sql). */
const SUPABASE_URL = 'https://fkszlaialukbvoaqvwto.supabase.co';
const SUPABASE_KEY = 'sb_publishable_aNwWS-1pdq6u9hH36MKJkg_a7BRm_JK';
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
