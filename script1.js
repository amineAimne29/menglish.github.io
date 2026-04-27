const wordPairs = [
    { verb: "Act", noun: "Action" },
    { verb: "Agree", noun: "Agreement" },
    { verb: "Analyze", noun: "Analysis" },
    { verb: "Amaze", noun: "Amazement" },
    { verb: "Arrive", noun: "Arrival" },
    { verb: "Attract", noun: "Attraction" },
    { verb: "Attack", noun: "Attack" }, // Verb and noun are same
    { verb: "Bake", noun: "Baking" },
    { verb: "Begin", noun: "Beginning" },
    { verb: "Build", noun: ["Building", "Builder"] }, // Can have multiple nouns
    { verb: "Celebrate", noun: "Celebration" },
    { verb: "Choose", noun: "Choice" },
    { verb: "Create", noun: ["Creation", "Creator"] }, // Can have multiple nouns
    { verb: "Capture", noun: "Capture" }, // Verb and noun are same
    { verb: "Discover", noun: "Discovery" },
    { verb: "Decide", noun: "Decision" },
    { verb: "Defend", noun: "Defense" },
    { verb: "Deliver", noun: "Delivery" },
    { verb: "Depart", noun: "Departure" },
    { verb: "Destroy", noun: "Destruction" },
    { verb: "Develop", noun: "Development" },
    { verb: "Describe", noun: "Description" },
    { verb: "Drive", noun: "Drive" }, // Verb and noun are same
    { verb: "Educate", noun: "Education" },
    { verb: "Encourage", noun: "Encouragement" }, // Corrected from 'Encourag.'
    { verb: "Enter", noun: "Entrance" },
    { verb: "Examine", noun: "Examination" },
    { verb: "Explain", noun: "Explanation" },
    { verb: "Express", noun: "Expression" },
    { verb: "Fail", noun: "Failure" },
    { verb: "Fight", noun: "Fight" }, // Verb and noun are same
    { verb: "Forgive", noun: "Forgiveness" },
    { verb: "Forget", noun: "Forgetfulness" },
    { verb: "Govern", noun: "Government" },
    { verb: "Grow", noun: "Growth" },
    { verb: "Help", noun: "Help" }, // Verb and noun are same
    { verb: "Improve", noun: "Improvement" },
    { verb: "Inspire", noun: "Inspiration" },
    { verb: "Join", noun: "Join" }, // Verb and noun are same
    { verb: "Judge", noun: "Judgment" },
    { verb: "Listen", noun: "Listening" },
    { verb: "Look", noun: "Look" }, // Verb and noun are same
    { verb: "Move", noun: "Movement" },
    { verb: "Notice", noun: "Noticing" },
    { verb: "Offer", noun: "Offering" },
    { verb: "Organize", noun: "Organization" },
    { verb: "Paint", noun: "Painting" }, // Corrected from 'Painting..'
    { verb: "Propose", noun: "Proposal" },
    { verb: "Protect", noun: "Protection" },
    { verb: "Provide", noun: "Provision" },
    { verb: "Reach", noun: "Reach" }, // Verb and noun are same
    { verb: "Record", noun: "Recording" },
    { verb: "Refuse", noun: "Refusal" },
    { verb: "Remember", noun: "Remembrance" },
    { verb: "Repair", noun: "Repair" }, // Verb and noun are same
    { verb: "Resist", noun: "Resistance" }, // Corrected from 'Resist..'
    { verb: "Resolve", noun: "Resolution" },
    { verb: "Run", noun: "Run" }, // Verb and noun are same
    { verb: "Select", noun: "Selection" },
    { verb: "Send", noun: "Sending" },
    { verb: "Serve", noun: "Service" },
    { verb: "Solve", noun: "Solution" },
    { verb: "Study", noun: "Study" }, // Verb and noun are same
    { verb: "Suggest", noun: "Suggestion" },
    { verb: "Teach", noun: "Teaching" },
    { verb: "Threaten", noun: "Threat" },
    { verb: "Translate", noun: "Translation" },
    { verb: "Train", noun: "Training" },
    { verb: "Value", noun: "Value" }, // Verb and noun are same
    { verb: "Visit", noun: "Visit" }, // Verb and noun are same
    { verb: "Watch", noun: "Watching" },
    { verb: "Vote", noun: "Vote" }, // Verb and noun are same
    { verb: "Win", noun: "Winning" },
    { verb: "Work", noun: "Work" }, // Corrected from 'Work..'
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
    { bare: "get", simple: "got", participle: "got/gotten" }, // 'gotten' for American English
    { bare: "give", simple: "gave", participle: "given" },
    { bare: "go", simple: "went", participle: "gone/been" }, // "been to" for past experience
    { bare: "grow", simple: "grew", participle: "grown" },
    { bare: "hang", simple: "hung", participle: "hung" }, // Also 'hanged' for execution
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
    { bare: "lie", simple: "lay", participle: "lain" }, // To recline
    { bare: "lose", simple: "lost", participle: "lost" },
    { bare: "make", simple: "made", participle: "made" },
    { bare: "mean", simple: "meant", participle: "meant" },
    { bare: "meet", simple: "met", participle: "met" },
    { bare: "pay", simple: "paid", participle: "paid" },
    { bare: "put", simple: "put", participle: "put" },
    { bare: "read", simple: "read", participle: "read" }, // Same spelling, different pronunciation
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


let questions = [];
let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById('question');
const answerInput = document.getElementById('answerInput');
const feedbackElement = document.getElementById('feedback');
const scoreElement = document.getElementById('score');

// Function to shuffle an array (Fisher-Yates algorithm)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Helper to normalize answers (handle slash-separated options)
function normalizeAnswer(answer) {
    if (typeof answer === 'string' && answer.includes('/')) {
        return answer.split('/').map(a => a.trim().toLowerCase());
    }
    return Array.isArray(answer) ? answer.map(a => a.toLowerCase()) : [answer.toLowerCase()];
}


// Generates all possible questions (verb -> noun, noun -> verb, irregular verb forms) and shuffles them
function generateQuestions() {
    questions = [];

    // 1. Generate Verb-Noun questions
    wordPairs.forEach(pair => {
        // Verb to Noun question
        const nounDisplay = Array.isArray(pair.noun) ? pair.noun.join(" / ") : pair.noun;
        questions.push({
            text: `What is the noun form of the verb '${pair.verb}'?`,
            correctAnswer: pair.noun,
            type: 'verbToNoun'
        });

        // Noun to Verb question
        if (Array.isArray(pair.noun)) {
            pair.noun.forEach(singleNoun => {
                questions.push({
                    text: `What is the verb form of the noun '${singleNoun}'?`,
                    correctAnswer: pair.verb,
                    type: 'nounToVerb'
                });
            });
        } else {
            questions.push({
                text: `What is the verb form of the noun '${pair.noun}'?`,
                correctAnswer: pair.verb,
                type: 'nounToVerb'
            });
        }
    });

    // 2. Generate Irregular Verb questions
    irregularVerbs.forEach(verbSet => {
        const forms = {
            bare: verbSet.bare,
            simple: verbSet.simple,
            participle: verbSet.participle
        };

        const formNames = ['Bare Form', 'Past Simple', 'Past Participle'];
        const formKeys = ['bare', 'simple', 'participle'];

        // Generate questions for all combinations (e.g., given bare, ask for simple/participle)
        for (let i = 0; i < formKeys.length; i++) {
            for (let j = 0; j < formKeys.length; j++) {
                if (i !== j) { // Don't ask for the form given
                    const givenFormKey = formKeys[i];
                    const askedFormKey = formKeys[j];
                    const givenFormValue = forms[givenFormKey];
                    const askedFormValue = forms[askedFormKey];
                    const givenFormName = formNames[i];
                    const askedFormName = formNames[j];

                    // Only generate question if the given form is not identical to the asked form
                    // e.g. "cut" -> "cut" (simple) is redundant if we're not testing specific usage.
                    // For simplicity, we allow all permutations for now.

                    questions.push({
                        text: `What is the ${askedFormName} of '${givenFormValue}'?`,
                        correctAnswer: askedFormValue,
                        type: 'irregularVerb'
                    });
                }
            }
        }
    });

    shuffleArray(questions);
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    generateQuestions();
    displayQuestion();
    scoreElement.textContent = `Score: ${score} / ${currentQuestionIndex}`;
    feedbackElement.textContent = '';
    answerInput.focus();
    answerInput.style.display = 'inline-block'; // Show input
    document.querySelector('button').style.display = 'inline-block'; // Show submit button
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
        document.querySelector('button').style.display = 'none'; // Hide submit button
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

    // Normalize user answer for comparison
    const userAnswers = userAnswer.split('/').map(a => a.trim());

    // Normalize correct answer(s)
    const possibleCorrectAnswers = normalizeAnswer(currentQ.correctAnswer);

    let isCorrect = userAnswers.some(ans => possibleCorrectAnswers.includes(ans));

    if (isCorrect) {
        score++;
        feedbackElement.className = 'correct';
        feedbackElement.textContent = 'Correct!';
    } else {
        feedbackElement.className = 'incorrect';
        const formattedCorrectAnswers = possibleCorrectAnswers
            .map(ans => ans.charAt(0).toUpperCase() + ans.slice(1)) // Capitalize first letter
            .join(' or ');
        feedbackElement.textContent = `Incorrect. The correct answer is: ${formattedCorrectAnswers}`;
    }

    currentQuestionIndex++;
    setTimeout(displayQuestion, 1500); // Show next question after a short delay
    scoreElement.textContent = `Score: ${score} / ${currentQuestionIndex}`;
}

// Event listener for Enter key
answerInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        checkAnswer();
    }
});

// Start the quiz when the page loads
document.addEventListener('DOMContentLoaded', startQuiz);