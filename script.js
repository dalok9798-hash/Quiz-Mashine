const questions = {
  currentQuestionIndex++;

  if(currentQuestionIndex < currentQuestions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  finalScoreEl.innerText = `Your Score: ${score}/${currentQuestions.length}`;

  saveLeaderboard(score);
  displayLeaderboard();

  confetti({
    particleCount: 200,
    spread: 100,
    origin: { y: 0.6 }
  });
}

function restartQuiz() {
  location.reload();
}

function saveLeaderboard(score) {
  let scores = JSON.parse(localStorage.getItem("quizScores")) || [];

  scores.push(score);

  scores.sort((a,b)=>b-a);

  scores = scores.slice(0,5);

  localStorage.setItem("quizScores", JSON.stringify(scores));
}

function displayLeaderboard() {
  let scores = JSON.parse(localStorage.getItem("quizScores")) || [];

  leaderboardEl.innerHTML = "<h3>🏆 Leaderboard</h3>";

  scores.forEach((score,index)=>{
    leaderboardEl.innerHTML += `<p>${index+1}. ${score} Points</p>`;
  });
}

// Keyboard shortcuts

document.addEventListener("keydown", (e)=>{
  if(e.key === "Enter") {
    nextBtn.click();
  }
});