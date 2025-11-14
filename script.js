// Initialize variables
let score = 0;
let timeLeft = 30; // Time limit
let lives = 3;     // 3 lives
let timer;
let correctAnswer;

// Generate a math question
function generateQuestion() {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;

    // Random operator: +, -, *
    const operatorIndex = Math.floor(Math.random() * 3);
    const operator = ["+", "-", "*"][operatorIndex];

    switch (operator) {
        case "+":
            correctAnswer = num1 + num2;
            break;
        case "-":
            correctAnswer = num1 - num2;
            break;
        case "*":
            correctAnswer = num1 * num2;
            break;
    }

    // Display question
    document.getElementById("question").textContent = `${num1} ${operator} ${num2}`;
}

// Timer function
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = `Time: ${timeLeft}`;

        if (timeLeft <= 0) {
            endGame("⏳ Time's up!");
        }
    }, 1000);
}

// Check the player's answer
function checkAnswer() {
    const userAnswer = parseFloat(document.getElementById("answerInput").value);

    if (isNaN(userAnswer)) return;

    if (userAnswer === correctAnswer) {
        score++;
        document.getElementById("feedback").style.color = "green";
        document.getElementById("feedback").textContent = "Correct!";
    } else {
        lives--;
        updateLives();
        document.getElementById("feedback").style.color = "red";
        document.getElementById("feedback").textContent = `Wrong! Correct: ${correctAnswer}`;

        if (lives <= 0) {
            endGame("💔 No lives left!");
            return;
        }
    }

    document.getElementById("score").textContent = score;
    document.getElementById("answerInput").value = "";
    generateQuestion();
}

// Update hearts display
function updateLives() {
    document.getElementById("lives").textContent = "❤️".repeat(lives);
}

// End the game
function endGame(message) {
    clearInterval(timer);

    document.getElementById("question").innerHTML = `${message}<br>GAME OVER!`;
    document.getElementById("feedback").textContent = "";
    document.getElementById("answerInput").disabled = true;
    document.getElementById("submit-button").disabled = true;

    document.getElementById("restartBtn").classList.remove("hidden");
}

// Restart the whole game
function restartGame() {
    score = 0;
    timeLeft = 30;
    lives = 3;

    document.getElementById("score").textContent = 0;
    document.getElementById("timer").textContent = "Time: 30";
    updateLives();
    document.getElementById("feedback").textContent = "";

    document.getElementById("answerInput").disabled = false;
    document.getElementById("submit-button").disabled = false;
    document.getElementById("answerInput").value = "";

    document.getElementById("restartBtn").classList.add("hidden");

    generateQuestion();
    startTimer();
}

// Start game when page loads
generateQuestion();
startTimer();
updateLives();
