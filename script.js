// --- Data for Quizzes ---

const wordPairs = [
    { verb: "Act", noun: "Action" },
    { verb: "Agree", noun: "Agreement" },
    { verb: "Analyze", noun: "Analysis" },
    { verb: "Amaze", noun: "Amazement" },
    { verb: "Arrive", noun: "Arrival" },
    { verb: "Attract", noun: "Attraction" },
    { verb: "Attack", noun: "Attack" },
    { verb: "Bake", noun: "Baking" },
    { verb: "Begin", noun: "Beginning" },
    { verb: "Build", noun: ["Building", "Builder"] },
    { verb: "Celebrate", noun: "Celebration" },
    { verb: "Choose", noun: "Choice" },
    { verb: "Create", noun: ["Creation", "Creator"] },
    { verb: "Capture", noun: "Capture" },
    { verb: "Discover", noun: "Discovery" },
    { verb: "Decide", noun: "Decision" },
    { verb: "Defend", noun: "Defense" },
    { verb: "Deliver", noun: "Delivery" },
    { verb: "Depart", noun: "Departure" },
    { verb: "Destroy", noun: "Destruction" },
    { verb: "Develop", noun: "Development" },
    { verb: "Describe", noun: "Description" },
    { verb: "Drive", noun: "Drive" },
    { verb: "Educate", noun: "Education" },
    { verb: "Encourage", noun: "Encouragement" },
    { verb: "Enter", noun: "Entrance" },
    { verb: "Examine", noun: "Examination" },
    { verb: "Explain", noun: "Explanation" },
    { verb: "Express", noun: "Expression" },
    { verb: "Fail", noun: "Failure" },
    { verb: "Fight", noun: "Fight" },
    { verb: "Forgive", noun: "Forgiveness" },
    { verb: "Forget", noun: "Forgetfulness" },
    { verb: "Govern", noun: "Government" },
    { verb: "Grow", noun: "Growth" },
    { verb: "Help", noun: "Help" },
    { verb: "Improve", noun: "Improvement" },
    { verb: "Inspire", noun: "Inspiration" },
    { verb: "Join", noun: "Join" },
    { verb: "Judge", noun: "Judgment" },
    { verb: "Listen", noun: "Listening" },
    { verb: "Look", noun: "Look" },
    { verb: "Move", noun: "Movement" },
    { verb: "Notice", noun: "Noticing" },
    { verb: "Offer", noun: "Offering" },
    { verb: "Organize", noun: "Organization" },
    { verb: "Paint", noun: "Painting" },
    { verb: "Propose", noun: "Proposal" },
    { verb: "Protect", noun: "Protection" },
    { verb: "Provide", noun: "Provision" },
    { verb: "Reach", noun: "Reach" },
    { verb: "Record", noun: "Recording" },
    { verb: "Refuse", noun: "Refusal" },
    { verb: "Remember", noun: "Remembrance" },
    { verb: "Repair", noun: "Repair" },
    { verb: "Resist", noun: "Resistance" },
    { verb: "Resolve", noun: "Resolution" },
    { verb: "Run", noun: "Run" },
    { verb: "Select", noun: "Selection" },
    { verb: "Send", noun: "Sending" },
    { verb: "Serve", noun: "Service" },
    { verb: "Solve", noun: "Solution" },
    { verb: "Study", noun: "Study" },
    { verb: "Suggest", noun: "Suggestion" },
    { verb: "Teach", noun: "Teaching" },
    { verb: "Threaten", noun: "Threat" },
    { verb: "Translate", noun: "Translation" },
    { verb: "Train", noun: "Training" },
    { verb: "Value", noun: "Value" },
    { verb: "Visit", noun: "Visit" },
    { verb: "Watch", noun: "Watching" },
    { verb: "Vote", noun: "Vote" },
    { verb: "Win", noun: "Winning" },
    { verb: "Work", noun: "Work" },
    { verb: "Achieve", noun: "Achievement" },
    { verb: "Advise", noun: "Advice" },
    { verb: "Avoid", noun: "Avoidance" },
    { verb: "Break", noun: "Breakage" },
    { verb: "Clarify", noun: "Clarification" },
    { verb: "Confirm", noun: "Confirmation" },
    { verb: "Discuss", noun: "Discussion" },
];

