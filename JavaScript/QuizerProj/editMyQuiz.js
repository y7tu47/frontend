import { createQuizObj, addAnswer, createNewQuestionDiv,createQuestionInput, createAddAnswerBtn, createDeleteBtn, deleteQuestion } from "./createQuiz.js";  
let quizeObjects = JSON.parse(localStorage.getItem("userDetails"));
let quizIndex = JSON.parse(localStorage.getItem("selectedQuiz"));
let quizObj = quizeObjects.arr[quizIndex];
const questionsDiv = document.getElementById("questions");
let addAnswerButton;
const nameInput = document.getElementById("nameInput");
let newQuestionDiv;
let deleteQuestionButton;
const finishBtn = document.getElementById("finish");

// for(let key in quizObj) {
//     if(key.includes("question") && !key.includes("answer")){
//         newQuestionDiv = createNewQuestionDiv(questionsDiv);
//         createQuestionInput(newQuestionDiv, quizObj[key]);
//         addAnswerButton = createAddAnswerBtn(newQuestionDiv);
//         deleteQuestionButton = createDeleteBtn(newQuestionDiv);

//     }
//     if(key.includes("question") && key.includes("answer")) {
//         addAnswer(addAnswerButton, quizObj[key]);
//     }
// }

// deleteQuestion(deleteQuestionButton, questionsDiv, newQuestionDiv);

// nameInput.value = quizObj.quizname;

finishBtn.addEventListener("click", () => {
    console.log("in edit page");

    // let editedQuiz = createQuizObj();
    // console.log(quizeObjects.arr[quizIndex])
    // quizeObjects.arr[quizIndex] = editedQuiz;
     
})