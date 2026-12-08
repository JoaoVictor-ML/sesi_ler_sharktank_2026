var raiz = document.documentElement;

// Tema (lua = padrão, sol = claro), com a escolha salva no navegador
var botaoTema = document.getElementById('tema');
function aplicarTema(claro) {
    if (claro) { raiz.setAttribute('data-theme', 'light'); } else { raiz.removeAttribute('data-theme'); }
    botaoTema.setAttribute('aria-pressed', String(claro));
    botaoTema.setAttribute('aria-label', claro ? 'Ativar tema padrão' : 'Ativar tema claro');
}
var salvo = null;
try { salvo = localStorage.getItem('tema'); } catch (e) { }
aplicarTema(salvo === 'claro');
botaoTema.addEventListener('click', function () {
    var claro = raiz.getAttribute('data-theme') !== 'light';
    aplicarTema(claro);
    try { localStorage.setItem('tema', claro ? 'claro' : 'padrao'); } catch (e) { }
});
requestAnimationFrame(function () { requestAnimationFrame(function () { raiz.classList.add('pronto'); }); });

// Abas
document.querySelectorAll('.tab').forEach(function (aba) {
    aba.addEventListener('click', function () {
        document.querySelectorAll('.tab').forEach(function (a) { a.classList.remove('ativo'); a.setAttribute('aria-selected', 'false'); });
        aba.classList.add('ativo'); aba.setAttribute('aria-selected', 'true');
    });
});

// Item ativo do menu lateral
document.querySelectorAll('.nav a').forEach(function (item) {
    item.addEventListener('click', function () {
        document.querySelectorAll('.nav a').forEach(function (i) { i.classList.remove('ativo'); });
        item.classList.add('ativo');
    });
});

// Exibição em grade ou lista
document.querySelectorAll('[data-v]').forEach(function (botao) {
    botao.addEventListener('click', function () {
        document.querySelectorAll('[data-v]').forEach(function (b) { b.classList.remove('ativo'); });
        botao.classList.add('ativo');
        document.getElementById('grade').classList.toggle('lista', botao.dataset.v === 'lista');
    });
});
