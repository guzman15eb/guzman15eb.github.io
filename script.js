// Main page elements
const timersContainer =
    document.getElementById("timers-container");

const addTimerButton =
    document.getElementById("add-timer-button");

const timerLimitMessage =
    document.getElementById("timer-limit-message");

const confettiContainer =
    document.getElementById("confetti-container");


// Tab elements
const timerTab =
    document.getElementById("timer-tab");

const stopwatchTab =
    document.getElementById("stopwatch-tab");

const timerSection =
    document.getElementById("timer-section");

const stopwatchSection =
    document.getElementById("stopwatch-section");


// Dark mode button
const themeButton =
    document.getElementById("theme-button");


// Stopwatch elements
const stopwatchDisplay =
    document.getElementById("stopwatch-display");

const stopwatchStatus =
    document.getElementById("stopwatch-status");

const stopwatchStartButton =
    document.getElementById("stopwatch-start");

const stopwatchStopButton =
    document.getElementById("stopwatch-stop");

const stopwatchLapButton =
    document.getElementById("stopwatch-lap");

const stopwatchResetButton =
    document.getElementById("stopwatch-reset");

const lapList =
    document.getElementById("lap-list");


// Timer information
const maximumTimers = 3;
let nextTimerNumber = 1;


// Changes between light and dark mode
function changeTheme() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }
}


// Shows the countdown timer section
function showTimerSection() {
    timerSection.classList.remove("hidden");
    stopwatchSection.classList.add("hidden");

    timerTab.classList.add("active-tab");
    stopwatchTab.classList.remove("active-tab");
}


// Shows the stopwatch section
function showStopwatchSection() {
    stopwatchSection.classList.remove("hidden");
    timerSection.classList.add("hidden");

    stopwatchTab.classList.add("active-tab");
    timerTab.classList.remove("active-tab");
}


// Creates one countdown timer
function createTimer() {
    if (timersContainer.children.length >= maximumTimers) {
        timerLimitMessage.textContent =
            "You can only create up to three timers.";

        return;
    }

    const timerCard = document.createElement("article");
    timerCard.classList.add("timer-card");

    timerCard.innerHTML = `
        <h2>Timer ${nextTimerNumber}</h2>

        <div class="time-inputs">
            <div class="input-group">
                <label>Minutes</label>

                <input
                    class="minutes-input"
                    type="number"
                    min="0"
                    value="1"
                >
            </div>

            <div class="input-group">
                <label>Seconds</label>

                <input
                    class="seconds-input"
                    type="number"
                    min="0"
                    max="59"
                    value="0"
                >
            </div>
        </div>

        <p class="timer-display">01:00</p>
        <p class="status-message">Timer ready</p>

        <div class="timer-buttons">
            <button class="start-button" type="button">
                Start
            </button>

            <button class="stop-button" type="button">
                Stop
            </button>

            <button class="reset-button" type="button">
                Reset
            </button>
        </div>

        <button class="remove-button" type="button">
            Remove Timer
        </button>
    `;

    timersContainer.appendChild(timerCard);

    // Gets elements inside this timer card
    const minutesInput =
        timerCard.querySelector(".minutes-input");

    const secondsInput =
        timerCard.querySelector(".seconds-input");

    const timerDisplay =
        timerCard.querySelector(".timer-display");

    const statusMessage =
        timerCard.querySelector(".status-message");

    const startButton =
        timerCard.querySelector(".start-button");

    const stopButton =
        timerCard.querySelector(".stop-button");

    const resetButton =
        timerCard.querySelector(".reset-button");

    const removeButton =
        timerCard.querySelector(".remove-button");

    // Each timer has its own values
    let timerInterval = null;
    let timeLeft = 60;
    let originalTime = 60;
    let timerStarted = false;


    // Reads the minutes and seconds
    function getEnteredTime() {
        const minutes = Number(minutesInput.value);
        const seconds = Number(secondsInput.value);

        if (
            Number.isNaN(minutes) ||
            Number.isNaN(seconds) ||
            minutes < 0 ||
            seconds < 0 ||
            seconds > 59
        ) {
            return -1;
        }

        return (minutes * 60) + seconds;
    }


    // Updates the countdown display
    function updateDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        const minutesText =
            String(minutes).padStart(2, "0");

        const secondsText =
            String(seconds).padStart(2, "0");

        timerDisplay.textContent =
            minutesText + ":" + secondsText;
    }


    // Starts or continues the timer
    function startTimer() {
        if (timerInterval !== null) {
            return;
        }

        if (timerStarted === false) {
            const enteredTime = getEnteredTime();

            if (enteredTime < 0) {
                statusMessage.textContent =
                    "Please enter a valid time.";

                return;
            }

            if (enteredTime === 0) {
                statusMessage.textContent =
                    "Enter a time greater than zero.";

                return;
            }

            timeLeft = enteredTime;
            originalTime = enteredTime;
            timerStarted = true;

            updateDisplay();
        }

        statusMessage.textContent = "Timer running";

        timerInterval = setInterval(function () {
            timeLeft = timeLeft - 1;

            updateDisplay();

            if (timeLeft <= 0) {
                clearInterval(timerInterval);

                timerInterval = null;
                timerStarted = false;

                statusMessage.textContent = "Time is up!";

                launchConfetti();
            }
        }, 1000);
    }


    // Pauses the timer
    function stopTimer() {
        if (timerInterval === null) {
            statusMessage.textContent =
                "Timer is not running.";

            return;
        }

        clearInterval(timerInterval);
        timerInterval = null;

        statusMessage.textContent = "Timer paused";
    }


    // Resets the timer
    function resetTimer() {
        clearInterval(timerInterval);

        timerInterval = null;
        timerStarted = false;

        const enteredTime = getEnteredTime();

        if (enteredTime < 0) {
            timeLeft = 0;

            statusMessage.textContent =
                "Please enter a valid time.";
        } else {
            originalTime = enteredTime;
            timeLeft = originalTime;

            statusMessage.textContent = "Timer reset";
        }

        updateDisplay();
    }


    // Updates the display when inputs change
    function updateInputTime() {
        if (timerStarted === true) {
            return;
        }

        const enteredTime = getEnteredTime();

        if (enteredTime >= 0) {
            timeLeft = enteredTime;
            originalTime = enteredTime;

            updateDisplay();

            statusMessage.textContent = "Timer ready";
        }
    }


    // Removes the timer card
    function removeTimer() {
        clearInterval(timerInterval);

        timerCard.remove();

        timerLimitMessage.textContent = "";
        addTimerButton.disabled = false;
    }


    startButton.addEventListener("click", startTimer);
    stopButton.addEventListener("click", stopTimer);
    resetButton.addEventListener("click", resetTimer);
    removeButton.addEventListener("click", removeTimer);

    minutesInput.addEventListener("input", updateInputTime);
    secondsInput.addEventListener("input", updateInputTime);

    nextTimerNumber = nextTimerNumber + 1;

    if (timersContainer.children.length >= maximumTimers) {
        addTimerButton.disabled = true;

        timerLimitMessage.textContent =
            "Maximum of three timers reached.";
    }
}


