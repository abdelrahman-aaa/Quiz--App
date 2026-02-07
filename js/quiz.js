/**
 * ============================================
 * QUIZ CLASS
 * ============================================
 * 
 * This class manages the entire quiz game state.
 * 
 * PROPERTIES TO CREATE:
 * - category (string) - The selected category ID
 * - difficulty (string) - easy, medium, or hard
 * - numberOfQuestions (number) - How many questions
 * - playerName (string) - The player's name
 * - score (number) - Current score, starts at 0
 * - questions (array) - Questions from API, starts empty
 * - currentQuestionIndex (number) - Which question we're on, starts at 0
 * 
 * METHODS TO IMPLEMENT:
 * - constructor(category, difficulty, numberOfQuestions, playerName)
 * - async getQuestions() - Fetch questions from API
 * - buildApiUrl() - Create the API URL with parameters
 * - incrementScore() - Add 1 to score
 * - getCurrentQuestion() - Get the current question object
 * - nextQuestion() - Move to next question, return true/false
 * - isComplete() - Check if quiz is finished
 * - getScorePercentage() - Calculate percentage (0-100)
 * - saveHighScore() - Save to localStorage
 * - getHighScores() - Load from localStorage
 * - isHighScore() - Check if current score qualifies
 * - endQuiz() - Generate results screen HTML
 * 
 */



  // TODO: Create constructor
  // Initialize all properties mentioned above
  
  
  // TODO: Create async getQuestions() method
  // 1. Build the API URL using buildApiUrl()
  // 2. Use fetch() to get data
  // 3. Check if response.ok, throw error if not
  // 4. Parse JSON: const data = await response.json()
  // 5. Check if data.response_code === 0 (success)
  // 6. Store data.results in this.questions
  // 7. Return this.questions
  
  
  // TODO: Create buildApiUrl() method
  // Use URLSearchParams to build query string
  // Example result: "https://opentdb.com/api.php?amount=10&difficulty=easy"
  
  
  // TODO: Create incrementScore() method
  // Simply add 1 to this.score
  
  
  // TODO: Create getCurrentQuestion() method
  // Return this.questions[this.currentQuestionIndex]
  // Return null if index is out of bounds
  
  
  // TODO: Create nextQuestion() method
  // Increment currentQuestionIndex
  // Return true if there are more questions
  // Return false if quiz is complete
  
  
  // TODO: Create isComplete() method
  // Return true if currentQuestionIndex >= questions.length
  
  
  // TODO: Create getScorePercentage() method
  // Calculate: (score / numberOfQuestions) * 100
  // Round to whole number using Math.round()
  
  
  // TODO: Create saveHighScore() method
  // 1. Get existing high scores using getHighScores()
  // 2. Create new score object: { name, score, total, percentage, difficulty, date }
  // 3. Push to array
  // 4. Sort by percentage (highest first)
  // 5. Keep only top 10
  // 6. Save to localStorage using JSON.stringify()
  
  
  // TODO: Create getHighScores() method
  // 1. Get from localStorage using 'quizHighScores' key
  // 2. Parse JSON
  // 3. Return array (or empty array if nothing saved)
  // Wrap in try/catch for safety
  
  
  // TODO: Create isHighScore() method
  // Return true if:
  // - Less than 10 saved, OR
  // - Current percentage beats the lowest saved score
  
  
  // TODO: Create endQuiz() method
  // 1. Calculate percentage
  // 2. Check if it's a high score
  // 3. If yes, save it (BEFORE getting high scores for display)
  // 4. Get high scores (AFTER saving)
  // 5. Return HTML string for results screen
  //    (See index.html for the HTML structure to use)
  

export default class Quiz {

  #category = "";
  #difficulty = "";
  #numberOfQuestions = 0;
  #playerName = "";
  #score = 0
  #questions = []
  #currentQuestionIndex = 0;
  constructor(category, difficulty, numberOfQuestions, playerName) {
    this.#category = category;
    this.#difficulty = difficulty;
    this.#numberOfQuestions = numberOfQuestions;
    this.#playerName = playerName;
  }

