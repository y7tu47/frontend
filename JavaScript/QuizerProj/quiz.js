"use strict";
 
const reviewDiv = document.querySelector(".review");
const mapDiv = document.querySelector(".map");
 
let chosenAnsewrsArr = [];
let countdownId;


async function fetchQuestions() {
    const url = "http://127.0.0.1:5501/questions.json";
    try {
        const response = await fetch(url);
        const jsonObjectOfquestions = await response.json();
        return () => {
            const questions = Object.entries(jsonObjectOfquestions);
            return questions;
        }
    } catch {
        throw new Error(`Response status: ${response.status}`);
    }
}

function startQuiz() {
    const startButton = document.querySelector(".start-button");
    const feildSet = document.querySelector("fieldset");
    let questionIndex = 0;
    startButton.addEventListener("click", async () => {
        // createMap();
        const extractQuestions = await fetchQuestions();
        const questions = extractQuestions();
        const timerState = timer(questionIndex, questions);
        showQuestionInHTML(questions, questionIndex, getChoice());
        showQuestionNumberInTitle(questionIndex);
        showNextButton(questionIndex, startButton, questions);
        feildSet.style.justifyContent = "space-between";
    })
}

const getChoice = () => {
    const questionChoicesDiv = document.querySelector(".question-choices");
    questionChoicesDiv.style.display = "block";
    return (questionChoicesObject) => {
        let choiceIndex = 0;
        const questionChoices = Object.values(questionChoicesObject);
        questionChoicesDiv.replaceChildren();
        questionChoices.forEach((choice) => {
            let createdChoiceDiv = createChoiceDiv(questionChoicesDiv);
            createChoiceRadioButton(createdChoiceDiv, choice, choiceIndex);
            createChoiceLabel(createdChoiceDiv, choice);
            choiceIndex++;
        })
    }
}

const showQuestionNumberInTitle = (questionIndex) => {
    const title = document.querySelector("legend");
    let questionNumber = `Question ${questionIndex+1}`;
    title.innerHTML = questionNumber;
}
  
function showQuestionInHTML(questions, questionIndex, showQuestionChoices) {
    const questionTitleDiv = document.querySelector(".question-title");
    questionTitleDiv.style.display = "block";
    if(questionIndex === questions.length) return;
    questionTitleDiv.innerHTML = questions[questionIndex][0];
    showQuestionChoices(questions[questionIndex][1]);
}
 
function createChoiceDiv(questionChoicesDiv) {
    let choiceDiv = document.createElement("div");
    choiceDiv.setAttribute("class", "choice");
    questionChoicesDiv.appendChild(choiceDiv);
    return choiceDiv;
}
 
function createChoiceRadioButton(createdChoiceDiv, choice, choiceIndex) {
    let choiceRadioButton = document.createElement("input");
    choiceRadioButton.setAttribute("onclick","storequizChoices(this)");
    choiceRadioButton.setAttribute("type","radio");
    choiceRadioButton.setAttribute("id",`answer${choiceIndex}`);
    choiceRadioButton.setAttribute("name","quizChoices");
    choiceRadioButton.setAttribute("value",choice);
    createdChoiceDiv.appendChild(choiceRadioButton);
}
 
function createChoiceLabel(createdChoiceDiv, choice, choiceIndex) {
    let choiceLabel = document.createElement("label");
    choiceLabel.setAttribute("for", `answer${choiceIndex}`);
    choiceLabel.setAttribute("id",`label${choiceIndex}`);
    choiceLabel.innerHTML = choice;
    createdChoiceDiv.appendChild(choiceLabel);
}

startQuiz();
 
const showNextButton = (questionIndex, startButton, questions) => {
    const nextButton = document.querySelector(".next-button");
    startButton.style.display = "none";
    nextButton.style.display = "block";
    nextButton.addEventListener("click", () => {
        // createReviewBtns();
        questionIndex++;
        // timer(questionIndex);
        showQuestionInHTML(questions, questionIndex, getChoice());
        showQuestionNumberInTitle(questionIndex);
        if(questionIndex === questions.length-1) {
            showFinishButton(nextButton);
        }
    })
}

