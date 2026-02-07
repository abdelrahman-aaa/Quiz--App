/**
 * ============================================
 * MAIN ENTRY POINT (index.js)
 * ============================================
 * 
 * This file is the starting point of your application.
 * It handles:
 * - Getting DOM elements
 * - Form validation
 * - Starting the quiz
 * - Loading/error states
 * 
 * DOM ELEMENTS TO GET:
 * - quizOptionsForm: #quizOptions
 * - playerNameInput: #playerName
 * - categoryInput: #categoryMenu
 * - difficultyOptions: #difficultyOptions
 * - questionsNumber: #questionsNumber
 * - startQuizBtn: #startQuiz
 * - questionsContainer: .questions-container
 * 
 * FUNCTIONS TO IMPLEMENT:
 * - showLoading() - Display loading spinner
 * - hideLoading() - Remove loading spinner
 * - showError(message) - Display error card
 * - validateForm() - Check if form is valid
 * - showFormError(message) - Show error on form
 * - resetToStart() - Reset to initial state
 * - startQuiz() - Main function to start quiz
 */



// ============================================
// TODO: Get DOM Element References
// ============================================
// Use document.getElementById() and document.querySelector()


// ============================================
// TODO: Create variable to store current quiz
// ============================================
// let currentQuiz = null;


// ============================================
// TODO: Create showLoading() function
// ============================================
// Set questionsContainer.innerHTML to loading HTML
// See index.html for the HTML structure


// ============================================
// TODO: Create hideLoading() function
// ============================================
// Find and remove the loading overlay


// ============================================
// TODO: Create showError(message) function
// ============================================
// Set questionsContainer.innerHTML to error HTML
// Include the message parameter in the display
// Add click listener to retry button that calls resetToStart()


// ============================================
// TODO: Create validateForm() function
// ============================================
// Return object: { isValid: boolean, error: string | null }
// Check:
// 1. questionsNumber has a value
// 2. Value is >= 1 (minimum questions)
// 3. Value is <= 50 (maximum questions)


// ============================================
// TODO: Create showFormError(message) function
// ============================================
// Create error div with class 'form-error'
// Insert before the start button
// Remove after 3 seconds with fade effect


// ============================================
// TODO: Create resetToStart() function
// ============================================
// 1. Clear questionsContainer
// 2. Reset form values
// 3. Show the form (remove 'hidden' class)
// 4. Set currentQuiz = null


// ============================================
// TODO: Create async startQuiz() function
// ============================================
// This is the main function, called when Start button is clicked
//
// Steps:
// 1. Validate the form
// 2. If not valid, show error and return
// 3. Get form values:
//    - playerName (use 'Player' if empty)
//    - category
//    - difficulty
//    - numberOfQuestions
// 4. Create new Quiz instance
// 5. Hide the form (add 'hidden' class)
// 6. Show loading spinner
// 7. Try to fetch questions:
//    - await currentQuiz.getQuestions()
//    - Hide loading
//    - Check if questions exist
//    - Create first Question and display it
// 8. Catch any errors:
//    - Hide loading
//    - Show error message


// ============================================
// TODO: Add Event Listeners
// ============================================
// 1. startQuizBtn click -> call startQuiz()
// 2. questionsNumber keydown -> if Enter, call startQuiz()

import Quiz from "./quiz.js";
import Question from "./question.js";

const quizOptions = document.getElementById('quizOptions');
const userInput = {
    playerNameInput: document.getElementById('playerName'),
    categoryInput: document.getElementById('categoryMenu'),
    difficultyOptions: document.getElementById('difficultyOptions'),
    questionsNumber: document.getElementById('questionsNumber'),
    questionsContainer: document.getElementById('questionsContainer')
};

let currentQuiz = null;
const startQuizBtn = document.getElementById('startQuiz');

function showLoading() {
    userInput.questionsContainer.innerHTML = `
    <div class="loading-overlay">
      <div class="loading-spinner"></div>
      <p class="loading-text">Loading Questions...</p>
    </div>
`;
}

function hideLoading() {
    userInput.questionsContainer.innerHTML = ``;
}