// Creates confetti when a timer reaches zero
function launchConfetti() {
    const colors = [
        "#ff4d4d",
        "#ffd633",
        "#33cc66",
        "#3399ff",
        "#9933ff",
        "#ff66b3"
    ];

    for (let i = 0; i < 60; i++) {
        const confettiPiece =
            document.createElement("div");

        confettiPiece.classList.add("confetti-piece");

        confettiPiece.style.left =
            Math.random() * 100 + "vw";

        const randomColor =
            colors[Math.floor(Math.random() * colors.length)];

        confettiPiece.style.backgroundColor = randomColor;

        confettiPiece.style.animationDelay =
            Math.random() * 0.4 + "s";

        confettiPiece.style.width =
            6 + Math.random() * 8 + "px";

        confettiPiece.style.height =
            10 + Math.random() * 12 + "px";

        confettiContainer.appendChild(confettiPiece);

        setTimeout(function () {
            confettiPiece.remove();
        }, 3000);
    }
}


/* -----------------------------
   Stopwatch code
------------------------------ */

let stopwatchInterval = null;
let stopwatchTime = 0;
let lapNumber = 1;


// Converts milliseconds into minutes, seconds, and hundredths
function formatStopwatchTime(time) {
    const totalHundredths = Math.floor(time / 10);

    const minutes =
        Math.floor(totalHundredths / 6000);

    const seconds =
        Math.floor((totalHundredths % 6000) / 100);

    const hundredths =
        totalHundredths % 100;

    const minutesText =
        String(minutes).padStart(2, "0");

    const secondsText =
        String(seconds).padStart(2, "0");

    const hundredthsText =
        String(hundredths).padStart(2, "0");

    return (
        minutesText +
        ":" +
        secondsText +
        ":" +
        hundredthsText
    );
}


// Updates the stopwatch display
function updateStopwatchDisplay() {
    stopwatchDisplay.textContent =
        formatStopwatchTime(stopwatchTime);
}


// Starts the stopwatch
function startStopwatch() {
    if (stopwatchInterval !== null) {
        return;
    }

    stopwatchStatus.textContent = "Stopwatch running";

    stopwatchInterval = setInterval(function () {
        stopwatchTime = stopwatchTime + 10;

        updateStopwatchDisplay();
    }, 10);
}


// Stops the stopwatch
function stopStopwatch() {
    if (stopwatchInterval === null) {
        stopwatchStatus.textContent =
            "Stopwatch is not running.";

        return;
    }

    clearInterval(stopwatchInterval);
    stopwatchInterval = null;

    stopwatchStatus.textContent = "Stopwatch paused";
}


// Records the current stopwatch time
function recordLap() {
    if (stopwatchTime === 0) {
        stopwatchStatus.textContent =
            "Start the stopwatch before adding a lap.";

        return;
    }

    const lapItem = document.createElement("li");

    lapItem.textContent =
        "Lap " +
        lapNumber +
        " — " +
        formatStopwatchTime(stopwatchTime);

    lapList.appendChild(lapItem);

    lapNumber = lapNumber + 1;

    stopwatchStatus.textContent = "Lap recorded";
}


// Resets the stopwatch and removes all laps
function resetStopwatch() {
    clearInterval(stopwatchInterval);

    stopwatchInterval = null;
    stopwatchTime = 0;
    lapNumber = 1;

    lapList.innerHTML = "";

    updateStopwatchDisplay();

    stopwatchStatus.textContent = "Stopwatch reset";
}


// Main page events
themeButton.addEventListener("click", changeTheme);

timerTab.addEventListener("click", showTimerSection);
stopwatchTab.addEventListener("click", showStopwatchSection);

addTimerButton.addEventListener("click", createTimer);


// Stopwatch button events
stopwatchStartButton.addEventListener(
    "click",
    startStopwatch
);

stopwatchStopButton.addEventListener(
    "click",
    stopStopwatch
);

stopwatchLapButton.addEventListener(
    "click",
    recordLap
);

stopwatchResetButton.addEventListener(
    "click",
    resetStopwatch
);


// Creates the first timer when the page loads
createTimer();