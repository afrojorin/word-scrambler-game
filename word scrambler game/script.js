const words = [
    "apple", "banana", "cherry", "orange", "grape", "lemon", "melon", "peach", "pear", "kiwi",
    "strawberry", "blueberry", "raspberry", "pineapple", "mango", "papaya", "coconut", "apricot", "plum", "fig",
    "lime", "guava", "dragonfruit", "passionfruit", "lychee", "pomegranate", "blackberry", "cranberry", "elderberry", "mulberry"
  ];
  
  let scrambledWord = "";
  let currentWord = "";
  let score = 0;
  let timeLeft = 40;
  let timer;
  
  const scrambledWordElement = document.getElementById("scrambled-word");
  const userInput = document.getElementById("user-input");
  const resultElement = document.getElementById("result");
  const timerElement = document.getElementById("timer");
  const scoreElement = document.getElementById("score");
  const submitBtn = document.getElementById("submit-btn");
  const refreshBtn = document.getElementById("refresh-btn");
  const correctSound = document.getElementById("correct-sound");
  const wrongSound = document.getElementById("wrong-sound");
  const gameOverPopup = document.getElementById("game-over-popup");
  const finalScoreElement = document.getElementById("final-score");
  const playAgainBtn = document.getElementById("play-again-btn");
  
  // Function to scramble a word (ensures it's not the same as the original)
  function scrambleWord(word) {
    let scrambled = word;
    while (scrambled === word) {
      scrambled = word.split("").sort(() => Math.random() - 0.5).join("");
    }
    return scrambled;
  }
  
  // Function to start the game
  function startGame() {
    currentWord = words[Math.floor(Math.random() * words.length)];
    scrambledWord = scrambleWord(currentWord);
    scrambledWordElement.textContent = scrambledWord;
    userInput.value = "";
    resultElement.textContent = "";
    if (timer) clearInterval(timer); // Clear previous timer
    timer = setInterval(updateTimer, 1000);
  }
  
  // Function to update the timer
  function updateTimer() {
    timeLeft--;
    timerElement.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      showGameOverPopup();
    }
  }
  
  // Function to check the user's answer
  function checkAnswer() {
    const userAnswer = userInput.value.toLowerCase().trim(); // Trim whitespace and make case-insensitive
    if (userAnswer === currentWord) {
      resultElement.textContent = "Correct!";
      resultElement.style.color = "green";
      score++;
      scoreElement.textContent = score;
      correctSound.play();
      setTimeout(() => {
        startGame();
      }, 1000);
    } else {
      resultElement.textContent = "Wrong! Try again.";
      resultElement.style.color = "red";
      userInput.classList.add("shake");
      wrongSound.play();
      setTimeout(() => {
        userInput.classList.remove("shake");
      }, 500);
    }
  }
  
  // Function to show the game over popup
  function showGameOverPopup() {
    finalScoreElement.textContent = score;
    gameOverPopup.style.display = "flex";
  }
  
  // Function to reset the game
  function resetGame() {
    timeLeft = 40;
    score = 0;
    scoreElement.textContent = score;
    clearInterval(timer);
    startGame();
    gameOverPopup.style.display = "none";
  }
  
  // Event listeners
  submitBtn.addEventListener("click", checkAnswer);
  refreshBtn.addEventListener("click", resetGame);
  playAgainBtn.addEventListener("click", resetGame);
  
  // Start the game when the page loads
  startGame();