/* Cabeçalho, menu e rodapé compartilhados */
(function () {
  const NAV = ['Política', 'Economia', 'Mundo', 'Tecnologia', 'Esportes', 'Cultura', 'Pesquisa', 'Opinião'];
  const catAtual = new URLSearchParams(location.search).get('cat');
  const naHome = /(^|\/)(index\.html)?$/.test(location.pathname);

  const header = document.getElementById('site-header');
  if (header) header.innerHTML = `
    <header class="header"><div class="container">
      <a class="header-logo" href="index.html" aria-label="Entre Linhas - página inicial">
        <img src="imagens/logo.png" alt="">
        <div class="header-identidade">
          <div class="nome-jornal">Entre <span>Linhas</span></div>
          <div class="subtitulo">Jornalismo com profundidade</div>
        </div>
      </a>
    </div></header>
    <nav class="nav-principal"><div class="container">
      <button class="menu-hamburguer" type="button" aria-controls="nav-menu" aria-expanded="false">☰ Menu</button>
      <ul id="nav-menu">
        <li><a href="index.html" class="${naHome ? 'ativo' : ''}">Início</a></li>
        ${NAV.map(c => `<li><a href="${linkEditoria(c)}" class="${c === catAtual ? 'ativo' : ''}">${esc(c)}</a></li>`).join('')}
        <li class="nav-jornalista"><a href="entrar.html" id="link-jornalista">✍️ Área do Jornalista</a></li>
      </ul>
    </div></nav>`;

  const botao = document.querySelector('.menu-hamburguer');
  if (botao) botao.addEventListener('click', () => {
    const aberto = document.getElementById('nav-menu').classList.toggle('ativo');
    botao.setAttribute('aria-expanded', aberto);
  });

  // se já estiver logado, o botão leva direto ao painel
  sb.auth.getSession().then(({ data }) => {
    const a = document.getElementById('link-jornalista');
    if (a && data.session) { a.href = 'painel.html'; a.textContent = '✍️ Meu painel'; }
  });

  const rodape = document.getElementById('site-footer');
  if (rodape) rodape.innerHTML = `
    <footer class="footer"><div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <div class="footer-logo">
            <img src="imagens/logo.png" alt="Logo" style="width: 80px; height: 80px; object-fit: contain; margin-right: -30px;">
            <span>Entre Linhas</span>
          </div>
          <p>O Entre Linhas nasce com o propósito de dar voz, visibilidade e protagonismo às iniciativas que movimentam o ecossistema da Espro. Mais do que registrar o que está na superfície, nossa missão é investigar e apresentar as histórias, os desafios e os bastidores de cada empresa criada no curso. Através de uma cobertura dinâmica e envolvente, conectamos o público à essência desses negócios, mostrando o impacto de quem faz acontecer por trás das câmeras e dos microfones.</p>
        </div>
        <div class="footer-col"><h3>Editorias</h3><ul>
          ${['Política', 'Economia', 'Mundo', 'Tecnologia', 'Esportes', 'Cultura'].map(c => `<li><a href="${linkEditoria(c)}">${c}</a></li>`).join('')}
        </ul></div>
        <div class="footer-col"><h3>Institucional</h3><ul>
          <li><a href="#">Sobre nós</a></li><li><a href="#">Expediente</a></li>
          <li><a href="#">Política de Privacidade</a></li><li><a href="#">Termos de Uso</a></li>
          <li><a href="#">Anuncie</a></li><li><a href="#">Trabalhe Conosco</a></li>
        </ul></div>
        <div class="footer-col"><h3>Contato</h3><ul>
          <li><a href="#">📧 turma15388@gmail.com</a></li><li><a href="#">📞 (11) 4002-8922</a></li>
          <li><a href="#">📍 São Paulo, SP</a></li>
          <li><a href="https://www.instagram.com/entre_linhas_jornal/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
        </ul></div>
      </div>
      <div class="footer-bottom"><p>© 2026 Entre Linhas — Todos os direitos reservados. CNPJ: 00.000.000/0001-00</p></div>
    </div></footer>`;

  const topo = document.createElement('button');
  topo.className = 'scroll-top'; topo.textContent = '↑'; topo.setAttribute('aria-label', 'Voltar ao topo');
  topo.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(topo);
  window.addEventListener('scroll', () => topo.classList.toggle('visivel', window.scrollY > 300));
})();
