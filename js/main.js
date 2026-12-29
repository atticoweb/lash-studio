document.documentElement.classList.add('js');

// ilustrações
document.querySelectorAll('[data-eye]').forEach(el => {
  el.innerHTML = `<svg viewBox="${el.dataset.view || '50 0 580 360'}" aria-hidden="true">${LashArt.eye(el.dataset.eye, {map: el.dataset.map})}</svg>`;
});

// mapeamento interativo
const EFEITOS = {
  natural: ['Natural','Comprimentos equilibrados que acompanham o desenho dos fios. Para quem quer realçar sem chamar atenção.'],
  boneca:  ['Boneca','Fios mais longos no centro, deixando o olhar aberto e arredondado. Favorece olhos menores ou alongados.'],
  gatinho: ['Gatinho','O comprimento cresce até o canto externo, alongando o olhar com efeito de delineado.'],
  esquilo: ['Esquilo','O ponto mais longo fica abaixo do fim da sobrancelha, levantando o olhar sem pesar no canto.']
};
function mostrar(key){
  document.getElementById('mapa').innerHTML =
    `<svg viewBox="45 0 590 400" role="img" aria-label="Mapa de cílios efeito ${EFEITOS[key][0]}">${LashArt.eye('classic',{map:key,labels:true})}</svg>`;
  document.getElementById('efeito-nome').textContent = 'Efeito ' + EFEITOS[key][0];
  document.getElementById('efeito-desc').textContent = EFEITOS[key][1];
  document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === key));
}
document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => mostrar(b.dataset.k)));
mostrar('gatinho');

// navegação
const nav = document.querySelector('nav'), burger = document.querySelector('.burger');
const onScroll = () => nav.classList.toggle('scrolled', scrollY > 40);
addEventListener('scroll', onScroll, {passive:true}); onScroll();
const menu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.textContent = open ? '✕' : '☰'; };
burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
document.querySelectorAll('.links a').forEach(a => a.addEventListener('click', () => menu(false)));

// animação de entrada
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.08});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// agendamento demonstrativo: não envia nada para ninguém
const dlg = document.getElementById('demo'), previa = document.getElementById('previa');
function abrirDemo(texto){ previa.textContent = texto; dlg.showModal(); }
document.querySelectorAll('[data-agendar]').forEach(b => b.addEventListener('click', () =>
  abrirDemo('Olá! Vi o site e quero agendar um horário.')));
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  let t = `Olá! Vi o site e quero agendar.\n\nNome: ${d.get('nome')}\nServiço: ${d.get('servico')}`;
  if (d.get('periodo')) t += `\nPeríodo: ${d.get('periodo')}`;
  if (d.get('msg')) t += `\nMensagem: ${d.get('msg')}`;
  abrirDemo(t);
});
