const gameArea = document.querySelector(".main-container")

gameboard = (function () {
    const gameboardArray = [];

    const createGameboard = () => {
        gameboardArray.length = 0;
        for (let i = 0; i < 9; i++) {
            gameboardArray.push("")
        }
    }

    const getGameboard = () => gameboardArray;

    // Temporary method for showing gameboard in console
    const displayGameboard = () => {
        console.log(gameboardArray.slice(0, 3))
        console.log(gameboardArray.slice(3, 6))
        console.log(gameboardArray.slice(6, 9))
    }

    const recordMove = (index, playerIcon) => {
        gameboardArray.splice(index, 1, playerIcon);
    }

    const checkWin = () => {
        if (gameboardArray[0] === gameboardArray[1] && gameboardArray[0] === gameboardArray[2] && gameboardArray[0] !== "" ||
            gameboardArray[3] === gameboardArray[4] && gameboardArray[3] === gameboardArray[5] && gameboardArray[3] !== "" ||
            gameboardArray[6] === gameboardArray[7] && gameboardArray[6] === gameboardArray[8] && gameboardArray[6] !== "" ||
            gameboardArray[0] === gameboardArray[3] && gameboardArray[0] === gameboardArray[6] && gameboardArray[0] !== "" ||
            gameboardArray[1] === gameboardArray[4] && gameboardArray[1] === gameboardArray[7] && gameboardArray[1] !== "" ||
            gameboardArray[2] === gameboardArray[5] && gameboardArray[2] === gameboardArray[8] && gameboardArray[2] !== "" ||
            gameboardArray[0] === gameboardArray[4] && gameboardArray[0] === gameboardArray[8] && gameboardArray[0] !== "" ||
            gameboardArray[2] === gameboardArray[4] && gameboardArray[2] === gameboardArray[6] && gameboardArray[2] !== "") {
            return true
        }
    }

    const checkDraw = () => {
        if (gameboardArray[0] !== "" && gameboardArray[1] !== "" && gameboardArray[2] !== "" &&
            gameboardArray[3] !== "" && gameboardArray[4] !== "" && gameboardArray[5] !== "" &&
            gameboardArray[6] !== "" && gameboardArray[7] !== "" && gameboardArray[8] !== "") {
            return true
        }
    }

    return {
        createGameboard,
        getGameboard,
        displayGameboard,
        recordMove,
        checkWin,
        checkDraw
    }
})();

display = (function () {
    const setup = () => {
        for (let i = 0; i < 9; i++) {
            const newDiv = document.createElement("div");
            newDiv.setAttribute("index", `${i}`)
            newDiv.setAttribute("class", "game-tile")
            gameArea.appendChild(newDiv)
        }
    }

    const update = () => {
        const gameboardArray = gameboard.getGameboard()
        for (let i = 0; i < 9; i++) {
            gameTiles[i].textContent = gameboardArray[i]
        }
    }

    setup()
    return {update}
})()

function createPlayer(name, icon) {
    return {name, icon}
}

playGame = (function () {
    gameboard.createGameboard();
    // let playerX = createPlayer(prompt("Player 1 Name:"), "X");
    // let playerO = createPlayer(prompt("Player 2 Name:"), "O");
    let playerX = createPlayer("A", "X");
    let playerO = createPlayer("B", "O");

    let currentPlayer;

    const setActivePlayer = () => {
        currentPlayer === playerX ? currentPlayer = playerO : currentPlayer = playerX;
        return currentPlayer
    }

    const playMove = (activePlayer, index) => {
        console.log(`It's ${activePlayer.name}'s move`);
        if (gameboard.getGameboard()[index] !== "") {
            playGame.setActivePlayer()
            console.log("This position is already taken")
        } else {
            gameboard.recordMove(index, activePlayer.icon)
            gameboard.displayGameboard()
            display.update()
            if (gameboard.checkWin()) {
                console.log(`The winner is ${activePlayer.name}`)
            } else if (gameboard.checkDraw()) {
                console.log("It's a Draw!")
            }
        }
    }

    return {setActivePlayer, playMove};
})();

const gameTiles = document.querySelectorAll(".game-tile")
gameTiles.forEach(tile => {
    tile.addEventListener("click", (event) => {
        if ((!gameboard.checkWin() && !gameboard.checkDraw())) {
            const index = event.target.attributes.index.value;
            const activePlayer = playGame.setActivePlayer()
            playGame.playMove(activePlayer, index)
        }
    })
})