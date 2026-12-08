(async function () {
  const alvo = document.getElementById('artigo');
  const id = new URLSearchParams(location.search).get('id');
  const voltar = '<a class="voltar" href="index.html">← Voltar às notícias</a>';

  const { data: m, error } = id
    ? await sb.from('materias').select('*, perfis(nome,cargo)').eq('id', id).maybeSingle()
    : { data: null, error: null };

  if (error || !m) {
    alvo.innerHTML = `${voltar}<article><h1>Matéria não encontrada</h1></article>`;
    return;
  }
  document.title = `${m.titulo} | Entre Linhas`;
  const img = urlSegura(m.imagem_url);
  alvo.innerHTML = `${voltar}
    <article>
      ${img ? `<img src="${esc(img)}" alt="${esc(m.titulo)}">` : ''}
      <a class="categoria" href="${linkEditoria(m.categoria)}">${esc(m.categoria)}</a>
      ${m.status === 'rascunho' ? '<span class="selo rascunho">Rascunho</span>' : ''}
      <h1>${esc(m.titulo)}</h1>
      ${m.resumo ? `<p class="resumo">${esc(m.resumo)}</p>` : ''}
      <div class="meta meta-autor">📅 ${dataBR(m.created_at)}
        ${m.perfis ? ` · ✍️ Por ${esc(m.perfis.nome)}${m.perfis.cargo ? ' (' + esc(m.perfis.cargo) + ')' : ''}` : ''}
        · ⏱️ ${esc(m.tempo_leitura)} min de leitura</div>
      <div class="texto-materia">${paragrafos(m.conteudo)}</div>
    </article>`;
})();
