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

    return {createGameboard, getGameboard, displayGameboard}
})();

