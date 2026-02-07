/**
 * ============================================
 * QUESTION CLASS
 * ============================================
 * 
 * This class handles displaying and interacting with a single question.
 * 
 * PROPERTIES TO CREATE:
 * - quiz (Quiz) - Reference to the Quiz instance
 * - container (HTMLElement) - DOM element to render into
 * - onQuizEnd (Function) - Callback when quiz ends
 * - questionData (object) - Current question from quiz.getCurrentQuestion()
 * - index (number) - Current question index
 * - question (string) - The decoded question text
 * - correctAnswer (string) - The decoded correct answer
 * - category (string) - The decoded category name
 * - wrongAnswers (array) - Decoded incorrect answers
 * - allAnswers (array) - Shuffled array of all answers
 * - answered (boolean) - Has user answered? Starts false
 * - timerInterval (number) - The setInterval ID
 * - timeRemaining (number) - Seconds left, starts at 30 seconds
 * 
 * METHODS TO IMPLEMENT:
 * - constructor(quiz, container, onQuizEnd)
 * - decodeHtml(html) - Decode HTML entities like &amp;
 * - shuffleAnswers() - Shuffle answers randomly
 * - getProgress() - Calculate progress percentage
 * - displayQuestion() - Render the question HTML
 * - addEventListeners() - Add click handlers to answers
 * - removeEventListeners() - Cleanup handlers
 * - startTimer() - Start countdown
 * - stopTimer() - Stop countdown
 * - handleTimeUp() - When timer reaches 0
 * - checkAnswer(choiceElement) - Check if answer is correct
 * - highlightCorrectAnswer() - Show correct answer
 * - getNextQuestion() - Load next or show results
 * - animateQuestion(duration) - Transition to next
 * 
 * HTML ENTITIES:
 * The API returns text with HTML entities like:
 * - &amp; should become &
 * - &quot; should become "
 * - &#039; should become '
 * 
 * Use this trick to decode:
 * const doc = new DOMParser().parseFromString(html, 'text/html');
 * return doc.documentElement.textContent;
 * 
 * SHUFFLE ALGORITHM (Fisher-Yates):
 * for (let i = array.length - 1; i > 0; i--) {
 *   const j = Math.floor(Math.random() * (i + 1));
 *   [array[i], array[j]] = [array[j], array[i]];
 * }
 */




  
  // TODO: Create constructor(quiz, container, onQuizEnd)
  // 1. Store the three parameters
  // 2. Get question data: this.questionData = quiz.getCurrentQuestion()
  // 3. Store index: this.index = quiz.currentQuestionIndex
  // 4. Decode and store: question, correctAnswer, category
  // 5. Decode wrong answers (use .map())
  // 6. Shuffle all answers
  // 7. Initialize: answered = false, timerInterval = null, timeRemaining
  
  
  // TODO: Create decodeHtml(html) method
  // Use DOMParser to decode HTML entities
  
  
  // TODO: Create shuffleAnswers() method
  // 1. Combine wrongAnswers and correctAnswer into one array
  // 2. Shuffle using Fisher-Yates algorithm
  // 3. Return shuffled array
  
  
  // TODO: Create getProgress() method
  // Calculate: ((index + 1) / quiz.numberOfQuestions) * 100
  // Round to whole number
  
  
  // TODO: Create displayQuestion() method
  // 1. Create HTML string for the question card
  //    (See index.html for the structure to use)
  // 2. Use template literals with ${} for dynamic data
  // 3. Set this.container.innerHTML = yourHTML
  // 4. Call this.addEventListeners()
  // 5. Call this.startTimer()
  
  
  // TODO: Create addEventListeners() method
  // 1. Get all answer buttons: document.querySelectorAll('.answer-btn')
  // 2. Add click event to each: call this.checkAnswer(button)
  // 3. Add keyboard support: listen for keys 1-4
  //    Valid keys are: ['1', '2', '3', '4']
  
  
  // TODO: Create removeEventListeners() method
  // Remove any keyboard listeners you added
  
  
  // TODO: Create startTimer() method
  // 1. Get timer display element
  // 2. Use setInterval to run every 1000ms (1 second)
  // 3. Decrement timeRemaining
  // 4. Update the display
  // 5. If timeRemaining <= 10 seconds, add 'warning' class
  // 6. If timeRemaining <= 0, call stopTimer() and handleTimeUp()
  
  
  // TODO: Create stopTimer() method
  // Use clearInterval(this.timerInterval)
  
  
  // TODO: Create handleTimeUp() method
  // 1. Set answered = true
  // 2. Call removeEventListeners()
  // 3. Show correct answer (add 'correct' class)
  // 4. Show "TIME'S UP!" message
  // 5. Call animateQuestion() after a delay
  
  
  // TODO: Create checkAnswer(choiceElement) method
  // 1. If already answered, return early
  // 2. Set answered = true
  // 3. Stop the timer
  // 4. Get selected answer from data-answer attribute
  // 5. Compare with correctAnswer (case insensitive)
  // 6. If correct: add 'correct' class, call quiz.incrementScore()
  // 7. If wrong: add 'wrong' class, call highlightCorrectAnswer()
  // 8. Disable other buttons (add 'disabled' class)
  // 9. Call animateQuestion()
  
  
  // TODO: Create highlightCorrectAnswer() method
  // Find the button with correct answer and add 'correct-reveal' class
  
  
  // TODO: Create getNextQuestion() method
  // 1. Call quiz.nextQuestion()
  // 2. If returns true: create new Question and display it
  // 3. If returns false: show results using quiz.endQuiz()
  //    Also add click listener to Play Again button
  
  
  // TODO: Create animateQuestion(duration) method
  // 1. Wait for 1500ms (transition delay)
  // 2. Add 'exit' class to question card
  // 3. Wait for duration
  // 4. Call getNextQuestion()
