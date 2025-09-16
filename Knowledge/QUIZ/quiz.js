const question = [
    {
      question:"Which is the largest animal in the world?",
      answers: [
        {text: "Shark", correct: false },
        {text: "Blue Whale",correct: true },
        {text: "Elephant",correct: false },
        {text: "Giraffe",correct: false },
    ]  
    },
      {
      question:"What do pandas mostly eat?",
      answers: [
        {text: "Bananas", correct: false },
        {text: "Apple",correct: false },
        {text: "Bamboo",correct: true },
        {text: "Grass",correct: false },
    ]  
    },
      {
      question:"Which animal can change its color to hide?",
      answers: [
        {text: "Chameleon", correct: true },
        {text: "Dog",correct: false },
        {text: "Cow",correct: false },
        {text: "Cat",correct: false },
    ]  
    },
    {
      question:"How many days are there in a week?",
      answers: [
        {text: "5", correct: false },
        {text: "7",correct: true },
        {text: "9",correct: false },
        {text: "10",correct: false },
    ]  
    },
     {
      question:"What is the color of the sky on a clear day?",
      answers: [
        {text: "Blue", correct: true },
        {text: "Green",correct: false },
        {text: "Yellow",correct: false },
        {text: "Red",correct: false },
    ]  
    },
     {
      question:"Which fruit is yellow and monkeys like to eat?",
      answers: [
        {text: "Apple", correct: false },
        {text: "Mango",correct: false },
        {text: "Strawberry",correct: false },
        {text: "Banana",correct: true },
    ]  
    },
     {
      question:"What clor is a ripe strawberry?",
      answers: [
        {text: "Green", correct: false },
        {text: "Blue",correct: false },
        {text: "Red",correct: true },
        {text: "White",correct: false },
    ]  
    },
     {
      question:"How many sides does a triangle have?",
      answers: [
        {text: "3", correct: true },
        {text: "4",correct: false },
        {text: "5",correct: false },
        {text: "2",correct: false },
    ]  
    },
     {
      question:"What is 2 + 2?",
      answers: [
        {text: "2", correct: true },
        {text: "4",correct: true },
        {text: "6",correct: false },
        {text: "8",correct: false },
    ]  
    },
    {
      question:" Which animal gives us milk?",
      answers: [
        {text: "Horse", correct: false },
        {text: "Sheep",correct: false },
        {text: "Cow",correct: true },
        {text: "Lion",correct: false },
    ]  
    },
   
]
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function StartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = question[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." +currentQuestion.question;

    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("ntb");
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click",selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectBtn = e.target;
    const isCorrect = selectBtn.dataset.correct === "true" ;
    if(isCorrect){
        selectBtn.classList.add("correct");
        score++;
    }else{
        selectBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach((button) => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `you ${score} out of ${question.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if(currentQuestionIndex < question.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click",() => {
    if(currentQuestionIndex < question.length){
        handleNextButton();
    }else {
        StartQuiz();
    }
});

StartQuiz();
