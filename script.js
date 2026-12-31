const TEXT = "reimumu~ ⊂(￣▽￣)⊃";
const ROWS = 8;
const LETTER_DELAY = 0.05; 

const css = getComputedStyle(document.documentElement);
const COLORS = ["--red", "--crimson", "--rose", "--thorn", "--lilac", "--ribbon"]
    .map((name) => css.getPropertyValue(name).trim());

const rand = (min, max) => Math.random() * (max - min) + min;
const randomColor = () => COLORS[Math.floor(Math.random() * COLORS.length)];

for (let i = 0; i < ROWS; i++) {
    const row = document.createElement("div");
    row.className = "marquee-row";
    row.style.top = `${(i * 100) / ROWS}vh`;

    const text = document.createElement("div");
    text.className = "marquee-text";
    const mu = "mu".repeat(2 + Math.floor(Math.random() * 4));
    text.textContent = TEXT.replace("reimumu", "rei" + mu);
    text.style.animationDuration = `${rand(5, 20)}s`;
    text.style.fontSize = `calc(${rand(1.2, 5)} * var(--unit, 1vw))`;
    text.style.color = "#fff";
    text.style.opacity = rand(0.3, 0.55);

    row.appendChild(text);
    document.body.appendChild(row);
}

const jumping = document.querySelector(".jumping-text");
[...TEXT].forEach((char, i) => {
    const span = document.createElement("span");
    span.textContent = char === " " ? "\u00a0" : char;
    span.style.animationDelay = `${i * LETTER_DELAY}s`;
    jumping.appendChild(span);
});

let audioCtx;
function playPop() {
    audioCtx ??= new AudioContext();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "triangle";
    const start = rand(500, 900);
    osc.frequency.setValueAtTime(start, now);
    osc.frequency.exponentialRampToValueAtTime(start * 2.5, now + 0.08);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
}

const voice = new Audio("voice.mp3");

const BG = { width: 1280, height: 720 };
const HEAD = { x: 940, y: 170, rx: 155, ry: 160 };

function isOnHead(clientX, clientY) {
    const scale = Math.max(window.innerWidth / BG.width, window.innerHeight / BG.height);
    const offsetX = (window.innerWidth - BG.width * scale) * 0.75;
    const offsetY = (window.innerHeight - BG.height * scale) / 2;
    const x = (clientX - offsetX) / scale;
    const y = (clientY - offsetY) / scale;
    const dx = (x - HEAD.x) / HEAD.rx;
    const dy = (y - HEAD.y) / HEAD.ry;
    return dx * dx + dy * dy <= 1;
}

document.addEventListener("pointerdown", (e) => {
    if (isOnHead(e.clientX, e.clientY)) {
        voice.currentTime = 0;
        voice.play();
    } else {
        playPop();
    }

    const pop = document.createElement("div");
    pop.className = "pop-text";
    pop.textContent = TEXT;
    pop.style.color = "#fff";
    pop.style.left = `${e.clientX}px`;
    pop.style.top = `${e.clientY}px`;
    pop.addEventListener("animationend", () => pop.remove());
    document.body.appendChild(pop);
});