const irregularVerbs = [
    { bare: "be", simple: "was/were", participle: "been" },
    { bare: "become", simple: "became", participle: "become" },
    { bare: "begin", simple: "began", participle: "begun" },
    { bare: "bend", simple: "bent", participle: "bent" },
    { bare: "bite", simple: "bit", participle: "bitten" },
    { bare: "break", simple: "broke", participle: "broken" },
    { bare: "bring", simple: "brought", participle: "brought" },
    { bare: "build", simple: "built", participle: "built" },
    { bare: "buy", simple: "bought", participle: "bought" },
    { bare: "catch", simple: "caught", participle: "caught" },
    { bare: "choose", simple: "chose", participle: "chosen" },
    { bare: "come", simple: "came", participle: "come" },
    { bare: "cost", simple: "cost", participle: "cost" },
    { bare: "cut", simple: "cut", participle: "cut" },
    { bare: "deal", simple: "dealt", participle: "dealt" },
    { bare: "do", simple: "did", participle: "done" },
    { bare: "draw", simple: "drew", participle: "drawn" },
    { bare: "drink", simple: "drank", participle: "drunk" },
    { bare: "drive", simple: "drove", participle: "driven" },
    { bare: "eat", simple: "ate", participle: "eaten" },
    { bare: "fall", simple: "fell", participle: "fallen" },
    { bare: "feed", simple: "fed", participle: "fed" },
    { bare: "feel", simple: "felt", participle: "felt" },
    { bare: "fight", simple: "fought", participle: "fought" },
    { bare: "find", simple: "found", participle: "found" },
    { bare: "fly", simple: "flew", participle: "flown" },
    { bare: "forget", simple: "forgot", participle: "forgotten" },
    { bare: "forgive", simple: "forgave", participle: "forgiven" },
    { bare: "get", simple: "got", participle: "got/gotten" },
    { bare: "give", simple: "gave", participle: "given" },
    { bare: "go", simple: "went", participle: "gone/been" },
    { bare: "grow", simple: "grew", participle: "grown" },
    { bare: "hang", simple: "hung", participle: "hung" },
    { bare: "have", simple: "had", participle: "had" },
    { bare: "hear", simple: "heard", participle: "heard" },
    { bare: "hide", simple: "hid", participle: "hidden" },
    { bare: "hit", simple: "hit", participle: "hit" },
    { bare: "hold", simple: "held", participle: "held" },
    { bare: "keep", simple: "kept", participle: "kept" },
    { bare: "know", simple: "knew", participle: "known" },
    { bare: "lay", simple: "laid", participle: "laid" },
    { bare: "lead", simple: "led", participle: "led" },
    { bare: "leave", simple: "left", participle: "left" },
    { bare: "lend", simple: "lent", participle: "lent" },
    { bare: "let", simple: "let", participle: "let" },
    { bare: "lie", simple: "lay", participle: "lain" },
    { bare: "lose", simple: "lost", participle: "lost" },
    { bare: "make", simple: "made", participle: "made" },
    { bare: "mean", simple: "meant", participle: "meant" },
    { bare: "meet", simple: "met", participle: "met" },
    { bare: "pay", simple: "paid", participle: "paid" },
    { bare: "put", simple: "put", participle: "put" },
    { bare: "read", simple: "read", participle: "read" },
    { bare: "ride", simple: "rode", participle: "ridden" },
    { bare: "ring", simple: "rang", participle: "rung" },
    { bare: "rise", simple: "rose", participle: "risen" },
    { bare: "run", simple: "ran", participle: "run" },
    { bare: "say", simple: "said", participle: "said" },
    { bare: "see", simple: "saw", participle: "seen" },
    { bare: "sell", simple: "sold", participle: "sold" },
    { bare: "send", simple: "sent", participle: "sent" },
    { bare: "set", simple: "set", participle: "set" },
    { bare: "shake", simple: "shook", participle: "shaken" },
    { bare: "shine", simple: "shone", participle: "shone" },
    { bare: "shoot", simple: "shot", participle: "shot" },
    { bare: "show", simple: "showed", participle: "shown" },
    { bare: "shut", simple: "shut", participle: "shut" },
    { bare: "sing", simple: "sang", participle: "sung" },
    { bare: "sink", simple: "sank", participle: "sunk" },
    { bare: "sit", simple: "sat", participle: "sat" },
    { bare: "sleep", simple: "slept", participle: "slept" },
    { bare: "speak", simple: "spoke", participle: "spoken" },
    { bare: "spend", simple: "spent", participle: "spent" },
    { bare: "stand", simple: "stood", participle: "stood" },
    { bare: "steal", simple: "stole", participle: "stolen" },
    { bare: "stick", simple: "stuck", participle: "stuck" },
    { bare: "strike", simple: "struck", participle: "struck/stricken" },
    { bare: "swear", simple: "swore", participle: "sworn" },
    { bare: "swim", simple: "swam", participle: "swum" },
    { bare: "take", simple: "took", participle: "taken" },
    { bare: "teach", simple: "taught", participle: "taught" },
    { bare: "tear", simple: "tore", participle: "torn" },
    { bare: "tell", simple: "told", participle: "told" },
    { bare: "think", simple: "thought", participle: "thought" },
    { bare: "throw", simple: "threw", participle: "thrown" },
    { bare: "understand", simple: "understood", participle: "understood" },
    { bare: "wake", simple: "woke", participle: "woken" },
    { bare: "wear", simple: "wore", participle: "worn" },
    { bare: "win", simple: "won", participle: "won" },
    { bare: "write", simple: "wrote", participle: "written" }
];

