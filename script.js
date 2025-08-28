// Lista de mensagens
const mensagens = [
  "Bem-vindo ao universo Vortex!",
  "Vortex: onde as aventuras ganham vida.",
  "Entre na Vortex e descubra novos mundos.",
  "Prepare-se para jogar com a Vortex.",
  "Sua próxima missão começa na Vortex.",
  "Vortex: Pressione Start e vamos nessa.",
  "O futuro dos jogos começa na Vortex.",
  "Explore. Conquiste. Vença. Só na Vortex.",
  "Aperte Play e mergulhe na Vortex.",
  "Jogue diferente. Jogue Vortex.",
  "Vortex: histórias que você controla.",
  "Do conceito ao controle: essa é a Vortex.",
  "Vortex: mundos criados para você dominar.",
  "O game nunca acaba quando é feito pela Vortex.",
  "Vortex: cada pixel conta uma história.",
  "Vortex: café, código e criatividade.",
  "Game on! Aqui é Vortex.",
  "A vida é curta demais para não jogar Vortex.",
  "Pixeis e paixão: essa é a Vortex.",
  "Seu save game começa na Vortex."
];

// Escolhe uma mensagem aleatória
const texto = mensagens[Math.floor(Math.random() * mensagens.length)];

// Efeito de digitação
const mensagemElemento = document.getElementById("mensagem");
let i = 0;

function digitar() {
  if (i < texto.length) {
    mensagemElemento.textContent += texto.charAt(i);
    i++;
    setTimeout(digitar, 50); // velocidade
  }
}

digitar();
