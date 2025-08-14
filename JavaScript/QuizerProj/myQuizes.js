let quizeObjects = JSON.parse(localStorage.getItem("userDetails"));
const myQuizesDiv = document.querySelector("div");
let quizIndex = 0;

quizeObjects.arr.forEach(quizeObject => {
    // console.log(quizeObjects);
    const myQuizBtn = document.createElement("button");
    myQuizBtn.innerHTML = quizeObject.quizname;
    myQuizBtn.setAttribute("onclick" , "editMyQuiz(this)");
    myQuizBtn.setAttribute("id" , quizIndex++);
    myQuizesDiv.appendChild(myQuizBtn);
});

function editMyQuiz(e) {
    let quizIndex = e.id;
    localStorage.setItem("selectedQuiz", quizIndex);

    // Redirect to the edit page
    window.location.href = "editMyQuiz.html";
}

