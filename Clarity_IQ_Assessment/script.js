let currentQuestion = 0;
let score = 0;
let selectedSet = [];

const childQuestions = [
    { q: "What comes next in the sequence: 1, 3, 6, 10, ?", options: ["13", "14", "15", "16"], correct: 2 },
    { q: "Apple is to Tree as Grapes are to...?", options: ["Vine", "Bush", "Stem", "Root"], correct: 0 },
    { q: "Which word does not belong: Red, Blue, Square, Yellow?", options: ["Red", "Blue", "Square", "Yellow"], correct: 2 },
    { q: "I have cities, but no houses. I have water, but no fish. What am I?", options: ["A Map", "A Desert", "The Ocean", "A Cloud"], correct: 0 },
    { q: "If two watchmen guard a building in 5 minutes, how long for one?", options: ["10 min", "5 min", "2.5 min", "Cannot say"], correct: 1 }
];

const adultQuestions = [
    { q: "Which number completes the series: 2, 1, 0.5, 0.25, ?", options: ["0.125", "0.2", "0.05", "0.01"], correct: 0 },
    { q: "A man looks at a portrait and says, 'Brothers and sisters have I none, but that man's father is my father's son.' Who is in the picture?", options: ["His Son", "His Father", "His Grandfather", "Himself"], correct: 0 },
    { q: "If 5 machines make 5 widgets in 5 minutes, how long for 100 machines to make 100 widgets?", options: ["100 min", "50 min", "5 min", "1 min"], correct: 2 },
    { q: "A coin is dated 45 B.C. What’s suspicious?", options: ["Too old", "Coin has no date in BC", "Fake metal", "Size issue"], correct: 1 },
    { q: "What is always coming but never arrives?", options: ["Tomorrow", "Train", "Future", "Hope"], correct: 0 }
];

function startTest() {
    const age = document.getElementById('age').value;
    if (age === "" || age < 6 || age > 99) {
        alert("Please enter a valid age between 6 and 99.");
        return;
    }

    selectedSet = age < 13 ? childQuestions : adultQuestions;
    document.getElementById('age-section').classList.add('hidden');
    document.getElementById('quiz-section').classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    const q = selectedSet[currentQuestion];
    document.getElementById('question-text').innerText = q.q;

    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = "";

    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.classList.add('option-btn');
        btn.onclick = () => selectOption(i);
        optionsDiv.appendChild(btn);
    });
}

function selectOption(index) {
    const q = selectedSet[currentQuestion];
    if (index === q.correct) score++;
    nextQuestion();
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < selectedSet.length) {
        showQuestion();
    } else {
        finishTest();
    }
}

function finishTest() {
    document.getElementById('quiz-section').classList.add('hidden');
    document.getElementById('result-section').classList.remove('hidden');

    const iq = 70 + (score * (160 - 70) / selectedSet.length);
    document.getElementById('score').innerText = `Your Estimated IQ: ${Math.round(iq)}`;

    let category = "";
    if (iq >= 130) category = "Genius";
    else if (iq >= 110) category = "Above Average";
    else if (iq >= 90) category = "Average";
    else if (iq >= 70) category = "Below Average";
    else category = "Needs Improvement";

    document.getElementById('classification').innerText = `Classification: ${category}`;
}

function restart() {
    currentQuestion = 0;
    score = 0;
    document.getElementById('result-section').classList.add('hidden');
    document.getElementById('age-section').classList.remove('hidden');
}
