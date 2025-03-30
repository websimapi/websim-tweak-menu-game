import * as config from 'config';

// Game state
let gameState = {
    numberGuess: {
        targetNumber: Math.floor(Math.random() * 100) + 1,
        attempts: 0,
        lastResult: ""
    },
    rockPaperScissors: {
        computerChoice: -1,
        result: ""
    },
    diceGame: {
        computerRoll: -1,
        result: ""
    },
    colorMatch: {
        targetColor: {
            r: Math.floor(Math.random() * 256),
            g: Math.floor(Math.random() * 256),
            b: Math.floor(Math.random() * 256)
        },
        score: 0,
        attempts: 0
    },
    highLowCards: {
        currentCard: Math.floor(Math.random() * 13) + 1,
        nextCard: -1,
        streak: 0
    },
    lastPlayButton: config.playButton
};

const gameStatusElement = document.getElementById('game-status');

// Number guessing game
function playNumberGuess() {
    const { targetNumber } = gameState.numberGuess;
    const guess = config.playerGuess;
    
    let result = "";
    
    if (guess === targetNumber) {
        result = `Congratulations! You guessed the number ${targetNumber} correctly in ${gameState.numberGuess.attempts + 1} attempts!`;
        gameState.numberGuess.targetNumber = Math.floor(Math.random() * 100) + 1;
        gameState.numberGuess.attempts = 0;
    } else if (guess < targetNumber) {
        result = `Too low! Try a higher number than ${guess}.`;
        gameState.numberGuess.attempts++;
    } else {
        result = `Too high! Try a lower number than ${guess}.`;
        gameState.numberGuess.attempts++;
    }
    
    gameState.numberGuess.lastResult = result;
    return result;
}

// Rock Paper Scissors game
function playRockPaperScissors() {
    const choices = ["Rock", "Paper", "Scissors"];
    const playerChoice = config.playerChoice;
    const computerChoice = Math.floor(Math.random() * 3);
    gameState.rockPaperScissors.computerChoice = computerChoice;
    
    let result = `You chose ${choices[playerChoice]}. Computer chose ${choices[computerChoice]}. `;
    
    if (playerChoice === computerChoice) {
        result += "It's a tie!";
    } else if (
        (playerChoice === 0 && computerChoice === 2) || 
        (playerChoice === 1 && computerChoice === 0) || 
        (playerChoice === 2 && computerChoice === 1)
    ) {
        result += "You win!";
    } else {
        result += "Computer wins!";
    }
    
    gameState.rockPaperScissors.result = result;
    return result;
}

// Dice game
function playDiceGame() {
    const playerRoll = config.playerRoll;
    const computerRoll = Math.floor(Math.random() * 6) + 1;
    gameState.diceGame.computerRoll = computerRoll;
    
    let result = `You rolled a ${playerRoll}. Computer rolled a ${computerRoll}. `;
    
    if (playerRoll > computerRoll) {
        result += "You win!";
    } else if (playerRoll < computerRoll) {
        result += "Computer wins!";
    } else {
        result += "It's a tie!";
    }
    
    gameState.diceGame.result = result;
    return result;
}

