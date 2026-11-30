const eeveelutions = [
  { name: 'Vaporeon', id: 134, color: '#4fc3f7' },
  { name: 'Jolteon',  id: 135, color: '#ffd54f' },
  { name: 'Flareon',  id: 136, color: '#ff7043' },
  { name: 'Espeon',   id: 196, color: '#ce93d8' },
  { name: 'Umbreon',  id: 197, color: '#90a4ae' },
  { name: 'Leafeon',  id: 470, color: '#81c784' },
  { name: 'Glaceon',  id: 471, color: '#80deea' },
  { name: 'Sylveon',  id: 700, color: '#f48fb1' }
];

const board = document.getElementById('board');
const movesEl = document.getElementById('moves');
const restartBtn = document.getElementById('restart-btn');

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;
let unflipTimeout = null;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function createBoard() {
  clearTimeout(unflipTimeout);
  board.innerHTML = '';
  moves = 0;
  matchedPairs = 0;
  movesEl.textContent = moves;
  resetTurn();

  const deck = shuffle([...eeveelutions, ...eeveelutions]);

  deck.forEach((poke, index) => {
    const card = document.createElement('div');
    card.classList.add('memory-card');
    card.dataset.pokemon = poke.name;
    card.style.setProperty('--accent', poke.color);
    card.style.animationDelay = `${index * 0.03}s`;

    const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${poke.id}.png`;

    card.innerHTML = `
      <div class="front-face">
        <img src="${imgUrl}" alt="${poke.name}" />
        <span>${poke.name}</span>
      </div>
      <div class="back-face"></div>
    `;

    card.addEventListener('click', flipCard);
    board.appendChild(card);
  });
}

function flipCard() {
  if (lockBoard || this === firstCard) return;

  this.classList.add('flip');

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  moves++;
  movesEl.textContent = moves;
  checkForMatch();
}

function checkForMatch() {
  const isMatch = firstCard.dataset.pokemon === secondCard.dataset.pokemon;
  isMatch ? disableCards() : unflipCards();
}

function disableCards() {
  firstCard.removeEventListener('click', flipCard);
  secondCard.removeEventListener('click', flipCard);
  firstCard.classList.add('matched');
  secondCard.classList.add('matched');

  matchedPairs++;
  resetTurn();

  if (matchedPairs === eeveelutions.length) {
    setTimeout(() => alert(`Vitória em ${moves} jogadas!`), 400);
  }
}

function unflipCards() {
  lockBoard = true;
  unflipTimeout = setTimeout(() => {
    firstCard.classList.remove('flip');
    secondCard.classList.remove('flip');
    resetTurn();
  }, 850);
}

function resetTurn() {
  [firstCard, secondCard, lockBoard] = [null, null, false];
}

restartBtn.addEventListener('click', createBoard);
createBoard();