  buildApiUrl() {
    const baseUrl = "https://opentdb.com/api.php";
    const params = new URLSearchParams();
    params.append("amount", this.#numberOfQuestions);
    if (this.#category) {
      params.append("category", this.#category);
    }
    if (this.#difficulty) {
      params.append("difficulty", this.#difficulty);
    }
    return `${baseUrl}?${params.toString()}`;
  }

  async getQuestions() {
    try {
      const url = this.buildApiUrl();
      const res = await fetch(url);
      if (!res.ok) {
        if (res.status === 429) {
          throw new Error("Rate limit exceeded. Please wait a moment and try again.");
        }
        throw new Error("Failed to fetch questions");
      }
      const data = await res.json();
      if (data.response_code === 0) {
        this.#questions = data.results;
      } else {
        throw new Error("API returned error code: " + data.response_code);
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
    return this.#questions;
  }

  incrementScore() {
    this.#score += 1;
  }

  getCurrentQuestionIndex() {
    return this.#currentQuestionIndex;
  }

  getNumberOfQuestions() {
    return this.#numberOfQuestions;
  }

  getScore() {
    return this.#score;
  }

  getCategory() {
    return this.#category;
  }

  getDifficulty() {
    return this.#difficulty;
  }

  getCurrentQuestion() {
    if (this.#currentQuestionIndex >= 0 && this.#currentQuestionIndex < this.#questions.length) {
      return this.#questions[this.#currentQuestionIndex];
    }
    return null;
  }

  nextQuestion() {
    this.#currentQuestionIndex++;
    return this.#currentQuestionIndex < this.#questions.length;
  }

  isComplete() {
    return this.#currentQuestionIndex >= this.#questions.length;
  }

  getScorePercentage() {
    return Math.round((this.#score / this.#numberOfQuestions) * 100)
  }

  saveHighScore() {
    const highScores = this.getHighScores();
    const percentage = this.getScorePercentage();
    const newScore = {
      name: this.#playerName,
      score: this.#score,
      total: this.#numberOfQuestions,
      percentage: percentage,
      difficulty: this.#difficulty,
      date: new Date().toISOString()
    };
    highScores.push(newScore);
    highScores.sort((a, b) => b.percentage - a.percentage);
    const top10 = highScores.slice(0, 10);
    localStorage.setItem("quizHighScores", JSON.stringify(top10));
  }

  getHighScores() {
    try {
      const scores = localStorage.getItem("quizHighScores");
      return scores ? JSON.parse(scores) : [];
    } catch (err) {
      console.log(err);
      return [];
    }
  }


  isHighScore() {
    const highScores = this.getHighScores();
    if (highScores.length < 10) {
      return true;
    }
    const currentPercentage = this.getScorePercentage();
    const lowestScore = highScores[highScores.length - 1];
    return currentPercentage > lowestScore.percentage;
  }

  endQuiz() {
    const percentage = this.getScorePercentage();
    const isHigh = this.isHighScore();
    
    if (isHigh) {
      this.saveHighScore();
    }
    
    const highScores = this.getHighScores();
    const scoreDisplay = `${this.#score}/${this.#numberOfQuestions}`;
    
    let leaderboardHTML = "";
    if (highScores.length > 0) {
      leaderboardHTML = `
        <div class="leaderboard">
          <h4 class="leaderboard-title">
            <i class="fa-solid fa-trophy"></i> Leaderboard
          </h4>
          <ul class="leaderboard-list">
      `;
      
      highScores.forEach((score, index) => {
        let medalClass = "";
        if (index === 0) medalClass = "gold";
        else if (index === 1) medalClass = "silver";
        else if (index === 2) medalClass = "bronze";
        
        leaderboardHTML += `
            <li class="leaderboard-item ${medalClass}">
              <span class="leaderboard-rank">#${index + 1}</span>
              <span class="leaderboard-name">${score.name}</span>
              <span class="leaderboard-score">${score.percentage}%</span>
            </li>
        `;
      });
      
      leaderboardHTML += `
          </ul>
        </div>
      `;
    }
    
    const newRecordBadge = isHigh ? `
      <div class="new-record-badge">
        <i class="fa-solid fa-star"></i> New High Score!
      </div>
    ` : "";
    
    return `
      <div class="game-card results-card">
        <h2 class="results-title">Quiz Complete!</h2>
        <p class="results-score-display">${scoreDisplay}</p>
        <p class="results-percentage">${percentage}% Accuracy</p>
        ${newRecordBadge}
        ${leaderboardHTML}
        <div class="action-buttons">
          <button class="btn-restart">
            <i class="fa-solid fa-rotate-right"></i> Play Again
          </button>
        </div>
      </div>
    `;
  }

}