// --- Quiz State Variables and DOM Elements ---

let questions = [];
let currentQuestionIndex = 0;
let score = 0;

const quizSelectionArea = document.getElementById('quiz-selection-area');
const quizGameArea = document.getElementById('quiz-game-area');
const questionElement = document.getElementById('question');
const answerInput = document.getElementById('answerInput');
const feedbackElement = document.getElementById('feedback');
const scoreElement = document.getElementById('score');
const submitButton = quizGameArea.querySelector('button:not(.restart-button)'); // Get the submit button specifically


// --- Helper Functions ---

// Function to shuffle an array (Fisher-Yates algorithm)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Helper to normalize answers (handle slash-separated options and arrays)
function normalizeAnswer(answer) {
    if (typeof answer === 'string') {
        return answer.split('/').map(a => a.trim().toLowerCase());
    }
    return Array.isArray(answer) ? answer.map(a => a.toLowerCase()) : [answer.toLowerCase()];
}


// --- Question Generation Functions ---

function generateVerbNounQuestions() {
    let verbNounQs = [];
    wordPairs.forEach(pair => {
        // Verb to Noun question
        verbNounQs.push({
            text: `What is the noun form of the verb '${pair.verb}'?`,
            correctAnswer: pair.noun,
            type: 'verbToNoun'
        });

        // Noun to Verb question
        if (Array.isArray(pair.noun)) {
            pair.noun.forEach(singleNoun => {
                verbNounQs.push({
                    text: `What is the verb form of the noun '${singleNoun}'?`,
                    correctAnswer: pair.verb,
                    type: 'nounToVerb'
                });
            });
        } else {
            verbNounQs.push({
                text: `What is the verb form of the noun '${pair.noun}'?`,
                correctAnswer: pair.verb,
                type: 'nounToVerb'
            });
        }
    });
    return verbNounQs;
}

