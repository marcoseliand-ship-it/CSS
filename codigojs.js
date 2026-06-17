let numero1;
let numero2;
let respostaCorreta;
let pontos = 0;

function gerarPergunta(){

    numero1 = Math.floor(Math.random() * 10) + 1;
    numero2 = Math.floor(Math.random() * 10) + 1;

    respostaCorreta = numero1 * numero2;

    document.getElementById("pergunta").innerHTML =
        `${numero1} x ${numero2} = ?`;

    document.getElementById("resposta").value = "";

}

function verificarResposta(){

    let respostaUsuario =
        Number(document.getElementById("resposta").value);

    let mensagem =
        document.getElementById("mensagem");

    if(respostaUsuario === respostaCorreta){

        mensagem.innerHTML = "🎉 Parabéns! Você acertou!";
        mensagem.style.color = "green";

        pontos++;

    }else{

        mensagem.innerHTML =
            `❌ Ops! A resposta correta era ${respostaCorreta}`;

        mensagem.style.color = "red";
    }

    document.getElementById("pontos").innerHTML = pontos;

    setTimeout(() => {

        gerarPergunta();

        mensagem.innerHTML = "";

    }, 2000);

}

gerarPergunta();