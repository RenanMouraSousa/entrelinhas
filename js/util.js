/* Funções de apoio compartilhadas por todas as páginas */
const CATEGORIAS = ['Política', 'Economia', 'Mundo', 'Tecnologia', 'Esportes', 'Cultura', 'Saúde', 'Pesquisa', 'Opinião'];

const esc = (t) => String(t ?? '').replace(/[&<>"']/g, c => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const urlSegura = (u) => /^https?:\/\//i.test(u || '') ? u : '';
const dataBR = (iso) => new Date(iso).toLocaleDateString('pt-BR');
const paragrafos = (txt) => String(txt || '').split(/\n{2,}/)
  .map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
const iniciais = (nome) => String(nome || '?').trim().split(/\s+/).slice(0, 2)
  .map(p => p[0]).join('').toUpperCase();

function tempoRelativo(iso) {
  const min = Math.round((Date.now() - new Date(iso)) / 60000);
  if (min < 1) return 'Agora mesmo';
  if (min < 60) return `Há ${min} min`;
  const h = Math.round(min / 60);
  if (h < 24) return `Há ${h} h`;
  const d = Math.round(h / 24);
  return d < 7 ? `Há ${d} dia${d > 1 ? 's' : ''}` : dataBR(iso);
}

function corCategoria(cat) {
  const i = CATEGORIAS.indexOf(cat);
  return ['', 'azul', 'vermelho-escuro'][(i < 0 ? 0 : i) % 3];
}
const linkMateria = (id) => `materia.html?id=${encodeURIComponent(id)}`;
const linkEditoria = (cat) => `editoria.html?cat=${encodeURIComponent(cat)}`;

function imgMateria(m) {
  const u = urlSegura(m.imagem_url);
  return u ? `<img src="${esc(u)}" alt="" class="imagem" loading="lazy">`
           : `<img src="imagens/logo.png" alt="" class="imagem sem-imagem">`;
}
const overlay = (m) => `<a class="link-noticia-overlay" href="${linkMateria(m.id)}" aria-label="Ler: ${esc(m.titulo)}"></a>`;

function cardNoticia(m) {
  return `<article class="noticia-card">${imgMateria(m)}
    <div class="conteudo">
      <span class="categoria ${corCategoria(m.categoria)}">${esc(m.categoria)}</span>
      <h3>${esc(m.titulo)}</h3>
      ${m.resumo ? `<p class="resumo">${esc(m.resumo)}</p>` : ''}
      <div class="meta">📅 ${dataBR(m.created_at)} · ${esc(m.tempo_leitura)} min</div>
    </div>${overlay(m)}</article>`;
}
