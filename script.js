var wordElement = document.getElementById('word');
var inputElement = document.getElementById('input');
var scoreElement = document.getElementById('score');
var highScoreElement = document.getElementById('high-score');
var timeElement = document.getElementById('time');
var modalElement = document.getElementById('modal');
var finalScoreElement = document.getElementById('final-score');
var restartBtn = document.getElementById('restart-btn');

var words = [
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "I",
  "it", "for", "not", "on", "with", "he", "as", "you", "do", "at",
  "this", "but", "his", "by", "from", "they", "we", "say", "her", "she",
  "or", "an", "will", "my", "one", "all", "would", "there", "their", "what",
  "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
  "when", "make", "can", "like", "time", "no", "just", "him", "know", "take",
  "people", "into", "year", "your", "good", "some", "could", "them", "see", "other",
  "than", "then", "now", "look", "only", "come", "its", "over", "think", "also",
  "back", "after", "use", "two", "how", "our", "work", "first", "well", "way",
  "even", "new", "want", "because", "any", "these", "give", "day", "most", "us"
];



var randomWord = "";
var score = 0;
var highScore = 0;
var time = 10;
var timer = null;

function getRandomWord() {
  var newWord = words[Math.floor(Math.random() * words.length)];
  
  while (newWord === randomWord) {
    newWord = words[Math.floor(Math.random() * words.length)];
  }
  
  return newWord;
}

function startGame() {
  score = 0;
  time = 10;
  
  scoreElement.innerText = score;
  timeElement.innerText = time;
  inputElement.value = "";
  inputElement.disabled = false;
  modalElement.style.display = "none";
  
  randomWord = getRandomWord();
  wordElement.innerText = randomWord;
  inputElement.focus();

  clearInterval(timer);
  
  timer = setInterval(function() {
    time = time - 1;
    timeElement.innerText = time;

    if (time <= 0) {
      clearInterval(timer);
      gameOver();
    }
  }, 1000);
}

function gameOver() {
  inputElement.disabled = true;
  finalScoreElement.innerText = score;
  
  if (score > highScore) {
    highScore = score;
    highScoreElement.innerText = highScore;
  }
  
  modalElement.style.display = "flex";
}

inputElement.addEventListener('input', function() {
  var userText = inputElement.value.trim();

  if (userText.toLowerCase() === randomWord.toLowerCase()) {
    score = score + 1;
    time = time + 5;
    
    scoreElement.innerText = score;
    timeElement.innerText = time;
    inputElement.value = "";
    
    randomWord = getRandomWord();
    wordElement.innerText = randomWord;
  }
});

restartBtn.addEventListener('click', function() {
  startGame();
});

startGame();