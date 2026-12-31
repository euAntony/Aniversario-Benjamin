// ===== EDITE SOMENTE ESTES DADOS =====
const FESTA = {
  nome: 'Nome',                         // nome da aniversariante
  data: 'A definir',                    // ex.: 'Sábado, 20 de março'
  hora: 'A definir',                    // ex.: '15h às 19h'
  local: 'A definir',                   // ex.: 'Rua Exemplo, 100 - Bairro'
  whatsapp: ''                          // DDI + DDD + número, só dígitos: 55XXXXXXXXXXX
};

// Preenche os textos da página
document.querySelectorAll('[data-campo]').forEach((el) => {
  el.textContent = FESTA[el.dataset.campo];
});
document.title = `${FESTA.nome} faz 8 anos!`;

// Links do mapa e da confirmação
const mapa = document.getElementById('btn-mapa');
mapa.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(FESTA.local);
mapa.hidden = FESTA.local === 'A definir';

const mensagem = `Oi! Confirmo presença no aniversário da ${FESTA.nome} 🎉`;
document.getElementById('btn-confirmar').href =
  `https://wa.me/${FESTA.whatsapp}?text=${encodeURIComponent(mensagem)}`;

// Chuva de confete
function soltarConfete() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const enfeites = ['💖', '🌸', '🌹', '✨', '🎀'];

  for (let i = 0; i < 50; i++) {
    const c = document.createElement('span');
    c.className = 'confete';
    c.textContent = enfeites[i % enfeites.length];
    c.style.left = Math.random() * 95 + 'vw';
    c.style.fontSize = 12 + Math.random() * 18 + 'px';
    c.style.animationDuration = 2 + Math.random() * 2 + 's';
    c.style.animationDelay = Math.random() * 0.8 + 's';
    c.addEventListener('animationend', () => c.remove());
    document.body.appendChild(c);
  }
}

// Transição da abertura para o convite
document.getElementById('btn-abrir').addEventListener('click', (evento) => {
  const abertura = document.getElementById('splash-screen');
  const convite = document.getElementById('screen-invitation');

  evento.currentTarget.disabled = true;
  abertura.classList.add('saindo');
  soltarConfete();

  setTimeout(() => {
    abertura.hidden = true;
    convite.hidden = false;
    window.scrollTo(0, 0);
    convite.querySelector('h2').focus();
  }, 600);
});