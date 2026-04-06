const perguntas = [
  { 
    pergunta:"Se você receber uma mensagem dizendo ser seu filho e pedindo dinheiro, o que deve fazer?", 
    opcoes:["Enviar o dinheiro","Confirmar ligando para o familiar","Ignorar"], 
    correta:1,
    explicacao:"Golpistas se passam por familiares. Sempre confirme diretamente com a pessoa antes de agir."
  },
  { 
    pergunta:"É seguro clicar em links enviados por desconhecidos?", 
    opcoes:["Sim","Não"], 
    correta:1,
    explicacao:"Links desconhecidos podem conter vírus ou levar a páginas falsas."
  },
  { 
    pergunta:"O banco pede sua senha por mensagem?", 
    opcoes:["Sim","Não"], 
    correta:1,
    explicacao:"Nenhum banco pede senha por mensagem. Isso é tentativa de golpe."
  },
  { 
    pergunta:"Antes de pagar um boleto, o que você deve fazer?", 
    opcoes:["Conferir o beneficiário","Pagar rapidamente"], 
    correta:0,
    explicacao:"Verificar os dados evita pagar boletos falsos."
  },
  { 
    pergunta:"Se tiver dúvida sobre uma mensagem, o que deve fazer?", 
    opcoes:["Pedir ajuda a alguém de confiança","Fazer o pagamento imediatamente"], 
    correta:0,
    explicacao:"Sempre peça ajuda antes de tomar decisões financeiras."
  },
  { 
    pergunta:"Como identificar um site seguro antes de inserir dados pessoais?", 
    opcoes:["Ver se começa com https://","Apenas pelo visual bonito do site","Confiar em qualquer link recebido"], 
    correta:0,
    explicacao:"O HTTPS indica que os dados são criptografados."
  },
  { 
    pergunta:"O que significa o cadeado na barra de endereços do navegador?", 
    opcoes:["O site é seguro e criptografa seus dados","O site é popular","O site não contém vírus"], 
    correta:0,
    explicacao:"O cadeado indica conexão segura (HTTPS)."
  },
  { 
    pergunta:"É seguro usar a mesma senha em vários sites?", 
    opcoes:["Sim","Não"], 
    correta:1,
    explicacao:"Se um site for invadido, todas as suas contas ficam em risco."
  },
  { 
    pergunta:"O que fazer se um site pedir muitos dados desnecessários?", 
    opcoes:["Fornecer tudo sem pensar","Verificar a autenticidade do site antes","Ignorar e fechar o site"], 
    correta:1,
    explicacao:"Sites suspeitos pedem dados excessivos para golpes."
  },
  { 
    pergunta:"Como você pode verificar se um link é confiável?", 
    opcoes:["Passando o mouse sobre o link e conferindo o endereço","Clicando direto para ver o site","Compartilhando com amigos primeiro"], 
    correta:0,
    explicacao:"Ver o link real evita cair em páginas falsas."
  },
  { 
    pergunta:"Um site de compras legítimo deve fornecer:", 
    opcoes:["CNPJ ou CPF do vendedor, endereço e contato","Apenas fotos bonitas dos produtos","Promoções duvidosas"], 
    correta:0,
    explicacao:"Sites confiáveis mostram informações legais e contato."
  },
  { 
    pergunta:"O que você deve fazer se receber um pop-up pedindo sua senha bancária?", 
    opcoes:["Inserir a senha imediatamente","Fechar o pop-up e entrar pelo site oficial do banco","Compartilhar com amigos para confirmar"], 
    correta:1,
    explicacao:"Pop-ups pedindo senha são quase sempre golpes."
  },
  { 
    pergunta:"Ao digitar informações pessoais, você deve verificar:", 
    opcoes:["Se a URL começa com https:// e possui cadeado","Se o site tem cores bonitas","Se o site está na primeira página do Google"], 
    correta:0,
    explicacao:"HTTPS garante segurança na transmissão de dados."
  },
  { 
    pergunta:"O que indica que um site pode ser falso ou fraudulento?", 
    opcoes:["Erros de português e URLs estranhas","Fotos de produtos de alta qualidade","Design moderno"], 
    correta:0,
    explicacao:"Erros e links estranhos são sinais clássicos de fraude."
  },
  { 
    pergunta:"É seguro baixar arquivos de sites desconhecidos?", 
    opcoes:["Sim, se for interessante","Não, pode conter vírus ou malware","Sim, se pedir só nome e e-mail"], 
    correta:1,
    explicacao:"Arquivos podem conter vírus ou malware."
  }
];

