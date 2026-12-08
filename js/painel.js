(async function () {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) { location.replace('entrar.html'); return; }
  const usuario = session.user;
  let editandoId = null;

  const $ = (id) => document.getElementById(id);
  const aviso = (el, texto, tipo) => { el.className = 'msg ' + (tipo || ''); el.textContent = texto; };

  $('categoria').innerHTML = CATEGORIAS.map(c => `<option>${esc(c)}</option>`).join('');
  $('btn-sair').addEventListener('click', async () => { await sb.auth.signOut(); location.replace('index.html'); });

  /* ----- perfil ----- */
  let { data: perfil } = await sb.from('perfis').select('*').eq('id', usuario.id).maybeSingle();
  if (!perfil) {
    const nome = (usuario.email || 'colunista').split('@')[0];
    const r = await sb.from('perfis').insert([{ id: usuario.id, nome }]).select().single();
    perfil = r.data || { nome, cargo: 'Colunista' };
  }
  const mostrarPerfil = () => {
    $('ola').textContent = `Olá, ${perfil.nome}`;
    $('perfil-nome').value = perfil.nome;
    $('perfil-cargo').value = perfil.cargo || '';
  };
  mostrarPerfil();

  $('form-perfil').addEventListener('submit', async (e) => {
    e.preventDefault();
    const nome = $('perfil-nome').value.trim();
    const cargo = $('perfil-cargo').value.trim() || 'Colunista';
    const { error } = await sb.from('perfis').update({ nome, cargo }).eq('id', usuario.id);
    if (error) return aviso($('msg-perfil'), 'Erro: ' + error.message, 'erro');
    perfil = { ...perfil, nome, cargo }; mostrarPerfil();
    aviso($('msg-perfil'), 'Perfil salvo.', 'ok');
  });

  /* ----- matéria (criar / editar) ----- */
  const limparForm = () => {
    editandoId = null;
    $('form-materia').reset();
    $('tempo').value = 5;
    $('titulo-form').textContent = 'Nova matéria';
    $('btn-cancelar').hidden = true;
  };
  $('btn-cancelar').addEventListener('click', () => { limparForm(); aviso($('msg-materia'), ''); });

  $('form-materia').addEventListener('submit', async (e) => {
    e.preventDefault();
    const dados = {
      titulo: $('titulo').value.trim(),
      categoria: $('categoria').value,
      resumo: $('resumo').value.trim() || null,
      imagem_url: urlSegura($('imagem').value.trim()) || null,
      tempo_leitura: Number($('tempo').value) || 5,
      status: $('status').value,
      conteudo: $('conteudo').value.trim()
    };
    const { error } = editandoId
      ? await sb.from('materias').update(dados).eq('id', editandoId)
      : await sb.from('materias').insert([{ ...dados, autor_id: usuario.id }]);
    if (error) return aviso($('msg-materia'), 'Erro ao salvar: ' + error.message, 'erro');
    aviso($('msg-materia'), dados.status === 'publicado' ? 'Matéria publicada!' : 'Rascunho salvo.', 'ok');
    limparForm(); listar();
  });

  async function editar(id) {
    const { data: m, error } = await sb.from('materias').select('*').eq('id', id).single();
    if (error) return aviso($('msg-materia'), 'Erro: ' + error.message, 'erro');
    editandoId = m.id;
    $('titulo').value = m.titulo; $('categoria').value = m.categoria;
    $('resumo').value = m.resumo || ''; $('imagem').value = m.imagem_url || '';
    $('tempo').value = m.tempo_leitura; $('status').value = m.status; $('conteudo').value = m.conteudo;
    $('titulo-form').textContent = 'Editando matéria';
    $('btn-cancelar').hidden = false;
    $('form-materia').scrollIntoView({ behavior: 'smooth' });
  }

  async function listar() {
    const ul = $('lista');
    const { data, error } = await sb.from('materias').select('id,titulo,categoria,status,created_at')
      .eq('autor_id', usuario.id).order('created_at', { ascending: false });
    if (error) { ul.innerHTML = `<li>Erro: ${esc(error.message)}</li>`; return; }
    ul.innerHTML = data.length ? data.map(m => `
      <li>
        <div class="info"><strong>${esc(m.titulo)}</strong>
          <span class="selo ${esc(m.status)}">${esc(m.status)}</span>
          <small>${esc(m.categoria)} · ${dataBR(m.created_at)}</small></div>
        <div class="acoes">
          <a href="${linkMateria(m.id)}">Ver</a>
          <button type="button" data-editar="${m.id}">Editar</button>
          <button type="button" class="excluir" data-excluir="${m.id}">Excluir</button>
        </div>
      </li>`).join('') : '<li>Você ainda não escreveu nenhuma matéria.</li>';
  }
  $('lista').addEventListener('click', async (e) => {
    const ed = e.target.closest('[data-editar]');
    const ex = e.target.closest('[data-excluir]');
    if (ed) editar(ed.dataset.editar);
    if (ex && window.confirm('Excluir esta matéria? Não dá para desfazer.')) {
      const { error } = await sb.from('materias').delete().eq('id', ex.dataset.excluir);
      if (error) aviso($('msg-materia'), 'Erro ao excluir: ' + error.message, 'erro');
      else { if (String(editandoId) === ex.dataset.excluir) limparForm(); listar(); }
    }
  });
  listar();
})();
