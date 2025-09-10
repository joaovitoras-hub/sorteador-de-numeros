function sortear(){
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let de = parseInt(document.getElementById("de").value);
    let ate = parseInt(document.getElementById("ate").value);

    let sorteados = [];

    let resultado = document.getElementById("resultado");

    if (ate < de){
        resultado.innerHTML = `<label class="texto__paragrafo" style="color: red;"> Não é possível sortear, pois ${de} é maior que ${ate} por favor, digite os números nos lugares certos.</label>`;
        alterarStatusBotao()
        return;
    }

    if (quantidade > (ate - de + 1)) {
        resultado.innerHTML = `<label class="texto__paragrafo" style="color: red;"> Não é possível sortear ${quantidade} números distintos dentro do intervalo de ${de} a ${ate}.</label>`;
        alterarStatusBotao();
        return;
    }

    for (let i = 0; i < quantidade; ) {
        let numero = obterNumeroAleatorio(de, ate);

        if (!sorteados.includes(numero)) {
            sorteados.push(numero);
            i++;
        }
    }

    sorteados.sort((a, b) => a - b);

    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados:  ${sorteados}</label>`

    alterarStatusBotao()
}


function obterNumeroAleatorio(min , max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

let botao;

function alterarStatusBotao(){
    botao = document.getElementById("btn-reiniciar");
    if (botao.classList.contains("container__botao-desabilitado")) {
        botao.classList.remove("container__botao-desabilitado");
        botao.classList.add("container__botao");
    }
}

function reiniciar(){
    document.getElementById("quantidade").value = "";
    document.getElementById("de").value = "";
    document.getElementById("ate").value = "";
    document.getElementById("resultado").innerHTML = `<label class="texto__paragrafo">Números sorteados: nenhum até agora</label>`;
    botao = document.getElementById("btn-reiniciar");
    botao.classList.remove("container__botao");
    botao.classList.add("container__botao-desabilitado");
}
