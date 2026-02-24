let startTime;
let elapsedTime = 0;
let timerInterval;
let running = false;
let lapCounter = 1;

const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const laps = document.getElementById("laps");

function formatTime(time) {
    let hours = Math.floor(time / (1000 * 60 * 60));
    let minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((time % (1000 * 60)) / 1000);

    return (
        (hours < 10 ? "0" : "") + hours + ":" +
        (minutes < 10 ? "0" : "") + minutes + ":" +
        (seconds < 10 ? "0" : "") + seconds
    );
}

function updateTime() {
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
}

startPauseBtn.addEventListener("click", () => {
    if (!running) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateTime, 1000);
        startPauseBtn.textContent = "Pause";
        running = true;
    } else {
        clearInterval(timerInterval);
        startPauseBtn.textContent = "Start";
        running = false;
    }
});

resetBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    elapsedTime = 0;
    running = false;
    display.textContent = "00:00:00";
    startPauseBtn.textContent = "Start";
    laps.innerHTML = "";
    lapCounter = 1;
});

lapBtn.addEventListener("click", () => {
    if (running) {
        const li = document.createElement("li");
        li.innerHTML = `<span>Lap ${lapCounter}</span> <span>${formatTime(elapsedTime)}</span>`;
        laps.appendChild(li);
        lapCounter++;
    }
});