function generateIrregularVerbQuestions() {
    let irregularVerbQs = [];
    const formNames = ['Bare Form', 'Past Simple', 'Past Participle'];
    const formKeys = ['bare', 'simple', 'participle'];

    irregularVerbs.forEach(verbSet => {
        const forms = {
            bare: verbSet.bare,
            simple: verbSet.simple,
            participle: verbSet.participle
        };

        // Generate questions for all combinations (e.g., given bare, ask for simple/participle)
        for (let i = 0; i < formKeys.length; i++) {
            for (let j = 0; j < formKeys.length; j++) {
                if (i !== j) { // Don't ask for the form given
                    const givenFormKey = formKeys[i];
                    const askedFormKey = formKeys[j];
                    const givenFormValue = forms[givenFormKey];
                    const askedFormName = formNames[j];

                    irregularVerbQs.push({
                        text: `What is the ${askedFormName} of '${givenFormValue}'?`,
                        correctAnswer: forms[askedFormKey],
                        type: 'irregularVerb'
                    });
                }
            }
        }
    });
    return irregularVerbQs;
}


// --- Quiz Flow Control Functions ---

function showQuizSelectionScreen() {
    quizSelectionArea.style.display = 'block';
    quizGameArea.style.display = 'none';
}

function showQuizGameScreen() {
    quizSelectionArea.style.display = 'none';
    quizGameArea.style.display = 'block';
}

function startQuiz(quizType) {
    currentQuestionIndex = 0;
    score = 0;
    questions = []; // Clear previous questions

    if (quizType === 'verbNoun') {
        questions = generateVerbNounQuestions();
    } else if (quizType === 'irregularVerbs') {
        questions = generateIrregularVerbQuestions();
    }
    
    shuffleArray(questions);
    showQuizGameScreen();
    displayQuestion();
    scoreElement.textContent = `Score: ${score} / ${currentQuestionIndex}`;
    feedbackElement.textContent = '';
    answerInput.focus();
    answerInput.style.display = 'inline-block'; // Ensure input is visible
    submitButton.style.display = 'inline-block'; // Ensure submit button is visible
}

function goToSelectionScreen() {
    showQuizSelectionScreen();
}

function displayQuestion() {
    if (currentQuestionIndex < questions.length) {
        const currentQ = questions[currentQuestionIndex];
        questionElement.textContent = currentQ.text;
        answerInput.value = '';
        feedbackElement.textContent = '';
        scoreElement.textContent = `Score: ${score} / ${currentQuestionIndex}`;
        answerInput.focus();
    } else {
        questionElement.textContent = `Quiz Finished! Your final score is ${score} out of ${questions.length}.`;
        answerInput.style.display = 'none';
        submitButton.style.display = 'none';
        feedbackElement.textContent = '';
        scoreElement.textContent = `Final Score: ${score} / ${questions.length}`;
    }
}

function checkAnswer() {
    if (currentQuestionIndex >= questions.length) {
        return; // Quiz is finished
    }

    const userAnswer = answerInput.value.trim().toLowerCase();
    const currentQ = questions[currentQuestionIndex];

    const userAnswersList = userAnswer.split('/').map(a => a.trim());
    const possibleCorrectAnswers = normalizeAnswer(currentQ.correctAnswer);

    let isCorrect = userAnswersList.some(ans => possibleCorrectAnswers.includes(ans));

    if (isCorrect) {
        score++;
        feedbackElement.className = 'correct';
        feedbackElement.textContent = 'Correct!';
    } else {
        feedbackElement.className = 'incorrect';
        const formattedCorrectAnswers = possibleCorrectAnswers
            .map(ans => ans.charAt(0).toUpperCase() + ans.slice(1))
            .join(' or ');
        feedbackElement.textContent = `Incorrect. The correct answer is: ${formattedCorrectAnswers}`;
    }

    currentQuestionIndex++;
    setTimeout(displayQuestion, 1500);
    scoreElement.textContent = `Score: ${score} / ${currentQuestionIndex}`;
}

// --- Event Listeners ---

// Event listener for Enter key
answerInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        checkAnswer();
    }
});

// Initial setup when the page loads
document.addEventListener('DOMContentLoaded', showQuizSelectionScreen);