const correctSound = new Audio ("sounds/mixkit-correct-positive-notification-957.mp3");
const wrongSound = new Audio ("sounds/mixkit-wrong-answer-bass-buzzer-948.mp3");

export default class Question {

  #quiz = null;
  #container = null;
  #onQuizEnd = null;
  #questionData = null;
  #index = 0;
  #question = "";
  #correctAnswer = "";
  #category = "";
  #wrongAnswers = [];
  #allAnswers = [];
  #answered = false;
  #timerInterval = null;
  #timeRemaining = 30;

  constructor(quiz, container, onQuizEnd) {
    this.#quiz = quiz;
    this.#container = container;
    this.#onQuizEnd = onQuizEnd;
    this.#questionData = quiz.getCurrentQuestion();
    this.#index = quiz.getCurrentQuestionIndex();

    this.#question = this.decodeHtml(this.#questionData.question);
    this.#correctAnswer = this.decodeHtml(this.#questionData.correct_answer);
    this.#category = this.decodeHtml(this.#questionData.category);
    this.#wrongAnswers = this.#questionData.incorrect_answers.map(ans => this.decodeHtml(ans));

    this.#allAnswers = this.shuffleAnswers();
    this.#answered = false;
    this.#timerInterval = null;
    this.#timeRemaining = 30;
  }

  decodeHtml(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.documentElement.textContent;
  }

