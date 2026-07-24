function verificarRespostas(){
    let pontuacao = 0;
    let p1 = document.querySelector('input[name="linguagem"]:checked')
    let paragrafo1 = document.getElementById('paragrafo1')
    if (p1 && p1.value === "python") {
        pontuacao++;
        mudarCor(paragrafo1, 'green')
    }
    else{
        mudarCor(paragrafo1, 'red')
    }

    let p2 = document.querySelector('input[name="empresa"]:checked')
    let paragrafo2 = document.getElementById('paragrafo2')
    if (p2 && p2.value === "enerrojoyas") {
        pontuacao++;
        mudarCor(paragrafo2, 'green')
    }
    else{
        mudarCor(paragrafo2, 'red')
    }

    let p3 = document.querySelector('input[name="jogo"]:checked')
    let paragrafo3 = document.getElementById('paragrafo3')
    if (p3 && p3.value === "gta6") {
        pontuacao++;
        mudarCor(paragrafo3, 'green')
    }
    else{
        mudarCor(paragrafo3, 'red')
    }
    if (pontuacao === 3) {
        document.getElementById('resultado').textContent = `Parabéns você acertou tudo (${pontuacao}/3)`
    } else if (pontuacao === 2) {
        document.getElementById('resultado').textContent = `Muito bom (${pontuacao}/3)`
    } else if (pontuacao === 1) {
        document.getElementById('resultado').textContent = `Dá para melhorar (${pontuacao}/3)`
    } else {
        document.getElementById('resultado').textContent = `Tente novamente (${pontuacao}/3)`
    }

    document.getElementById('botao').disabled = true
    document.getElementById('botao-jogar-novamente').style.display = 'block'
    
}

function jogarNovamente(){
    const radios = document.querySelectorAll('input[type="radio"]')
    radios.forEach(radio => {
        radio.checked = false
    })

    const paragrafo1 = document.getElementById('paragrafo1')
    const paragrafo2 = document.getElementById('paragrafo2')
    const paragrafo3 = document.getElementById('paragrafo3')
    paragrafo1.style.color = ''
    paragrafo2.style.color = ''
    paragrafo3.style.color = ''

    const resultado = document.getElementById('resultado')
    resultado.textContent = ''

    document.getElementById('botao').disabled = false
    document.getElementById('botao-jogar-novamente').style.display = 'none'

}

function mudarCor(paragrafo, cor){
    paragrafo.style.color = cor;
}