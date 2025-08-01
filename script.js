const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "🧠 Como você costuma tomar decisões difíceis?",
        alternativas: [
            { texto: "Analisando cada detalhe e pensando nas consequências.", tipo: "estrategista" },
            { texto: "Confiando no meu instinto e agindo rápido.", tipo: "impulsivo" }
        ]
    },
    {
        enunciado: "🤝 Qual dessas qualidades mais combina com você?",
        alternativas: [
            { texto: "Lealdade acima de tudo.", tipo: "protetor" },
            { texto: "Coragem, mesmo com medo.", tipo: "corajoso" }
        ]
    },
    {
        enunciado: "🌃 Onde você gostaria de atuar como herói?",
        alternativas: [
            { texto: "Em grandes cidades, onde posso causar impacto.", tipo: "urbano" },
            { texto: "Em qualquer lugar onde houver necessidade.", tipo: "universal" }
        ]
    },
    {
        enunciado: "⚔️ Se você ganhasse poderes hoje, o que faria primeiro?",
        alternativas: [
            { texto: "Criaria um plano para ajudar quem precisa.", tipo: "estrategista" },
            { texto: "Testaria meus poderes em uma aventura maluca.", tipo: "impulsivo" }
        ]
    },
    {
        enunciado: "🦸 Com qual papel você mais se identifica?",
        alternativas: [
            { texto: "O que protege os outros, mesmo em silêncio.", tipo: "protetor" },
            { texto: "O que lidera e inspira todos à sua volta.", tipo: "corajoso" }
        ]
    }
];

let atual = 0;
let pontuacao = {
    estrategista: 0,
    impulsivo: 0,
    protetor: 0,
    corajoso: 0,
    urbano: 0,
    universal: 0
};

function mostraPergunta() {
    const perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.innerHTML = "";

    perguntaAtual.alternativas.forEach(alternativa => {
        const botao = document.createElement("button");
        botao.textContent = alternativa.texto;
        botao.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botao);
    });
}

function respostaSelecionada(alternativaSelecionada) {
    pontuacao[alternativaSelecionada.tipo]++;
    atual++;

    if (atual < perguntas.length) {
        mostraPergunta();
    } else {
        exibeResultado();
    }
}

function exibeResultado() {
    caixaPerguntas.textContent = "";
    caixaAlternativas.innerHTML = "";
    caixaResultado.style.display = "block";

    const tipoFinal = Object.keys(pontuacao).reduce((a, b) => pontuacao[a] > pontuacao[b] ? a : b);

    let resultadoTexto = "";

    switch (tipoFinal) {
        case "estrategista":
            resultadoTexto = "🧬 Você seria um herói estrategista, como o Batman ou a Shuri! Sempre pensando à frente, liderando com inteligência.";
            break;
        case "impulsivo":
            resultadoTexto = "⚡ Você seria um herói veloz e ousado como o Flash ou o Homem-Aranha: rápido, divertido e imprevisível!";
            break;
        case "protetor":
            resultadoTexto = "🛡️ Você seria o herói guardião, como o Capitão América ou a Mulher-Maravilha: firme, leal e pronto para defender todos ao seu redor.";
            break;
        case "corajoso":
            resultadoTexto = "🔥 Você seria o líder corajoso, como o Superman ou a Capitã Marvel: inspirador e incansável diante do perigo.";
            break;
        case "urbano":
            resultadoTexto = "🏙️ Seu domínio é a cidade — como o Demolidor ou o Homem-Aranha — sempre atento ao que acontece nas ruas.";
            break;
        case "universal":
            resultadoTexto = "🌌 Você nasceu para ser um herói cósmico, como os Guardiões da Galáxia ou o Doutor Estranho! Seu impacto alcança mundos.";
            break;
    }

    textoResultado.textContent = resultadoTexto;
}

mostraPergunta();
