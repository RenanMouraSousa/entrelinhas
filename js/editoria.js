(async function () {
  const cat = new URLSearchParams(location.search).get('cat') || '';
  document.getElementById('titulo-editoria').textContent = cat || 'Editoria';
  document.title = `${cat || 'Editoria'} | Entre Linhas`;
  const grid = document.getElementById('noticias-grid');

  const { data, error } = await sb.from('materias')
    .select('id,created_at,titulo,categoria,resumo,imagem_url,tempo_leitura')
    .eq('status', 'publicado').eq('categoria', cat).order('created_at', { ascending: false });

  if (error) { grid.innerHTML = '<p class="vazio">Não foi possível carregar agora.</p>'; return; }
  grid.innerHTML = data.length ? data.map(cardNoticia).join('')
                               : '<p class="vazio">Ainda não há matérias nesta editoria.</p>';
})();