let atual = 0;
let pontos = 0;

const perguntaEl = document.getElementById("pergunta");
const opcoesEl = document.getElementById("opcoes");
const resultadoEl = document.getElementById("resultado");
const explicacaoEl = document.getElementById("explicacao");
const btnProxima = document.getElementById("btnProxima");
const btnReiniciar = document.getElementById("btnReiniciar");
const btnComecar = document.getElementById("btnComecar");
const progresso = document.getElementById("progresso");
const infoProgresso = document.getElementById("infoProgresso");
const inicioDiv = document.getElementById("inicio");

btnComecar.onclick = iniciarQuiz;
btnProxima.onclick = proximaPergunta;
btnReiniciar.onclick = reiniciarQuiz;

function iniciarQuiz() {
  inicioDiv.style.display = "none";
  mostrarPergunta();
}

function mostrarPergunta() {
  resultadoEl.innerText = "";
  explicacaoEl.innerText = "";
  resultadoEl.className = "";
  btnProxima.classList.add("esconde-elemento");

  const p = perguntas[atual];
  perguntaEl.innerText = p.pergunta;
  opcoesEl.innerHTML = "";

  p.opcoes.forEach((opcao, index) => {
    const botao = document.createElement("button");
    botao.innerText = opcao;
    botao.classList.add("button-quiz");
    botao.onclick = () => responder(botao, index);
    opcoesEl.appendChild(botao);
  });

  atualizarProgresso();
}

function responder(botao, index) {
  const botoes = document.querySelectorAll("#opcoes button");
  botoes.forEach(b => {
    b.disabled = true;
    b.style.opacity = 0.7;
  });

  const perguntaAtual = perguntas[atual];

  if (index === perguntaAtual.correta) {
    botao.classList.add("correto");
    resultadoEl.innerText = "✔ Resposta correta!";
    resultadoEl.classList.add("correto");
    pontos++;
  } else {
    botao.classList.add("errado");
    resultadoEl.innerText = "❌ Resposta errada!";
    resultadoEl.classList.add("errado");
    botoes[perguntaAtual.correta].classList.add("correto");
  }

  // ⭐ MOSTRAR EXPLICAÇÃO
  explicacaoEl.innerText = perguntaAtual.explicacao;

  btnProxima.classList.remove("esconde-elemento");
}

function proximaPergunta() {
  atual++;
  if (atual < perguntas.length) {
    mostrarPergunta();
  } else {
    finalizarQuiz();
  }
}

function atualizarProgresso() {
  const percentual = ((atual + 1) / perguntas.length) * 100;
  progresso.style.width = percentual + "%";
  infoProgresso.innerText = `Pergunta ${atual + 1} de ${perguntas.length}`;
}

function finalizarQuiz() {
  perguntaEl.innerText = "Quiz terminado!";
  opcoesEl.innerHTML = "";
  explicacaoEl.innerText = "";
  btnProxima.classList.add("esconde-elemento");
  btnReiniciar.classList.remove("esconde-elemento");

  const percentual = (pontos / perguntas.length) * 100;

  if (percentual >= 80) {
    resultadoEl.innerText = `✔ Excelente! Você acertou ${pontos} de ${perguntas.length}`;
    resultadoEl.className = "correto";
  } else if (percentual >= 50) {
    resultadoEl.innerText = `⚠ Atenção! Você acertou ${pontos} de ${perguntas.length}`;
    resultadoEl.className = "errado";
  } else {
    resultadoEl.innerText = `❌ Precisa melhorar! Você acertou ${pontos} de ${perguntas.length}`;
    resultadoEl.className = "errado";
  }

  // 🎉 confetti
  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 }
  });
}

function reiniciarQuiz() {
  atual = 0;
  pontos = 0;

  inicioDiv.style.display = "flex";

  btnProxima.classList.add("esconde-elemento");
  btnReiniciar.classList.add("esconde-elemento");

  perguntaEl.innerText = "";
  opcoesEl.innerHTML = "";
  resultadoEl.innerText = "";
  explicacaoEl.innerText = "";

  resultadoEl.className = "";

  progresso.style.width = "0%";
  infoProgresso.innerText = "";
}