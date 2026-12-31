const questions = [
  { q: "Сколько троек у внука в четверти?", options: ["2", "0", "34"], answer: 1 },
  { q: "Какой цвет глаз у внука?", options: ["Карие", "Зелёные", "Голубые"], answer: 1 },
  { q: "Какой рост у внука?", options: ["183", "187", "214"], answer: 1 },
  { q: "Какой любимый торт у внука?", options: ["Наполеон", "Медовик", "Шоколадный"], answer: 0 },
  { q: "Какие экзамены по выбору сдаёт внук?", options: ["Физика, география", "История, обществознание", "Физика, обществознание"], answer: 2 },
  { q: "Какой любимый цвет у внука?", options: ["Красный", "Синий", "Белый"], answer: 1 },
  { q: "Какое направление у внука?", options: ["Физмат", "Химбио", "Гуманитарий"], answer: 0 },
  { q: "Доволен ли внук подарками?", options: ["Доволен", "Не доволен", "Он Штирлиц, не говорит."], answer: 0 },
  { q: "Сколько всего пробных ОГЭ написал внук за полгода 9 класса?", options: ["2", "4", "6"], answer: 1 },
  { q: "Как называется вторая версия парового сита?", options: ["Паровое сито", "Паровой котёл", "Паровой сапог"], answer: 1 }
];

const app = document.getElementById("app");
let index = -1;
let score = 0;
let selected = null;

function shell(content, footer) {
  app.innerHTML = `
    <div class="top-garland">✦ ❄ ✦ ❄ ✦ ❄ ✦</div>
    ${content}
    <footer>${footer}</footer>`;
}

function kitchen(alt) {
  return `<div class="illustration"><img src="assets/grandma-kitchen.svg" alt="${alt}"></div>`;
}

function startPage() {
  index = -1; score = 0; selected = null;
  shell(`
    <section class="card hero">
      <div class="kicker">🎄 НОВОГОДНИЙ СЕМЕЙНЫЙ КВИЗ 🎄</div>
      <h1>Дорогая бабушка!</h1>
      <p class="lead">А насколько хорошо ты знаешь своего внука?</p>
      ${kitchen("Уютная новогодняя кухня: пирог, самовар, мандарины, ёлка и вязание")}
      <p class="copy">Устраивайся поудобнее: чай уже заварен, пирожки на столе, а за окном тихо падает снег. Впереди 10 вопросов о твоём любимом внуке!</p>
      <button class="primary" id="start">Начать викторину <span>→</span></button>
    </section>`,
    "Сделано с любовью, теплом и новогодним настроением ✨");
  document.getElementById("start").addEventListener("click", showQuestion);
}

function showQuestion() {
  index++;
  selected = null;
  if (index >= questions.length) return showResult();

  const q = questions[index];
  const options = q.options.map((option, i) => `
    <label class="answer">
      <input type="radio" name="answer" value="${i}">
      <span class="radio"></span><span>${option}</span>
    </label>`).join("");

  shell(`
    <section class="card">
      <div class="progress-head">
        <span class="pill">🎄 Часть ${index < 8 ? 1 : 2}</span>
        <span class="counter">Вопрос ${index + 1} из 10</span>
      </div>
      <div class="progress"><span style="width:${(index + 1) * 10}%"></span></div>
      <div class="question-mark">🧦　🍊　🧶</div>
      <h2>${q.q}</h2>
      <form id="answer-form">
        <div class="answers">${options}</div>
        <p class="error" id="error" hidden>Выбери один ответ, пожалуйста 🙂</p>
        <button class="primary full" type="submit">Выбрать ответ <span>→</span></button>
      </form>
      <p class="tip">Не торопись — подумай, бабушка. У тебя всё получится!</p>
    </section>`,
    "🥧 Пирожки · 🍵 Чай · 🪡 Вязание · 🎄 Праздничное настроение");

  document.querySelectorAll('input[name="answer"]').forEach(input => {
    input.addEventListener("change", () => { selected = Number(input.value); });
  });
  document.getElementById("answer-form").addEventListener("submit", event => {
    event.preventDefault();
    if (selected === null) {
      document.getElementById("error").hidden = false;
      return;
    }
    if (selected === q.answer) score++;
    if (index === 7) showBreak();
    else if (index === 9) showResult();
    else showQuestion();
  });
}

function showBreak() {
  shell(`
    <section class="card hero">
      <div class="kicker">☕ ВРЕМЯ НЕМНОГО ОТДОХНУТЬ ☕</div>
      <h1 class="break-title">А теперь — вторая часть!</h1>
      <p class="lead">Первые восемь вопросов позади. Осталось всего два!</p>
      ${kitchen("Уютная новогодняя кухня")}
      <p class="copy">Налей себе ещё чаю, возьми пирожок и приготовься к финальным вопросам. Самые интересные напоследок!</p>
      <button class="primary" id="continue">Продолжить <span>→</span></button>
    </section>`,
    "🎄 Самое интересное ещё впереди!");
  document.getElementById("continue").addEventListener("click", showQuestion);
}

function showResult() {
  let message;
  if (score === 10) message = "Невероятно! Все ответы правильные. Бабушка знает своего внука на отлично! 🎅";
  else if (score >= 7) message = "Замечательный результат! Видно, что ты очень хорошо знаешь своего внука. ❤️";
  else if (score >= 4) message = "Хороший результат! А за чашкой чая можно узнать друг о друге ещё больше.";
  else message = "Это только начало! Главное — тепло, забота и время, проведённое вместе.";

  shell(`
    <section class="card hero">
      <div class="kicker">🎁 НОВОГОДНИЙ РЕЗУЛЬТАТ 🎁</div>
      <h1>Бабушка, поздравляем!</h1>
      <div class="result-score">${score} <small>из 10</small></div>
      <p class="lead">Вот насколько хорошо ты знаешь своего внука!</p>
      <p class="copy">${message}</p>
      ${kitchen("Праздничный стол с пирогом и мандаринами")}
      <p class="lead">С Новым годом, бабушка!</p>
      <p class="copy">Спасибо за твою заботу, тепло, доброту и самые вкусные пирожки. Пусть новый год принесёт много радости!</p>
      <button class="primary" id="again">Пройти ещё раз ↻</button>
    </section>`,
    "С любовью ❤️");
  document.getElementById("again").addEventListener("click", startPage);
}

startPage();
