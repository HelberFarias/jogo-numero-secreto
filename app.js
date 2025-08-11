let numerosSorteados = []
let numeroLimite = 10;
let numeroAleatorio = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela (tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = (texto);
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate:1.2});
}

function exibirMensagemInicial () {
    exibirTextoNaTela("h1", "Número Secreto!");
    exibirTextoNaTela("p", "Escolha um número entre 1 e 10:");
}
exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector("input").value;  
    
    if (chute == numeroAleatorio) {
        exibirTextoNaTela ("h1", "Acertou!");
        exibirTextoNaTela ("p", "Você descobriu o Número Secreto!");
        let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa"
        let mensagemAcerto = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`
        exibirTextoNaTela("p", mensagemAcerto)
        document.getElementById("reiniciar").removeAttribute("disabled")
    } else {
        if (chute > numeroAleatorio) {
            exibirTextoNaTela ("p", "O número secreto é menor!");
        } else {
            exibirTextoNaTela ("p" ,"O Número Secreto é maior!"); 
        }
    }
    tentativas++
    limparCampo()
    
}

function gerarNumeroAleatorio () {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantNumerosSorteados = numerosSorteados.length;

    if (quantNumerosSorteados == numeroLimite) {
        numerosSorteados = []
    }
    if(numerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        numerosSorteados.push(numeroEscolhido);
        console.log(numerosSorteados);
        return numeroEscolhido;
    }
}

function limparCampo () {
    chute = document.querySelector ("input");
    chute.value = ''
}

function reiniciarJogo() {
    numeroAleatorio = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById("reiniciar").setAttribute("disabled", true);

}




