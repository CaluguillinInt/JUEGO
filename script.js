
const questions = [
    { question: "¿Cuál es la capital de Francia?", answer: "Paris" },
    { question: "¿Cuánto es 2 + 2?", answer: "4" },
    { question: "¿Qué color es el cielo en un día despejado?", answer: "Azul" },
    { question: "¿Cuál es el planeta más cercano al Sol?", answer: "Mercurio" },
    { question: "¿Cuántos continentes hay en el mundo?", answer: "7" },
    { question: "¿Cuánto es 5 - 3?", answer: "2" },
    { question: "¿Qué animal dice 'miau'?", answer: "Gato" },
    { question: "¿Cuántos días tiene una semana?", answer: "7" },
    { question: "¿Qué color es la hierba?", answer: "Verde" },
    { question: "¿Cuál es el número después de 9?", answer: "10" }
];

let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 10;

const questionElement = document.getElementById('question');
const answerInput = document.getElementById('answer-input');
const submitBtn = document.getElementById('submit-btn');
const resultElement = document.getElementById('result');
const scoreElement = document.getElementById('score');
const nextBtn = document.getElementById('next-btn');
const timerElement = document.getElementById('timer');
const backgroundAudio = document.getElementById('background-audio');

function loadQuestion() {
    if (currentQuestionIndex < questions.length) {
        questionElement.textContent = questions[currentQuestionIndex].question;
        answerInput.value = '';
        resultElement.textContent = '';
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline';
        timeLeft = 10;
        timerElement.textContent = `Tiempo restante: ${timeLeft}s`;
        startTimer();
    } else {
        questionElement.textContent = '¡Juego terminado!';
        answerInput.style.display = 'none';
        submitBtn.style.display = 'none';
        nextBtn.style.display = 'none';
        timerElement.style.display = 'none';
        resultElement.textContent = `Tu puntuación final: ${score}/${questions.length}`;
        // Detener el audio de fondo al finalizar
        backgroundAudio.pause();
        backgroundAudio.currentTime = 0;
    }
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = `Tiempo restante: ${timeLeft}s`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            timeUp();
        }
    }, 1000);
}

function timeUp() {
    resultElement.textContent = `Tiempo agotado. La respuesta correcta es: ${questions[currentQuestionIndex].answer}`;
    resultElement.className = 'incorrect';
    playSound('incorrect');
    scoreElement.textContent = `Puntuación: ${score}/${questions.length}`;
    submitBtn.style.display = 'none';
    nextBtn.style.display = 'inline';
}

function checkAnswer() {
    clearInterval(timer);
    const userAnswer = answerInput.value.trim();
    const correctAnswer = questions[currentQuestionIndex].answer;
    if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
        resultElement.textContent = '¡Correcto!';
        resultElement.className = 'correct';
        score++;
        playSound('correct');
    } else {
        resultElement.textContent = `Incorrecto. La respuesta correcta es: ${correctAnswer}`;
        resultElement.className = 'incorrect';
        playSound('incorrect');
    }
    scoreElement.textContent = `Puntuación: ${score}/${questions.length}`;
    submitBtn.style.display = 'none';
    nextBtn.style.display = 'inline';
}

function nextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
}

function playSound(type) {
    let soundFile;
    if (type === 'correcto') {
        soundFile = 'sonidos/correcto.mp3';
    } else if (type === 'incorrecto') {
        soundFile = 'sonidos/incorrecto.mp3';
    }
    if (soundFile) {
        const audio = new Audio(soundFile);
        audio.play().catch(e => console.log('Error reproduciendo sonido:', e));
    }
}


window.addEventListener('load', () => {
    backgroundAudio.volume = 0.3;  
    backgroundAudio.play().catch(e => console.log('Error reproduciendo audio de fondo:', e));
});

submitBtn.addEventListener('click', checkAnswer);
nextBtn.addEventListener('click', nextQuestion);

loadQuestion();