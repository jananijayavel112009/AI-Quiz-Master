let questions = [];
let current = 0;
let score = 0;
let answered = false;

const form = document.getElementById("quizForm");

form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const data = new URLSearchParams({
        subject: document.getElementById("subject").value,
        level: document.getElementById("level").value,
        count: document.getElementById("count").value
    });

    try {
        const response = await fetch("/cgi-bin/quiz.cgi", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: data
        });

        if (!response.ok) throw new Error("Backend error");

        const result = await response.json();
        questions = result.questions;

        current = 0;
        score = 0;

        form.classList.add("hidden");
        document.getElementById("quizPanel")
                .classList.remove("hidden");

        showQuestion();

    } catch (error) {
        document.getElementById("status").textContent =
            "Backend connection failed. Check your server.";
    }
});

function showQuestion() {
    answered = false;

    let q = questions[current];

    document.getElementById("questionText").textContent =
        (current + 1) + ". " + q.question;

    document.getElementById("feedback").textContent = "";

    let options = document.getElementById("options");
    options.innerHTML = "";

    q.options.forEach(function(option, index) {
        let btn = document.createElement("button");

        btn.textContent =
            String.fromCharCode(65 + index) + ". " + option;

        btn.onclick = function() {
            checkAnswer(index);
        };

        options.appendChild(btn);
    });

    document.getElementById("nextBtn").disabled = true;
}

function checkAnswer(index) {
    if (answered) return;
    answered = true;

    let correct = questions[current].answer;

    if (index === correct) {
        score++;
        document.getElementById("feedback").textContent =
            "Correct Answer!";
    } else {
        document.getElementById("feedback").textContent =
            "Wrong Answer! Correct answer: " +
            questions[current].options[correct];
    }

    document.getElementById("nextBtn").disabled = false;
}

document.getElementById("nextBtn").onclick = function() {
    current++;

    if (current < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
};

function showResult() {
    document.getElementById("quizPanel")
            .classList.add("hidden");

    document.getElementById("resultPanel")
            .classList.remove("hidden");

    document.getElementById("scoreText").textContent =
        score + " / " + questions.length;

    document.getElementById("resultMessage").textContent =
        "Thank you for completing the quiz!";
}

document.getElementById("restartBtn").onclick = function() {
    document.getElementById("resultPanel")
            .classList.add("hidden");

    form.classList.remove("hidden");
};
