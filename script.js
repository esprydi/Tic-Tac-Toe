document.addEventListener("DOMContentLoaded", () => {
    const board = Array.from({ length: 3 }, () => Array(3).fill(""));
    const cells = [...document.querySelectorAll(".cell")];
    const resultDisplay = document.getElementById("result");
    const playAgainButton = document.getElementById("play-again");

    let currentPlayer = "X";
    let gameActive = true;

    const winningLines = [
        [[0, 0], [0, 1], [0, 2]],
        [[1, 0], [1, 1], [1, 2]],
        [[2, 0], [2, 1], [2, 2]],
        [[0, 0], [1, 0], [2, 0]],
        [[0, 1], [1, 1], [2, 1]],
        [[0, 2], [1, 2], [2, 2]],
        [[0, 0], [1, 1], [2, 2]],
        [[0, 2], [1, 1], [2, 0]],
    ];

    const updateStatus = (message) => {
        resultDisplay.textContent = message;
    };

    const updateCellView = (row, col) => {
        const cell = document.getElementById(`${row}${col}`);
        if (!cell) return;

        const value = board[row][col];
        cell.textContent = value;
        cell.classList.toggle("x", value === "X");
        cell.classList.toggle("o", value === "O");
        cell.setAttribute("aria-label", `row ${row + 1} column ${col + 1} ${value || "empty"}`);
    };

    const renderBoard = () => {
        for (let row = 0; row < 3; row += 1) {
            for (let col = 0; col < 3; col += 1) {
                updateCellView(row, col);
            }
        }
    };

    const hasWinner = (player) =>
        winningLines.some((line) => line.every(([row, col]) => board[row][col] === player));

    const isBoardFull = () => board.every((row) => row.every((cell) => cell !== ""));

    const endGame = (message) => {
        gameActive = false;
        updateStatus(message);
    };

    const handleMove = (row, col) => {
        if (!gameActive || board[row][col] !== "") return;

        board[row][col] = currentPlayer;
        updateCellView(row, col);

        if (hasWinner(currentPlayer)) {
            endGame(`Player ${currentPlayer} wins!`);
            return;
        }

        if (isBoardFull()) {
            endGame("It's a tie!");
            return;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";
        updateStatus(`It's ${currentPlayer}'s turn`);
    };

    const resetGame = () => {
        for (let row = 0; row < 3; row += 1) {
            for (let col = 0; col < 3; col += 1) {
                board[row][col] = "";
            }
        }

        currentPlayer = "X";
        gameActive = true;
        renderBoard();
        updateStatus("Make your move");
    };

    cells.forEach((cell) => {
        cell.addEventListener("click", () => {
            const row = Number(cell.id[0]);
            const col = Number(cell.id[1]);
            handleMove(row, col);
        });

        cell.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                const row = Number(cell.id[0]);
                const col = Number(cell.id[1]);
                handleMove(row, col);
            }
        });
    });

    playAgainButton.addEventListener("click", resetGame);

    window.resetGame = resetGame;
    updateStatus(`It's ${currentPlayer}'s turn`);
    renderBoard();
});