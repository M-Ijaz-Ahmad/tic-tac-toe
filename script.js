class TicTacToe {
    constructor() {
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.currentPlayer = 'X';
        this.gameActive = false; // Start as false until names are entered
        this.scores = { X: 0, O: 0 };
        this.playerNames = { X: 'Player X', O: 'Player O' };
        this.gameMode = 'two-player'; // 'two-player' or 'vs-computer'
        this.computerPlayer = 'O'; // Computer plays as O

        this.initializeElements();
        this.bindEvents();
        this.updateDisplay();
    }

    initializeElements() {
        this.cells = document.querySelectorAll('[data-cell]');
        this.statusElement = document.getElementById('status');
        this.restartBtn = document.getElementById('restart-btn');
        this.scoreXElement = document.getElementById('score-x');
        this.scoreOElement = document.getElementById('score-o');
        this.playerNamesForm = document.getElementById('player-names-form');
        this.startGameBtn = document.getElementById('start-game-btn');
        this.playerXInput = document.getElementById('player-x-name');
        this.playerOInput = document.getElementById('player-o-name');
        this.playerXDisplay = document.getElementById('player-x-display');
        this.playerODisplay = document.getElementById('player-o-display');
        this.gameBoard = document.querySelector('.game-board');
        this.gameControls = document.querySelector('.game-controls');
        this.gameLayout = document.getElementById('game-layout');
        this.playerOGroup = document.getElementById('player-o-group');
        this.twoPlayerModeBtn = document.getElementById('two-player-mode');
        this.vsComputerModeBtn = document.getElementById('vs-computer-mode');
        
        // New elements for player panels
        this.leftPlayerPanel = document.getElementById('left-player');
        this.rightPlayerPanel = document.getElementById('right-player');
        this.playerXStatus = document.getElementById('player-x-status');
        this.playerOStatus = document.getElementById('player-o-status');
    }

    bindEvents() {
        this.cells.forEach((cell, index) => {
            cell.addEventListener('click', () => this.handleCellClick(index));
        });

        this.restartBtn.addEventListener('click', () => this.restartGame());
        this.startGameBtn.addEventListener('click', () => this.startGame());

        // Add new players button event listener
        const newPlayersBtn = document.getElementById('new-players-btn');
        if (newPlayersBtn) {
            newPlayersBtn.addEventListener('click', () => this.resetGame());
        }

        // Game mode selection
        this.twoPlayerModeBtn.addEventListener('click', () => this.setGameMode('two-player'));
        this.vsComputerModeBtn.addEventListener('click', () => this.setGameMode('vs-computer'));

        // Keyboard support
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // Enter key to start game
        this.playerXInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.startGame();
        });
        this.playerOInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.startGame();
        });
    }

    setGameMode(mode) {
        this.gameMode = mode;

        // Update button states
        this.twoPlayerModeBtn.classList.toggle('active', mode === 'two-player');
        this.vsComputerModeBtn.classList.toggle('active', mode === 'vs-computer');

        // Show/hide player O input based on mode
        if (mode === 'vs-computer') {
            this.playerOGroup.style.display = 'none';
            this.playerOInput.value = 'Computer';
        } else {
            this.playerOGroup.style.display = 'block';
            this.playerOInput.value = '';
        }
    }

    handleCellClick(index) {
        if (this.board[index] !== '' || !this.gameActive) return;

        // Don't allow clicks if it's computer's turn
        if (this.gameMode === 'vs-computer' && this.currentPlayer === this.computerPlayer) {
            return;
        }

        this.makeMove(index);
    }

    makeMove(index) {
        this.board[index] = this.currentPlayer;
        this.cells[index].textContent = this.currentPlayer;
        this.cells[index].classList.add(this.currentPlayer.toLowerCase());

        if (this.checkWin()) {
            this.handleWin();
        } else if (this.checkDraw()) {
            this.handleDraw();
        } else {
            this.switchPlayer();

            // If it's computer's turn, make computer move
            if (this.gameMode === 'vs-computer' && this.currentPlayer === this.computerPlayer) {
                setTimeout(() => this.makeComputerMove(), 500);
            }
        }

        this.updateDisplay();
    }

    makeComputerMove() {
        const availableMoves = this.board
            .map((cell, index) => cell === '' ? index : null)
            .filter(index => index !== null);

        if (availableMoves.length > 0) {
            // Simple AI: try to win, block opponent, or make random move
            let bestMove = this.findBestMove();
            if (bestMove === -1) {
                bestMove = availableMoves[Math.floor(Math.random() * availableMoves.length)];
            }
            this.makeMove(bestMove);
        }
    }

    findBestMove() {
        // Try to win
        for (let i = 0; i < 9; i++) {
            if (this.board[i] === '') {
                this.board[i] = this.computerPlayer;
                if (this.checkWin()) {
                    this.board[i] = '';
                    return i;
                }
                this.board[i] = '';
            }
        }

        // Try to block opponent
        for (let i = 0; i < 9; i++) {
            if (this.board[i] === '') {
                this.board[i] = this.currentPlayer === 'X' ? 'O' : 'X';
                if (this.checkWin()) {
                    this.board[i] = '';
                    return i;
                }
                this.board[i] = '';
            }
        }

        // Prefer center, then corners, then edges
        const center = 4;
        const corners = [0, 2, 6, 8];
        const edges = [1, 3, 5, 7];

        if (this.board[center] === '') return center;

        for (let corner of corners) {
            if (this.board[corner] === '') return corner;
        }

        for (let edge of edges) {
            if (this.board[edge] === '') return edge;
        }

        return -1;
    }

    startGame() {
        const playerXName = this.playerXInput.value.trim() || 'Player X';
        const playerOName = this.playerOInput.value.trim() || 'Computer';

        this.playerNames.X = playerXName;
        this.playerNames.O = playerOName;

        // Update display names
        this.playerXDisplay.textContent = playerXName;
        this.playerODisplay.textContent = playerOName;

        // Hide form and show game layout
        this.playerNamesForm.style.display = 'none';
        this.gameLayout.style.display = 'grid';
        this.gameBoard.style.display = 'grid';
        this.gameControls.style.display = 'flex';

        this.gameActive = true;
        this.updateDisplay();

        // If computer goes first, make computer move
        if (this.gameMode === 'vs-computer' && this.currentPlayer === this.computerPlayer) {
            setTimeout(() => this.makeComputerMove(), 500);
        }
    }

    handleKeyboard(e) {
        const key = e.key;

        // Number keys 1-9 for cell selection
        if (/^[1-9]$/.test(key)) {
            const index = parseInt(key) - 1;
            this.handleCellClick(index);
        }

        // R key for restart
        if (key.toLowerCase() === 'r') {
            this.restartGame();
        }

        // Space bar for restart
        if (key === ' ') {
            e.preventDefault();
            this.restartGame();
        }
    }

    checkWin() {
        const winningCombinations = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];

        return winningCombinations.some(combination => {
            const [a, b, c] = combination;
            return this.board[a] &&
                this.board[a] === this.board[b] &&
                this.board[a] === this.board[c];
        });
    }

    checkDraw() {
        return this.board.every(cell => cell !== '');
    }

    handleWin() {
        this.gameActive = false;
        this.scores[this.currentPlayer]++;
        this.updateScores();

        // Highlight winning cells
        const winningCombination = this.getWinningCombination();
        if (winningCombination) {
            winningCombination.forEach(index => {
                this.cells[index].classList.add('winning');
            });
        }

        this.statusElement.textContent = `${this.playerNames[this.currentPlayer]} wins!`;
        this.statusElement.style.color = '#48bb78';
        
        // Update player status
        this.updatePlayerStatus();
    }

    handleDraw() {
        this.gameActive = false;
        this.statusElement.textContent = "It's a draw!";
        this.statusElement.style.color = '#a0aec0';
        
        // Update player status
        this.updatePlayerStatus();
    }

    getWinningCombination() {
        const winningCombinations = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];

        return winningCombinations.find(combination => {
            const [a, b, c] = combination;
            return this.board[a] &&
                this.board[a] === this.board[b] &&
                this.board[a] === this.board[c];
        });
    }

    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    }

    restartGame() {
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.currentPlayer = 'X';
        this.gameActive = true;

        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o', 'winning');
        });

        this.updateDisplay();
    }

    resetGame() {
        // Show player names form again
        this.playerNamesForm.style.display = 'block';
        this.gameLayout.style.display = 'none';
        this.gameBoard.style.display = 'none';
        this.gameControls.style.display = 'none';

        // Reset everything
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.currentPlayer = 'X';
        this.gameActive = false;
        this.scores = { X: 0, O: 0 };
        this.playerNames = { X: 'Player X', O: 'Player O' };
        this.gameMode = 'two-player';

        // Reset mode buttons
        this.setGameMode('two-player');

        // Clear inputs
        this.playerXInput.value = '';
        this.playerOInput.value = '';

        // Reset displays
        this.playerXDisplay.textContent = 'Player X';
        this.playerODisplay.textContent = 'Player O';
        this.statusElement.textContent = 'Enter player names to start';
        this.updateScores();
        this.updatePlayerStatus();
    }

    updateDisplay() {
        if (this.gameActive) {
            this.statusElement.textContent = `${this.playerNames[this.currentPlayer]}'s turn`;
            this.statusElement.style.color = '#a0aec0';
        }
        this.updatePlayerStatus();
    }

    updatePlayerStatus() {
        // Update player panel highlighting
        this.leftPlayerPanel.classList.toggle('active', this.currentPlayer === 'X' && this.gameActive);
        this.rightPlayerPanel.classList.toggle('active', this.currentPlayer === 'O' && this.gameActive);

        // Update status text
        if (!this.gameActive) {
            this.playerXStatus.textContent = 'Game ended';
            this.playerOStatus.textContent = 'Game ended';
        } else {
            this.playerXStatus.textContent = this.currentPlayer === 'X' ? 'Your turn!' : 'Waiting...';
            this.playerOStatus.textContent = this.currentPlayer === 'O' ? 'Your turn!' : 'Waiting...';
        }
    }

    updateScores() {
        this.scoreXElement.textContent = this.scores.X;
        this.scoreOElement.textContent = this.scores.O;
    }

    // Reset scores
    resetScores() {
        this.scores = { X: 0, O: 0 };
        this.updateScores();
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
}); 