function showFinishButton(nextButton) {
    const finishButton = document.querySelector(".finish-button");
    nextButton.style.display = "none";
    finishButton.style.display = "block";
    finishButton.addEventListener("click", () => {
    // createReviewBtns();
    // finish();
    })
}

function timer(questionIndex, questions) {
    const timerDiv = document.querySelector(".timer");
    let seconds = 5;
    let countedDowenSeconds = seconds;
    // if (countdownId) {
    //     clearInterval(countdownId);
    //     seconds = 5;
    // }
    // if (questionIndex >= questions.length) {
    //     clearInterval(countdownId);
    //     return;
    // }
    timerDiv.innerHTML = `00:0${countedDowenSeconds}`;
    countdownId = setInterval(() => {
        timerDiv.innerHTML = `00:0${countedDowenSeconds--}`;
        if(countedDowenSeconds === -1) return true;
        
    }, 1000)

    function getNextQuestionOnTimeout(timerState) {
        if(timerState) {
            showQuestionInHTML(questions, questionIndex, getChoice());
            showQuestionNumberInTitle(questionIndex);
            timer();    
        }
    }
}

// const restartTimer = (seconds, countedDowenSeconds) => seconds = countedDowenSeconds-1;

// if (countedDowenSeconds === 0) {
//     restartTimer(seconds, countedDowenSeconds);
//     // if(questionIndex < questions.length-1){createReviewBtns();}
//     questionIndex++;
//     showQuestionInHTML(questions, questionIndex, getChoice());
//     showQuestionNumberInTitle(questionIndex);
//     // timer();          
//     // if(questionIndex === questions.length-1) {
//     //     showFinishButton(nextButton);
//     // }
//     chosenAnsewrsArr.push();
// }


 
function createReviewBtns(questionIndex) {
    reviewBtn = document.createElement("button");
    reviewBtn.setAttribute("class", questionIndex);
    reviewBtn.style.margin = "10px";
    // reviewBtn.style.display = "none";
    reviewBtn.innerHTML = `${questionNumber} Not Answered`;
 
    if(chosenAnsewrsArr.length > 0) {
        localStorageAnswer = getItemsFromLocalStorage();
        if(localStorageAnswer === questionNumber) {
            reviewBtn.innerHTML = `${questionNumber} Answered`;
        }
    }
   
    reviewDiv.appendChild(reviewBtn);
}
 
function storequizChoices(e) {
    let answerObj = { [questionNumber] : e.value};
    chosenAnsewrsArr.push(answerObj);
    window.localStorage.setItem("quizChoices", JSON.stringify(chosenAnsewrsArr));
    // console.log(e.value);  
}
 
function getItemsFromLocalStorage() {
    let localStoragequizChoices = JSON.parse(localStorage.getItem("quizChoices"));
    let localStorageAnswer = Object.keys(localStoragequizChoices[chosenAnsewrsArr.length-1]);
    // console.log(localStoragequizChoices[chosenAnsewrsArr.length-1]);
    // console.log(localStorageAnswer[0]);
    return localStorageAnswer[0];
}
 
// function finish() {
//     const questionDiv = document.querySelector(".question");
//     questionDiv.style.display = "none";
//     finishButton.style.display = "none";
//     reviewDiv.style.display = "flex";
//     reviewDiv.style.flexDirection = "column";
//     clearInterval(countdownId);
// }
 
function createMap() {
    questions.forEach((e, index) => {
        const mapButton = document.createElement("button");
        mapButton.innerHTML = `Q ${index+1}`;
        mapButton.setAttribute("class", "map-button");
        mapButton.setAttribute("id", index);
        mapButton.setAttribute("onclick", "questionMap(this)");
        mapDiv.appendChild(mapButton);
    })
}
 
function questionMap(e) {
    questionIndex = e.id;
    getQuestion();
    if(questionIndex == questions.length-1) {
        console.log(questionIndex);
 
        nextButton.style.display = "none";
        finishButton.style.display = "block";
    }else {
        nextButton.style.display = "block";
        finishButton.style.display = "none";
    }
    console.log(questionIndex);
    createReviewBtns()
    timer();
}