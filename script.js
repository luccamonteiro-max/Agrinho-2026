let size = 3;
let board = [];
let moves = 0;
let time = 0;
let timer;

const infoTexts = [
    "🌱 O agro sustentável protege o solo e evita erosão.",
    "💧 Uso consciente da água é essencial na agricultura.",
    "🌳 Preservar florestas mantém o equilíbrio climático.",
    "🚜 Tecnologia aumenta a produção sem agredir o meio ambiente.",
    "🌾 Rotação de culturas melhora a fertilidade do solo."
];

const puzzle = document.getElementById('puzzle');
const movesSpan = document.getElementById('moves');
const timeSpan = document.getElementById('time');
const infoText = document.getElementById('infoText');
const victoryScreen = document.getElementById('victoryScreen');
const finalStats = document.getElementById('finalStats');
const startBtn = document.getElementById('startBtn');
const playAgainBtn = document.getElementById('playAgainBtn');

startBtn.addEventListener('click', startGame);
playAgainBtn.addEventListener('click', () => {
    victoryScreen.style.display = 'none';
    startGame();
});

function startGame() {
    size = parseInt(document.getElementById('difficulty').value);
    moves = 0;
    time = 0;
    movesSpan.textContent = moves;
    timeSpan.textContent = time;
    infoText.textContent = "Jogo iniciado! Faça movimentos e aprenda sobre sustentabilidade.";

    clearInterval(timer);
    timer = setInterval(() => {
        time++;
        timeSpan.textContent = time;
    }, 1000);

    createBoard();
    shuffleBoard();
    drawBoard();
}

function createBoard() {
    board = [];
    for (let i = 0; i < size * size; i++) {
        board.push(i);
    }
}

function shuffleBoard() {
    for (let i = board.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [board[i], board[j]] = [board[j], board[i]];
    }
}

function drawBoard() {
    puzzle.innerHTML = '';
    puzzle.style.gridTemplateColumns = `repeat(${size}, 80px)`;

    board.forEach((num, index) => {
        const tile = document.createElement('div');
        tile.classList.add('tile');

        if (num === 0) {
            tile.classList.add('empty');
        } else {
            tile.textContent = num;
            tile.addEventListener('click', () => moveTile(index));
        }

        puzzle.appendChild(tile);
    });
}

function moveTile(index) {
    const emptyIndex = board.indexOf(0);
    const validMoves = [index - 1, index + 1, index - size, index + size];

    if (validMoves.includes(emptyIndex)) {
        [board[index], board[emptyIndex]] = [board[emptyIndex], board[index]];
        moves++;
        movesSpan.textContent = moves;
        infoText.textContent = infoTexts[Math.floor(Math.random() * infoTexts.length)];
        drawBoard();
        checkWin();
    }
}

function checkWin() {
    for (let i = 0; i < board.length - 1; i++) {
        if (board[i] !== i + 1) return;
    }

    clearInterval(timer);
    finalStats.textContent = `Você venceu em ${moves} movimentos e ${time} segundos!`;
    victoryScreen.style.display = 'flex';
}