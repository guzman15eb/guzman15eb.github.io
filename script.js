// Gets the main HTML elements
const timersContainer = document.getElementById("timers-container");
const addTimerButton = document.getElementById("add-timer-button");
const timerLimitMessage = document.getElementById("timer-limit-message");
const confettiContainer = document.getElementById("confetti-container");

// The project allows a maximum of three timers
const maximumTimers = 3;

// Keeps track of the number used for each timer
let nextTimerNumber = 1;


// Creates and adds a new timer card
function createTimer() {
    // Stops the user from adding more than three timers
    if (timersContainer.children.length >= maximumTimers) {
        timerLimitMessage.textContent =
            "You can only create up to three timers.";

        return;
    }

    // Creates the timer card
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

    // Gets the elements from the newly created timer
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

    // Stores information for this timer only
    let timerInterval = null;
    let timeLeft = 60;
    let originalTime = 60;
    let timerStarted = false;


    // Reads the time entered into this timer
    function getEnteredTime() {
        const minutes = Number(minutesInput.value);
        const seconds = Number(secondsInput.value);

        // Makes sure the values are valid
        if (
            Number.isNaN(minutes) ||
            Number.isNaN(seconds) ||
            minutes < 0 ||
            seconds < 0 ||
            seconds > 59
        ) {
            return -1;
        }

        // Converts the total time into seconds
        return (minutes * 60) + seconds;
    }


    // Updates the large timer display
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


    // Starts or continues this timer
    function startTimer() {
        // Prevents multiple intervals from starting
        if (timerInterval !== null) {
            return;
        }

        // Reads the inputs when beginning a new countdown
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

        // Counts down once every second
        timerInterval = setInterval(function () {
            timeLeft = timeLeft - 1;

            updateDisplay();

            // Stops when the timer reaches zero
            if (timeLeft <= 0) {
                clearInterval(timerInterval);

                timerInterval = null;
                timerStarted = false;

                statusMessage.textContent = "Time is up!";

                // Starts the confetti animation
                launchConfetti();
            }
        }, 1000);
    }


    // Pauses this timer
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


    // Resets this timer to its entered duration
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


    // Changes the display while the user edits the inputs
    function updateInputTime() {
        // Does not change the display during an active timer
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


    // Removes this timer card
    function removeTimer() {
        clearInterval(timerInterval);

        timerCard.remove();

        timerLimitMessage.textContent = "";
        addTimerButton.disabled = false;
    }


    // Adds the button and input events
    startButton.addEventListener("click", startTimer);
    stopButton.addEventListener("click", stopTimer);
    resetButton.addEventListener("click", resetTimer);
    removeButton.addEventListener("click", removeTimer);

    minutesInput.addEventListener("input", updateInputTime);
    secondsInput.addEventListener("input", updateInputTime);

    nextTimerNumber = nextTimerNumber + 1;

    // Disables the Add Timer button after reaching three
    if (timersContainer.children.length >= maximumTimers) {
        addTimerButton.disabled = true;

        timerLimitMessage.textContent =
            "Maximum of three timers reached.";
    }
}


// Creates the confetti animation
function launchConfetti() {
    const colors = [
        "#ff4d4d",
        "#ffd633",
        "#33cc66",
        "#3399ff",
        "#9933ff",
        "#ff66b3"
    ];

    // Creates 60 small confetti pieces
    for (let i = 0; i < 60; i++) {
        const confettiPiece =
            document.createElement("div");

        confettiPiece.classList.add("confetti-piece");

        // Places each piece at a random horizontal location
        confettiPiece.style.left =
            Math.random() * 100 + "vw";

        // Picks a random color
        const randomColor =
            colors[Math.floor(Math.random() * colors.length)];

        confettiPiece.style.backgroundColor = randomColor;

        // Gives each piece a slightly different delay
        confettiPiece.style.animationDelay =
            Math.random() * 0.4 + "s";

        // Changes the size slightly
        confettiPiece.style.width =
            6 + Math.random() * 8 + "px";

        confettiPiece.style.height =
            10 + Math.random() * 12 + "px";

        confettiContainer.appendChild(confettiPiece);

        // Removes the piece after the animation finishes
        setTimeout(function () {
            confettiPiece.remove();
        }, 3000);
    }
}


// Adds another timer when the button is clicked
addTimerButton.addEventListener("click", createTimer);

// Creates the first timer when the page loads
createTimer();