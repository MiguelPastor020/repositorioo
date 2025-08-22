document.addEventListener('DOMContentLoaded', function () {
    const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade');
    const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade');

    const aumentaFonteBotao = document.getElementById('aumentar-fonte');
    const diminuiFonteBotao = document.getElementById('diminuir-fonte');
    const resetarFonteBotao = document.getElementById('resetar-fonte');

    // pega tamanho atual em rem
    let tamanhoAtualFonte = parseFloat(window.getComputedStyle(document.body).fontSize) / 16;

    // abre/fecha menu
    botaoDeAcessibilidade.addEventListener('click', function () {
        botaoDeAcessibilidade.classList.toggle('rotacao-botao');
        opcoesDeAcessibilidade.classList.toggle('apresenta-lista');
    });

    // aumentar
    aumentaFonteBotao.addEventListener('click', function () {
        tamanhoAtualFonte += 0.1;
        document.body.style.fontSize = `${tamanhoAtualFonte.toFixed(1)}rem`;
        console.log("Fonte aumentada para " + tamanhoAtualFonte.toFixed(1) + "rem");
    });

    // diminuir
    diminuiFonteBotao.addEventListener('click', function () {
        tamanhoAtualFonte = Math.max(0.5, tamanhoAtualFonte - 0.1);
        document.body.style.fontSize = `${tamanhoAtualFonte.toFixed(1)}rem`;
        console.log("Fonte diminuída para " + tamanhoAtualFonte.toFixed(1) + "rem");
    });

    // resetar
    resetarFonteBotao.addEventListener('click', function () {
        tamanhoAtualFonte = 1;
        document.body.style.fontSize = "1rem";
        console.log("Fonte resetada para 1rem");
    });
});
