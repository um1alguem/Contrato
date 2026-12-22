const STORAGE_KEY = 'contrato_garota_magica_madoka';

const compliments = [
  "1. Você tem uma luz própria que deixa qualquer conversa mais leve.",
  "2. Você consegue arrancar sorrisos sinceros mesmo nos dias mais cinzentos.",
  "3. A sua criatividade é simplesmente admirável.",
  "4. Você tem um senso de humor único que torna tudo mais divertido.",
  "5. Você é uma das pessoas mais gentis e acolhedoras que existem.",
  "6. O jeito como você se importa com os amigos mostra o coração gigante que tem.",
  "7. Você tem um estilo e uma personalidade marcantes demais.",
  "8. Você sabe ouvir com atenção e fazer quem está por perto se sentir importante.",
  "9. A sua sensibilidade para perceber os detalhes é um dom raro.",
  "10. Você é incrivelmente resiliente, mesmo quando enfrenta dias difíceis.",
  "11. Você tem ideias brilhantes que sempre surpreendem positivamente.",
  "12. A sua companhia faz o tempo passar voando.",
  "13. Você merece todas as coisas boas que o universo pode oferecer.",
  "14. Você tem uma autenticidade que inspira aqueles com quem conversa.",
  "15. O carinho que você coloca nas pequenas coisas faz toda a diferença.",
  "16. Você é inteligente e sempre traz perspectivas interessantes sobre tudo.",
  "17. Você tem uma energia doce que acalma qualquer tempestade.",
  "18. Você é alguém em quem dá para confiar de olhos fechados.",
  "19. A forma como Você expressa o que sente é genuína e admirável.",
  "20. Você tem um talento natural para tornar o ambiente mais agradável.",
  "21. Você é mais forte do que imagina nos momentos de dúvida.",
  "22. O seu entusiasmo pelas coisas que ama é contagiante.",
  "23. Você tem um gosto impecável para músicas, histórias e estética.",
  "24. Você é um amigo leal que valoriza as conexões verdadeiras.",
  "25. A sua presença melhora o dia de qualquer um.",
  "26. Você tem uma mente criativa cheia de mundos incríveis.",
  "27. Você merece se olhar com o mesmo carinho com que olha para os outros.",
  "28. Você sabe transformar momentos simples em memórias inesquecíveis.",
  "29. A sua dedicação ao que gosta é inspiradora.",
  "30. Você tem um jeito especial que ninguém consegue imitar.",
  "31. Você é capaz de conquistar qualquer objetivo que colocar na mente.",
  "32. O seu jeito espontâneo deixa cada conversa muito mais viva.",
  "33. Você traz esperança e boas energias por onde passa.",
  "34. Você tem uma empatia que é rara nos dias de hoje.",
  "35. A sua risada é uma das melhores coisas de se ouvir.",
  "36. Você é original em cada detalhe do seu jeito de ser.",
  "37. Você não precisa mudar nada para ser extraordinária.",
  "38. Você tem uma coragem que merece ser celebrada.",
  "39. A sua doçura combina perfeitamente com a sua força interior.",
  "40. Você é o tipo de pessoa que faz falta na vida de muitos.",
  "41. Você tem um olhar único sobre a vida e sobre as pessoas.",
  "42. Você sabe exatamente como deixar alguém mais animado.",
  "43. A sua amizade é um presente valioso.",
  "44. Você tem um coração nobre digno de uma verdadeira Soul Gem.",
  "45. Você sempre encontra um jeito bonito de enxergar as coisas.",
  "46. Você é admirável pela sinceridade e pela lealdade.",
  "47. O seu jeitinho de falar sobre o que gosta é cativante.",
  "48. Você tem potencial para realizar sonhos gigantescos.",
  "49. Você ilumina a vida de quem tem a sorte de conhecê-la.",
  "50. Você merece celebrar cada pequena vitória da própria jornada.",
  "51. Você é inteligente, perspicaz e cheia de boas ideias.",
  "52. O seu carisma é impossível de não notar.",
  "53. Você tem uma alma artística e cheia de sensibilidade.",
  "54. Você é alguém que faz o mundo parecer um lugar muito melhor.",
  "55. A sua paciência e compreensão são qualidades preciosas.",
  "56. Você tem um jeito único de demonstrar afeto e cuidado.",
  "57. Você é digna de todo o amor, respeito e admiração do mundo.",
  "58. Você consegue ser divertido e profundo na medida certa.",
  "59. A sua presença traz conforto mesmo à distância.",
  "60. Você tem uma personalidade cativante que conquista naturalmente.",
  "61. Você é cheia de talentos que ainda vão brilhar muito.",
  "62. O seu apoio faz qualquer desafio parecer menor.",
  "63. Você tem uma essência pura e verdadeira.",
  "64. Você sabe valorizar os detalhes que a maioria das pessoas ignora.",
  "65. A sua forma de supera obstáculos mostra o quanto é incrível.",
  "66. Você tem um brilho próprio que não depende da aprovação de ninguém.",
  "67. Você é uma companhia maravilhosa para qualquer hora.",
  "68. Você merece sentir orgulho de quem é hoje.",
  "69. O seu coração é cheio de empatia e boas intenções.",
  "70. Você tem um senso estético e criativo fora de série.",
  "71. Você torna as conversas mais interessantes só por participar delas.",
  "72. Você é alguém que deixa marcas positivas por onde passa.",
  "73. A sua gentileza nunca passa despercebida.",
  "74. Você tem uma força de vontade admirável.",
  "75. Você é única no melhor sentido da palavra.",
  "76. O seu bom humor salva qualquer dia entediante.",
  "77. Você tem uma capacidade linda de sonhar alto.",
  "78. Você é cuidadoso com as palavras e com os sentimentos alheios.",
  "79. A sua energia é acolhedora como um abraço apertado.",
  "80. Você tem tudo para viver um ano repleto de conquistas.",
  "81. Você é inspiradora pela maneira autêntica de existir.",
  "82. Você sabe criar laços verdadeiros.",
  "83. O seu sorriso tem o poder de alegrar quem está por perto.",
  "84. Você é atento, inteligente e cheio de qualidades raras.",
  "85. Você merece se sentir especial todos os dias, não só no seu aniversário.",
  "86. Você tem uma sensibilidade que torna sua amizade insubstituível.",
  "87. A sua determinação vai levá-la muito longe.",
  "88. Você é alguém que vale a pena admirar e proteger.",
  "89. Você traz leveza até para os assuntos mais sérios.",
  "90. O seu jeito de ser exatamente quem é já é motivo de sobra para admiração.",
  "91. Você tem uma mente brilhante e cheia de curiosidade.",
  "92. Você é um amigo que todo mundo gostaria de ter na vida.",
  "93. A sua bondade reflete em cada atitude.",
  "94. Você tem uma magia própria que não precisa de feitiço nenhum.",
  "95. Você é forte, doce e admirável ao mesmo tempo.",
  "96. Você merece toda a felicidade que deseja aos outros.",
  "97. A sua história ainda vai ter capítulos maravilhosos.",
  "98. Você é uma pessoa inesquecível.",
  "99. Você faz a nossa amizade ser uma das melhores coisas do meu dia.",
  "100. Você merece todo o brilho do universo hoje e sempre."
];