  shuffleAnswers() {
    const answers = [...this.#wrongAnswers, this.#correctAnswer];
    for (let i = answers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [answers[i], answers[j]] = [answers[j], answers[i]];
    }
    return answers;
  }

  getProgress() {
    return Math.round(((this.#index + 1) / this.#quiz.getNumberOfQuestions()) * 100);
  }

  displayQuestion() {
    const progress = this.getProgress();
    const difficulty = this.#quiz.getDifficulty();
    const difficultyIcons = {
      easy: '<i class="fa-solid fa-face-smile"></i>',
      medium: '<i class="fa-solid fa-face-meh"></i>',
      hard: '<i class="fa-solid fa-skull"></i>'
    };
    const difficultyIcon = difficultyIcons[difficulty] || difficultyIcons.easy;
    const score = this.#quiz.getScore();

    const answersHTML = this.#allAnswers.map((answer, idx) => `
      <button class="answer-btn" data-answer="${answer.replace(/"/g, '&quot;')}">
        <span class="answer-key">${idx + 1}</span>
        <span class="answer-text">${answer}</span>
      </button>
    `).join('');

    const html = `
      <div class="game-card question-card">
        <div class="xp-bar-container">
          <div class="xp-bar-header">
            <span class="xp-label"><i class="fa-solid fa-bolt"></i> Progress</span>
            <span class="xp-value">Question ${this.#index + 1}/${this.#quiz.getNumberOfQuestions()}</span>
          </div>
          <div class="xp-bar">
            <div class="xp-bar-fill" style="width: ${progress}%"></div>
          </div>
        </div>

        <div class="stats-row">
          <div class="stat-badge category">
            <i class="fa-solid fa-bookmark"></i>
            <span>${this.#category}</span>
          </div>
          <div class="stat-badge difficulty ${difficulty}">
            ${difficultyIcon}
            <span>${difficulty}</span>
          </div>
          <div class="stat-badge timer">
            <i class="fa-solid fa-stopwatch"></i>
            <span class="timer-value">${this.#timeRemaining}</span>s
          </div>
          <div class="stat-badge counter">
            <i class="fa-solid fa-gamepad"></i>
            <span>${this.#index + 1}/${this.#quiz.getNumberOfQuestions()}</span>
          </div>
        </div>

        <h2 class="question-text">${this.#question}</h2>

        <div class="answers-grid">
          ${answersHTML}
        </div>

        <p class="keyboard-hint">
          <i class="fa-regular fa-keyboard"></i> Press 1-4 to select
        </p>

        <div class="score-panel">
          <div class="score-item">
            <div class="score-item-label">Score</div>
            <div class="score-item-value">${score}</div>
          </div>
        </div>
      </div>
    `;

    this.#container.innerHTML = html;
    this.addEventListeners();
    this.startTimer();
  }

  #keyboardHandler = null;

  addEventListeners() {
    const answerButtons = this.#container.querySelectorAll('.answer-btn');
    answerButtons.forEach(button => {
      button.addEventListener('click', () => this.checkAnswer(button));
    });

    this.#keyboardHandler = (e) => {
      if (['1', '2', '3', '4'].includes(e.key)) {
        const index = parseInt(e.key) - 1;
        if (answerButtons[index]) {
          this.checkAnswer(answerButtons[index]);
        }
      }
    };
    document.addEventListener('keydown', this.#keyboardHandler);
  }

  removeEventListeners() {
    if (this.#keyboardHandler) {
      document.removeEventListener('keydown', this.#keyboardHandler);
      this.#keyboardHandler = null;
    }
  }

  startTimer() {
    const timerElement = this.#container.querySelector('.timer-value');
    const timerBadge = this.#container.querySelector('.stat-badge.timer');

    this.#timerInterval = setInterval(() => {
      this.#timeRemaining--;
      if (timerElement) {
        timerElement.textContent = this.#timeRemaining;
      }

      if (this.#timeRemaining <= 10 && timerBadge) {
        timerBadge.classList.add('warning');
      }

      if (this.#timeRemaining <= 0) {
        this.stopTimer();
        this.handleTimeUp();
      }
    }, 1000);
  }

  stopTimer() {
    if (this.#timerInterval) {
      clearInterval(this.#timerInterval);
      this.#timerInterval = null;
    }
  }

  handleTimeUp() {
    this.#answered = true;
    this.removeEventListeners();

    const correctButton = Array.from(this.#container.querySelectorAll('.answer-btn')).find(
      btn => btn.getAttribute('data-answer') === this.#correctAnswer
    );
    if (correctButton) {
      correctButton.classList.add('correct');
    }

    const questionCard = this.#container.querySelector('.question-card');
    if (questionCard) {
      const timeUpMsg = document.createElement('div');
      timeUpMsg.className = 'time-up-message';
      timeUpMsg.innerHTML = '<i class="fa-solid fa-clock"></i> TIME\'S UP!';
      questionCard.appendChild(timeUpMsg);
    }

    setTimeout(() => {
      this.animateQuestion(300);
    }, 1500);
  }



  checkAnswer(choiceElement) {
    if (this.#answered) {
      return;
    }

    this.#answered = true;
    this.stopTimer();

    const selectedAnswer = choiceElement.getAttribute('data-answer');
    const isCorrect = selectedAnswer.toLowerCase() === this.#correctAnswer.toLowerCase();

    if (isCorrect) {
      choiceElement.classList.add('correct');
      correctSound.currentTime = 0 ; 
      correctSound.play();
      this.#quiz.incrementScore();
    } else {
      choiceElement.classList.add('wrong');
      wrongSound.currentTime = 0 ;
      wrongSound.play();
      this.highlightCorrectAnswer();
    }

    const allButtons = this.#container.querySelectorAll('.answer-btn');
    allButtons.forEach(btn => {
      if (btn !== choiceElement && !btn.classList.contains('correct-reveal')) {
        btn.classList.add('disabled');
      }
    });

    this.animateQuestion(300);
  }

  highlightCorrectAnswer() {
    const allButtons = this.#container.querySelectorAll('.answer-btn');
    allButtons.forEach(btn => {
      if (btn.getAttribute('data-answer') === this.#correctAnswer) {
        btn.classList.add('correct-reveal');
      }
    });
  }

  getNextQuestion() {
    const hasMore = this.#quiz.nextQuestion();

    if (hasMore) {
      const nextQuestion = new Question(this.#quiz, this.#container, this.#onQuizEnd);
      nextQuestion.displayQuestion();
    } else {
      this.#container.innerHTML = this.#quiz.endQuiz();

      const restartBtn = this.#container.querySelector('.btn-restart');
      if (restartBtn && this.#onQuizEnd) {
        restartBtn.addEventListener('click', this.#onQuizEnd);
      }
    }
  }

  animateQuestion(duration) {
    setTimeout(() => {
      const questionCard = this.#container.querySelector('.question-card');
      if (questionCard) {
        questionCard.classList.add('exit');
      }
      setTimeout(() => {
        this.getNextQuestion();
      }, duration);
    }, 1500);
  }
}