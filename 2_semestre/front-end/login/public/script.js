/* ---------- TROCA DE TEMA (escuro / claro) ---------- */
var raiz = document.documentElement;
var botaoTema = document.getElementById('tema');

// Aplica o tema e atualiza o botão (lua = padrão, sol = tema claro)
function aplicarTema(claro) {
  if (claro) {
    raiz.setAttribute('data-theme', 'light');
  } else {
    raiz.removeAttribute('data-theme');
  }
  botaoTema.setAttribute('aria-pressed', String(claro));
  botaoTema.setAttribute('aria-label', claro ? 'Ativar tema padrão' : 'Ativar tema claro');
}

// Lê a escolha salva no navegador (se existir)
var temaSalvo = null;
try {
  temaSalvo = localStorage.getItem('tema');
} catch (erro) {}
aplicarTema(temaSalvo === 'claro');

// Ao clicar, alterna o tema e guarda a escolha
botaoTema.addEventListener('click', function () {
  var claro = raiz.getAttribute('data-theme') !== 'light';
  aplicarTema(claro);
  try {
    localStorage.setItem('tema', claro ? 'claro' : 'padrao');
  } catch (erro) {}
});

// Libera as animações só depois do primeiro carregamento
requestAnimationFrame(function () {
  requestAnimationFrame(function () {
    raiz.classList.add('pronto');
  });
});


/* ---------- MOSTRAR / OCULTAR SENHA ---------- */
var senha = document.getElementById('senha');
var toggle = document.getElementById('toggle');

toggle.addEventListener('click', function () {
  var mostrar = senha.type === 'password';
  senha.type = mostrar ? 'text' : 'password';
  toggle.setAttribute('aria-pressed', String(mostrar));
  toggle.setAttribute('aria-label', mostrar ? 'Ocultar senha' : 'Mostrar senha');
});


/* ---------- FORMULÁRIO ---------- */
// Demonstração: impede o envio real do formulário
document.getElementById('form').addEventListener('submit', function (e) {
  e.preventDefault();
});