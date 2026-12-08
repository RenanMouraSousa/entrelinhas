(async function () {
  const manchete = document.getElementById('manchete-grid');
  const grid = document.getElementById('noticias-grid');
  const secNoticias = document.getElementById('sec-noticias');
  const secOpiniao = document.getElementById('opiniao');

  const { data, error } = await sb.from('materias')
    .select('id,created_at,titulo,categoria,resumo,imagem_url,tempo_leitura,perfis(nome,cargo)')
    .eq('status', 'publicado').order('created_at', { ascending: false }).limit(40);

  if (error) {
    console.error('Erro ao buscar matérias:', error.message);
    manchete.innerHTML = '<p class="vazio">Não foi possível carregar as matérias agora.</p>';
    return;
  }
  if (!data.length) {
    manchete.innerHTML = '<p class="vazio">Ainda não há matérias publicadas.</p>';
    secNoticias.hidden = true;
    return;
  }

  const [principal, ...resto] = data;
  const laterais = resto.slice(0, 3);
  const cards = resto.slice(3, 12);

  const autor = (m) => m.perfis ? m.perfis.nome : '';
  manchete.innerHTML = `
    <article class="manchete-principal">${imgMateria(principal)}
      <div class="conteudo">
        <span class="categoria">${esc(principal.categoria)}</span>
        <h1>${esc(principal.titulo)}</h1>
        ${principal.resumo ? `<p class="resumo">${esc(principal.resumo)}</p>` : ''}
        <div class="meta">
          <span>📅 ${dataBR(principal.created_at)}</span>
          ${autor(principal) ? `<span>✍️ Por ${esc(autor(principal))}</span>` : ''}
          <span>⏱️ ${esc(principal.tempo_leitura)} min de leitura</span>
        </div>
      </div>${overlay(principal)}
    </article>
    ${laterais.length ? `<div class="sidebar-noticias">${laterais.map(m => `
      <article class="noticia-lateral">${imgMateria(m)}
        <div class="conteudo">
          <span class="categoria ${corCategoria(m.categoria)}">${esc(m.categoria)}</span>
          <h3>${esc(m.titulo)}</h3>
          <div class="meta">${tempoRelativo(m.created_at)}</div>
        </div>${overlay(m)}
      </article>`).join('')}</div>` : ''}`;
  if (!laterais.length) manchete.classList.add('sem-lateral');

  if (cards.length) grid.innerHTML = cards.map(cardNoticia).join('');
  else secNoticias.hidden = true;

  const opinioes = data.filter(m => m.categoria === 'Opinião').slice(0, 4);
  if (opinioes.length) {
    secOpiniao.hidden = false;
    document.getElementById('opiniao-grid').innerHTML = opinioes.map(m => `
      <a class="opiniao-card" href="${linkMateria(m.id)}">
        <div class="avatar" aria-hidden="true">${esc(iniciais(autor(m)))}</div>
        <h4>${esc(m.titulo)}</h4>
        <div class="cargo">${esc(autor(m))}${m.perfis && m.perfis.cargo ? ' · ' + esc(m.perfis.cargo) : ''}</div>
        ${m.resumo ? `<p>${esc(m.resumo)}</p>` : ''}
      </a>`).join('');
  }
})();

// Newsletter
async function assinarNewsletter(e) {
  e.preventDefault();
  const msg = document.getElementById('news-msg');
  const email = e.target.querySelector('input').value.trim();
  const { error } = await sb.from('assinantes').insert([{ email }]);
  if (!error) { msg.textContent = 'Obrigado! Você está inscrito.'; e.target.reset(); }
  else if (error.code === '23505') msg.textContent = 'Este e-mail já está inscrito.';
  else msg.textContent = 'Não foi possível assinar agora. Tente novamente.';
}
document.getElementById('form-news').addEventListener('submit', assinarNewsletter);
