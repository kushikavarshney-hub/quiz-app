const question=document.getElementById("question");
const answers=document.getElementById("answers");
const nextBtn=document.getElementById("nextBtn");
const score=document.getElementById("score");
const quizData=[
    {
    question:"What does HTML stand for?",
    answers:[
        "Hyper Text Markup Language",
        "High Tech Machine Language",
        "Hyper Transfer Markup Language",
        "Home Tool Markup Language"
    ],
    correct:0
    },
    {
        question:"What does CSS stand for?",
        answers:[
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style System",
            "Color Style Sheets"

        ],
        correct:1
    }
];
let currentQuestion=0;
question.textContent=quizData[currentQuestion].question;
quizData[currentQuestion].answers.forEach(answer=>{
    const button=document.createElement("button");
    button.textContent=answer;
    answers.appendChild(button);
});
nextBtn.addEventListener("click",()=>{
    currentQuestion++;
    if(currentQuestion<quizData.length){
        question.textContent=quizData[currentQuestion].question;
        answers.innerHTML="";
        quizData[currentQuestion].answers.forEach(answer=>{
            const button=document.createElement("button");
            button.textContent=answer;
            answers.appendChild(button);
        });
    }
});
// question.textContent=quizData[0].question;
// quizData[0].answers.forEach(answer=>{
//     const button=document.createElement("button");
//     button.textContent=answer;
//     answers.appendChild(button);
// });