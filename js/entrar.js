(async function () {
  const { data: { session } } = await sb.auth.getSession();
  if (session) { location.replace('painel.html'); return; }

  document.getElementById('form-login').addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = document.getElementById('msg');
    msg.className = 'msg'; msg.textContent = 'Entrando…';
    const f = new FormData(e.target);
    const { error } = await sb.auth.signInWithPassword({ email: f.get('email').trim(), password: f.get('senha') });
    if (error) { msg.className = 'msg erro'; msg.textContent = 'E-mail ou senha incorretos.'; return; }
    location.replace('painel.html');
  });
})();
