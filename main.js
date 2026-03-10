function pegarValor() {
    let n1 = Number(document.getElementById('n1').value);
    let n2 = Number(document.getElementById('n2').value);
    return { n1, n2 };
}

function soma() {
    let { n1, n2 } = pegarValor();
    let soma = n1 + n2;
    mostrarResultado(soma);
}
function sub() {
    let { n1, n2 } = pegarValor();
    let sub = n1 - n2;
    mostrarResultado(sub);
}
function mul() {
    let { n1, n2 } = pegarValor();
    let mul = n1 * n2;
    mostrarResultado(mul);
}
function div() {
    let { n1, n2 } = pegarValor();
    let div = n1 / n2;
    console.log(div)
    mostrarResultado(div);
}

function mostrarResultado(valor) {
    document.getElementById('resultado').textContent = valor;
}

//atv1

let botao1 = document.getElementById('botao-1');

botao1.addEventListener('click', () => {
    document.getElementById('titulo-1').innerHTML = "Olá, seja bem-vindo!"
});

//atv 2

let botao2 = document.getElementById('botao-2');

botao2.addEventListener('click', () => {
    let nome2 = document.getElementById('nome2').value;
    document.getElementById('titulo-2').innerHTML = `Olá, ${nome2}`;
});

//atv 3

function pegarValor3() {
    let n1 = Number(document.getElementById('num3.1').value);
    let n2 = Number(document.getElementById('num3.2').value);

    return { n1, n2 };
}

function somar3() {
    let { n1, n2 } = pegarValor3();
    let soma = n1 + n2;
    console.log(soma)
    mostrarResultado3(soma);
}

function mostrarResultado3(valor) {
    document.getElementById('titulo-3').textContent = valor;
}

//atv4 

let numero = 0;

function contador() {
    document.getElementById('titulo-4').innerHTML = numero++;
}

// atv 5

function azul() {
    document.getElementById('texto5').style.color = 'blue';
}

function vermelho() {
    document.getElementById('texto5').style.color = 'red';
}

function reset() {
    document.getElementById('texto5').style.color = 'black';
}

// atv 6

function pegarValores6() {
    let n1 = Number(document.getElementById('num6.1').value);
    let n2 = Number(document.getElementById('num6.2').value);
    return { n1, n2 };
}

function num6() {
    let { n1, n2 } = pegarValores6();
    let mul = n1 * n2;
    return exibirResultado6(mul);
}

function exibirResultado6(valor) {
    document.getElementById('resultado6').innerHTML = valor;
}

// atv 7

function mostrarIdade() {
    let idade = Number(document.getElementById('num7').value);
    document.getElementById('idade7').innerText = `Sua idade é: ${idade} anos`
}

// atv 8 

function MudarTexto() {
    document.getElementById('texto8').textContent = 'Texto alterado com JavaScript';
}

// atv 9

function sumirAparecer() {
    let txt = document.getElementById('texto9');

    if (txt.style.display === 'none') {
        txt.style.display = 'block'
    }
    else {
        txt.style.display = 'none'
    }
}

// atv 10

function pegarValor10() {
    let n1 = Number(document.getElementById('num10.1').value);
    let n2 = Number(document.getElementById('num10.2').value);
    return { n1, n2 }
}

function somar10() {
    let { n1, n2 } = pegarValor10();
    let soma = n1 + n2;
    exibirResultado10(soma)
}
function subtrair10() {
    let { n1, n2 } = pegarValor10();
    let subtracao = n1 - n2;
    exibirResultado10(subtracao)
}
function multiplicar10() {
    let { n1, n2 } = pegarValor10();
    let multiplicacao = n1 * n2;
    exibirResultado10(multiplicacao)
}
function dividir10() {
    let { n1, n2 } = pegarValor10();
    if (n2 === 0) {
        exibirResultado10(0)
    }
    else {
        let divisao = n1 / n2;
        exibirResultado10(divisao)
    }
}

function exibirResultado10(operacao) {
    document.getElementById('resultado10').textContent = operacao;
}  