function createFallingStars() {
  const starfield = document.getElementById('starfield');
  if (!starfield) return;

  const starCount = 32;
  const colors = ['#ffffff', '#ffe3ec', '#f6e29f', '#ffb6c1', '#d4af37'];

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.classList.add('falling-star');

    const size = Math.random() * 8 + 5; // Estrelinhas bem pequenas (5px a 13px)
    const left = Math.random() * 100;
    const duration = Math.random() * 6 + 7;
    const delay = Math.random() * 10;
    const color = colors[Math.floor(Math.random() * colors.length)];

    star.style.left = `${left}vw`;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.animationDuration = `${duration}s`;
    star.style.animationDelay = `-${delay}s`;

    star.innerHTML = `
      <svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}">
        <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
      </svg>
    `;

    starfield.appendChild(star);
  }
}

function initContractPage() {
  const contractScreen = document.getElementById('contract-screen');
  const rewardScreen = document.getElementById('reward-screen');
  const magicForm = document.getElementById('magic-form');
  const clearBtn = document.getElementById('clear-btn');
  const resetContractBtn = document.getElementById('reset-contract-btn');
  const canvas = document.getElementById('signature-pad');

  if (!canvas || !magicForm) return;

  const ctx = canvas.getContext('2d');
  let drawing = false;
  let hasSigned = false;

  function resizeCanvas() {
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    canvas.width = canvas.offsetWidth * ratio;
    canvas.height = canvas.offsetHeight * ratio;
    ctx.scale(ratio, ratio);
    ctx.strokeStyle = '#e75480';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function startDraw(e) {
    drawing = true;
    hasSigned = true;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  function draw(e) {
    if (!drawing) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  }

  function endDraw() {
    drawing = false;
  }

  function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasSigned = false;
  }

  function showRewards(data) {
    document.getElementById('display-name').textContent = data.name;
    document.getElementById('display-wish').textContent = `"${data.wish}"`;
    document.getElementById('saved-signature').src = data.signature;

    contractScreen.classList.add('hidden');
    rewardScreen.classList.remove('hidden');
  }

  function loadSavedContract() {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      showRewards(JSON.parse(savedData));
    }
  }

  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', endDraw);
  canvas.addEventListener('mouseout', endDraw);

  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove', draw, { passive: false });
  canvas.addEventListener('touchend', endDraw);

  clearBtn.addEventListener('click', clearCanvas);

  magicForm.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!hasSigned) {
      alert('Por favor, desenhe sua assinatura mágica antes de selar o contrato.');
      return;
    }

    const contractData = {
      name: document.getElementById('name').value.trim(),
      wish: document.getElementById('wish').value.trim(),
      signature: canvas.toDataURL()
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(contractData));
    showRewards(contractData);
  });

  resetContractBtn.addEventListener('click', function() {
    localStorage.removeItem(STORAGE_KEY);
    magicForm.reset();
    clearCanvas();
    rewardScreen.classList.add('hidden');
    contractScreen.classList.remove('hidden');
    resizeCanvas();
  });

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  loadSavedContract();
}

// Lógica da Página 2: 100 Elogios
function initComplimentsPage() {
  const listContainer = document.getElementById('compliments-list');
  const randomText = document.getElementById('random-compliment-text');
  const shuffleBtn = document.getElementById('shuffle-btn');

  if (!listContainer) return;

  function showRandomCompliment() {
    const randomIndex = Math.floor(Math.random() * compliments.length);
    // Remove o número inicial para o destaque ficar mais limpo
    randomText.textContent = compliments[randomIndex].replace(/^\d+\.\s*/, '');
  }

  compliments.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'compliment-card';

    const cleanText = item.replace(/^\d+\.\s*/, '');

    card.innerHTML = `
      <span class="compliment-number">${index + 1}</span>
      <p>${cleanText}</p>
    `;
    listContainer.appendChild(card);
  });

  showRandomCompliment();
  shuffleBtn.addEventListener('click', showRandomCompliment);
}

window.addEventListener('DOMContentLoaded', () => {
  createFallingStars();
  initContractPage();
  initComplimentsPage();
});
