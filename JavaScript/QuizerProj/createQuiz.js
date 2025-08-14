const addQuestionButton = document.getElementById('add-question');
const createButton = document.getElementById('finish');

let userQuizesArr = [];
let questionIndex = 0;
let answerIndex = 0;
let quizIndex = 0;
let arr = [];
let currentUser = localStorage.getItem("currentUser");
let userObj = {currentUser,arr};
let parentName;
let questionName;

addQuestionButton.addEventListener("click", () => {
    const questionsDiv = document.getElementById("questions");

    let newQuestionDiv = createNewQuestionDiv(questionsDiv);
    createQuestionInput(newQuestionDiv);
    // createAnswerInput(newQuestionDiv);
    createAddAnswerBtn(newQuestionDiv);
    let deleteQuestionButton = createDeleteBtn(newQuestionDiv);
    deleteQuestion(deleteQuestionButton, questionsDiv, newQuestionDiv);
});

function createNewQuestionDiv(questionsDiv) {
    // Create a new div for the question
    const newQuestionDiv = document.createElement("div");
    newQuestionDiv.classList.add("question");
    questionName = `question${++questionIndex}`;
    newQuestionDiv.setAttribute("name", questionName);
    questionsDiv.insertBefore(newQuestionDiv, addQuestionButton);
    return newQuestionDiv;
}

function createQuestionInput(newQuestionDiv , value) {
      // Create the "Question" label and input
      const questionLabel = document.createElement("label");
      questionLabel.textContent = "Question:";
      const questionInput = document.createElement("input");
      questionInput.setAttribute("name", questionName);
      questionInput.type = "text";
      if(value){
        questionInput.value = value;
      }
      newQuestionDiv.appendChild(questionLabel);
      newQuestionDiv.appendChild(questionInput);
}

function createAnswerInput(newQuestionDiv) {
        // Create the "Answer" label and input
        const answerLabel = document.createElement("label");
        answerLabel.textContent = "Answer:";
        const answerInput = document.createElement("input");
        answerInput.type = "text";
        newQuestionDiv.appendChild(answerLabel);
        newQuestionDiv.appendChild(answerInput);
        parentName = answerInput.parentElement.getAttribute("name");
        answerInput.setAttribute("name", `${parentName}answer${++answerIndex}`);
}

function createAddAnswerBtn(newQuestionDiv) {
        // Create the "Add Answer" button
        const addAnswerButton = document.createElement("button");
        addAnswerButton.type = "button";
        addAnswerButton.setAttribute("class", "add-answer")
        addAnswerButton.textContent = "Add Answer";
        newQuestionDiv.appendChild(addAnswerButton);
        addAnswerBtnEvent(addAnswerButton);
        return addAnswerButton;
}

function createDeleteBtn(newQuestionDiv) {
        // Create the "Delete Question" button
        const deleteQuestionButton = document.createElement("button");
        deleteQuestionButton.type = "button";
        deleteQuestionButton.textContent = "Delete Question";
        newQuestionDiv.appendChild(deleteQuestionButton);
        return deleteQuestionButton;
}

function deleteQuestion(deleteQuestionButton, questionsDiv, newQuestionDiv) {
    deleteQuestionButton.addEventListener("click", () => {
        questionsDiv.removeChild(newQuestionDiv); 
    });
}

function addAnswerBtnEvent(addAnswerButton) {
    addAnswerButton.addEventListener("click", () => {
        addAnswer(addAnswerButton)
    })
}

function addAnswer(addAnswerButton, value) {
    // Create a new input element for the answer
    const newAnswerInput = document.createElement("input");
    newAnswerInput.type = "text";
    newAnswerInput.placeholder = "New Answer";
    if(value){
        newAnswerInput.value = value;
      }
    addAnswerButton.parentElement.insertBefore(newAnswerInput, addAnswerButton);
    parentName = newAnswerInput.parentElement.getAttribute("name");
    newAnswerInput.setAttribute("name", `${parentName}answer${++answerIndex}`);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    addAnswerButton.parentElement.insertBefore(deleteButton, addAnswerButton);

    deleteButton.addEventListener("click", () => {
        addAnswerButton.parentElement.removeChild(newAnswerInput);
        addAnswerButton.parentElement.removeChild(deleteButton);
    });
}

createButton.addEventListener("click", () => {
    console.log("in create page");
    let formDataObj = createQuizObj();
    arr.push(formDataObj);
    localStorage.setItem("userDetails", JSON.stringify(userObj));
})

function createQuizObj() {
    const createQuestionForm = document.querySelector('#create-question-form');
    const formData = new FormData(createQuestionForm);
    
    const formDataObj = {};
    formData.forEach((value, key) => {
        formDataObj[key] = value;
    });
    return formDataObj;
}

export {createQuizObj, addAnswer, createNewQuestionDiv, createQuestionInput, createAddAnswerBtn, createDeleteBtn, deleteQuestion};