// Color matching game
function playColorMatch() {
    const targetColor = gameState.colorMatch.targetColor;
    const playerColor = {
        r: config.redValue,
        g: config.greenValue,
        b: config.blueValue
    };
    
    // Calculate difference
    const difference = Math.sqrt(
        Math.pow(targetColor.r - playerColor.r, 2) +
        Math.pow(targetColor.g - playerColor.g, 2) +
        Math.pow(targetColor.b - playerColor.b, 2)
    );
    
    gameState.colorMatch.attempts++;
    
    let result = "";
    
    if (difference < 20) {
        gameState.colorMatch.score += 100;
        result = `Perfect match! The target color was rgb(${targetColor.r}, ${targetColor.g}, ${targetColor.b}). +100 points! Total score: ${gameState.colorMatch.score}`;
        gameState.colorMatch.targetColor = {
            r: Math.floor(Math.random() * 256),
            g: Math.floor(Math.random() * 256),
            b: Math.floor(Math.random() * 256)
        };
    } else if (difference < 50) {
        gameState.colorMatch.score += 50;
        result = `Close match! The target color was rgb(${targetColor.r}, ${targetColor.g}, ${targetColor.b}). +50 points! Total score: ${gameState.colorMatch.score}`;
        gameState.colorMatch.targetColor = {
            r: Math.floor(Math.random() * 256),
            g: Math.floor(Math.random() * 256),
            b: Math.floor(Math.random() * 256)
        };
    } else if (difference < 100) {
        gameState.colorMatch.score += 10;
        result = `Not bad! The target color was rgb(${targetColor.r}, ${targetColor.g}, ${targetColor.b}). +10 points! Total score: ${gameState.colorMatch.score}`;
        gameState.colorMatch.targetColor = {
            r: Math.floor(Math.random() * 256),
            g: Math.floor(Math.random() * 256),
            b: Math.floor(Math.random() * 256)
        };
    } else {
        result = `Try again! Adjust your RGB values to get closer to the target color. Current difference: ${Math.floor(difference)}`;
    }
    
    // Update the background with the player's color
    document.body.style.backgroundColor = `rgb(${playerColor.r}, ${playerColor.g}, ${playerColor.b})`;
    
    return result;
}

// High-Low card game
function playHighLowCards() {
    const currentCard = gameState.highLowCards.currentCard;
    const prediction = config.higherOrLower; // 1 for higher, 0 for lower
    
    const nextCard = Math.floor(Math.random() * 13) + 1;
    gameState.highLowCards.nextCard = nextCard;
    
    let result = `Current card: ${currentCard}. Next card: ${nextCard}. `;
    
    if ((prediction === 1 && nextCard > currentCard) || (prediction === 0 && nextCard < currentCard)) {
        gameState.highLowCards.streak++;
        result += `Correct! Your streak is now ${gameState.highLowCards.streak}.`;
    } else if (nextCard === currentCard) {
        result += `Same card! Your streak continues at ${gameState.highLowCards.streak}.`;
    } else {
        result += `Wrong! Your streak of ${gameState.highLowCards.streak} has ended.`;
        gameState.highLowCards.streak = 0;
    }
    
    gameState.highLowCards.currentCard = nextCard;
    
    return result;
}

// Game selection and play
function updateGame() {
    const selectedGame = config.selectedGame;
    const playButton = config.playButton;
    
    // Only update if the play button has changed
    if (playButton === gameState.lastPlayButton) {
        return;
    }
    
    gameState.lastPlayButton = playButton;
    
    let result = "";
    
    switch (selectedGame) {
        case 0:
            result = playNumberGuess();
            break;
        case 1:
            result = playRockPaperScissors();
            break;
        case 2:
            result = playDiceGame();
            break;
        case 3:
            result = playColorMatch();
            break;
        case 4:
            result = playHighLowCards();
            break;
        default:
            result = "Please select a valid game using the selectedGame control.";
    }
    
    gameStatusElement.textContent = result;
}

// Initial game selection message
function updateGameSelection() {
    const selectedGame = config.selectedGame;
    let message = "";
    
    switch (selectedGame) {
        case 0:
            message = "Number Guessing Game: Guess a number between 1 and 100. Change the playerGuess value and press play!";
            break;
        case 1:
            message = "Rock Paper Scissors: Choose 0 (Rock), 1 (Paper), or 2 (Scissors) and press play!";
            break;
        case 2:
            message = "Dice Game: Set your dice roll (1-6) and press play to see if you beat the computer!";
            break;
        case 3:
            message = "Color Matching: Adjust RGB values to match the target color and press play!";
            break;
        case 4:
            message = "High-Low Cards: Predict if the next card will be higher (1) or lower (0) than the current card and press play!";
            break;
        default:
            message = "Please select a valid game.";
    }
    
    gameStatusElement.textContent = message;
}

// Initialize the game
updateGameSelection();

// Update loop
setInterval(() => {
    if (config.selectedGame !== gameState.lastSelectedGame) {
        gameState.lastSelectedGame = config.selectedGame;
        updateGameSelection();
    }
    updateGame();
}, 100);