function showError(message) {
    userInput.questionsContainer.innerHTML = `
    <div class="game-card error-card">
      <div class="error-icon">
        <i class="fa-solid fa-triangle-exclamation"></i>
      </div>
      <h3 class="error-title">Oops! Something went wrong</h3>
      <p class="error-message">${message}</p>
      <button class="btn-play retry-btn">
        <i class="fa-solid fa-rotate-right"></i> Try Again
      </button>
    </div>
    `;
    const retryBtn = userInput.questionsContainer.querySelector('.retry-btn');
    if (retryBtn) {
        retryBtn.addEventListener('click', resetToStart);
    }
}

function validateForm() {
    const value = userInput.questionsNumber.value;
    const numValue = parseInt(value, 10);
    if (!value || isNaN(numValue) || numValue < 1 || numValue > 50) {
        return {
            isValid: false,
            error: "Enter valid number of questions (1 - 50)"
        };
    }

    return {
        isValid: true,
        error: null
    };
}
function showFormError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.classList.add('form-error');
    errorDiv.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${message}`;
    startQuizBtn.parentElement.insertBefore(errorDiv, startQuizBtn);

    setTimeout(() => {
        errorDiv.style.transition = 'opacity 0.3s';
        errorDiv.style.opacity = '0';
        setTimeout(() => errorDiv.remove(), 300);
    }, 3000);
}


function resetToStart() {
    userInput.questionsContainer.innerHTML = '';
    userInput.playerNameInput.value = '';
    userInput.categoryInput.value = '';
    userInput.difficultyOptions.value = 'easy';
    userInput.questionsNumber.value = '10';
    const categorySelect = document.getElementById('categorySelect');
    const difficultySelect = document.getElementById('difficultySelect');
    if (categorySelect) {
        categorySelect.dataset.value = '';
        const categoryTrigger = categorySelect.querySelector('.custom-select-text');
        const categoryIcon = categorySelect.querySelector('.custom-select-icon');
        if (categoryTrigger) categoryTrigger.textContent = 'Random Category';
        if (categoryIcon) categoryIcon.innerHTML = '<i class="fa-solid fa-shuffle"></i>';
        categorySelect.querySelectorAll('.custom-select-option').forEach(opt => {
            opt.classList.remove('selected');
            if (opt.dataset.value === '') opt.classList.add('selected');
        });
    }
    if (difficultySelect) {
        difficultySelect.dataset.value = 'easy';
        const difficultyTrigger = difficultySelect.querySelector('.custom-select-text');
        const difficultyIcon = difficultySelect.querySelector('.custom-select-icon');
        if (difficultyTrigger) difficultyTrigger.textContent = 'Easy Mode';
        if (difficultyIcon) difficultyIcon.innerHTML = '<i class="fa-solid fa-face-smile"></i>';
        difficultySelect.querySelectorAll('.custom-select-option').forEach(opt => {
            opt.classList.remove('selected');
            if (opt.dataset.value === 'easy') opt.classList.add('selected');
        });
    }
    quizOptions.classList.remove('hidden');
    currentQuiz = null;
}
async function startQuiz() {
    const validation = validateForm();
    if (!validation.isValid) {
        showFormError(validation.error);
        return;
    }
    const playerName = userInput.playerNameInput.value.trim() || 'Player';
    const category = userInput.categoryInput.value;
    const difficulty = userInput.difficultyOptions.value;
    const numberOfQuestions = parseInt(userInput.questionsNumber.value, 10);
    currentQuiz = new Quiz(category, difficulty, numberOfQuestions, playerName);
    quizOptions.classList.add('hidden');
    showLoading();
    try {
        await currentQuiz.getQuestions();
        hideLoading();
        const questions = currentQuiz.getCurrentQuestion();
        if (!questions) {
            showError('No questions available. Please try again.');
            return;
        }
        const firstQuestion = new Question(currentQuiz, userInput.questionsContainer, resetToStart);
        firstQuestion.displayQuestion();
    } catch (error) {
        hideLoading();
        const errorMessage = error.message || 'Failed to load questions. Please try again.';
        showError(errorMessage);
    }
}


// 1. startQuizBtn click -> call startQuiz()
startQuizBtn.addEventListener('click', () => {
    startQuiz();
});

// 2. questionsNumber keydown -> if Enter, call startQuiz()
userInput.questionsNumber.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        startQuiz();
    }
});