const quiz = [
{
question: "Qual linguagem é usada para estilizar páginas web?",
options: ["HTML", "Python", "CSS", "C++"],
answer: "CSS"
},
{
question: "Qual linguagem deixa o site interativo?",
options: ["JavaScript", "HTML", "SQL", "PHP"],
answer: "JavaScript"
},
{
question: "Onde você pode hospedar grátis um site estático?",
options: ["GitHub Pages", "Word", "Excel", "Bloco de Notas"],
answer: "GitHub Pages"
}
];


let currentQuestion = 0;
let score = 0;


function loadQuestion() {
const q = quiz[currentQuestion];
document.getElementById("question").innerText = q.question;
const optionsDiv = document.getElementById("options");
optionsDiv.innerHTML = "";


q.options.forEach(option => {
const label = document.createElement("label");
label.classList.add("option");


const input = document.createElement("input");
input.type = "radio";
input.name = "answer";
input.value = option;


label.appendChild(input);
label.appendChild(document.createTextNode(" " + option));
optionsDiv.appendChild(label);
});
}


function nextQuestion() {
const selected = document.querySelector('input[name="answer"]:checked');
if (!selected) {
alert("Selecione uma resposta!");
return;
}


if (selected.value === quiz[currentQuestion].answer) {
score++;
}


currentQuestion++;


if (currentQuestion < quiz.length) {
loadQuestion();
} else {
document.querySelector(".quiz-container").innerHTML = `
<h2>Quiz Finalizado!</h2>
<p>Sua pontuação: ${score} / ${quiz.length}</p>
<button onclick="location.reload()">Reiniciar</button>
`;
}
}


loadQuestion();