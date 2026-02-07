const questions = [
  {
    q: "ที่แรกที่ไปเที่ยวด้วยกัน",
    c: ["1.ม่อนแจ่ม", "2.ม่อนปุยหมอก", "3.ม่อนจอง"],
    correct: 0,
  
  },
  {
    q: "ความทรงจำแรกที่ทำให้คุณรู้สึกตื่นเต้น",
    c: ["1.ไปเดทกันมื้อแรก", "2.นั่งรถไปด้วยกัน 2 คน ", "3.ไปเที่ยวด้วยกันครั้งแรก"],
    correct: 1,

  },
  {
    q: "ถ้าเราเป็นสัตว์เธอคิดว่าเราเหมือนตัวอะไร",
    c: ["1.หมา", "2.แมว", "3.เต่า"],
    correct: 1,

  },

];

let index = 0;
let score = 0;

const questionText = document.getElementById("questionText");
const choicesBox = document.getElementById("choices");
const answerHint = document.getElementById("answerHint");
const gameCard = document.getElementById("gameCard");

function renderQuestion() {
  const q = questions[index];
  questionText.textContent = `${index + 1}. ${q.q}`;
  answerHint.textContent = "";
  choicesBox.innerHTML = "";

  q.c.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = choice;
    btn.onclick = () => selectAnswer(i);
    choicesBox.appendChild(btn);
  });
}

function selectAnswer(selected) {
  const q = questions[index];

  if (selected === q.correct) {
    score++;
    answerHint.textContent = " ตอบได้ตรงใจ";
  } else {
    answerHint.textContent = " ไม่เป็นไรนะ";
  }

  answerHint.textContent += " — " + q.explain;

  index++;

  setTimeout(() => {
    if (index < questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }, 1200);
}

function showResult() {
  gameCard.innerHTML = `
    <h2>เล่นจบแล้ว </h2>
    <p class="subtle">คุณได้</p>
    <h6>${score} / ${questions.length} คะแนน</h6>
    <p class="subtle">${resultMessage()}</p>
  `;
}

function resultMessage() {
  if (score === 3) return "เข้ากันได้ดีมาก เหมือนเกิดมาเพื่อกันเลย ";
  if (score >= 1) return "หวานกำลังดี น่ารักมาก ";
  return "ความรักไม่ได้วัดที่คะแนน แต่หัวใจ ";
}

renderQuestion();
