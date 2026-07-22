// Gets the input elements from the HTML
const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");

// Gets the timer display and message
const timerDisplay = document.getElementById("timer-display");
const statusMessage = document.getElementById("status-message");

// Gets the three timer buttons
const startButton = document.getElementById("start-button");
const stopButton = document.getElementById("stop-button");
const resetButton = document.getElementById("reset-button");

// Stores information about the current timer
let timer = null;
let timeLeft = 60;
let originalTime = 60;
let timerStarted = false;


// Reads the minutes and seconds entered by the user
function getTimeFromInputs() {
    let minutes = Number(minutesInput.value);
    let seconds = Number(secondsInput.value);

    // Makes sure the inputs contain valid values
    if (minutes < 0 || seconds < 0 || seconds > 59) {
        return -1;
    }

    // Converts the full duration into seconds
    return (minutes * 60) + seconds;
}


// Updates the time shown on the webpage
function displayTime() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    // Adds a zero in front of single-digit values
    let minutesText = String(minutes).padStart(2, "0");
    let secondsText = String(seconds).padStart(2, "0");

    timerDisplay.textContent = minutesText + ":" + secondsText;
}


// Starts or continues the countdown
function startTimer() {
    // Prevents more than one interval from running
    if (timer !== null) {
        return;
    }

    // Gets the user input when starting a new timer
    if (timerStarted === false) {
        let enteredTime = getTimeFromInputs();

        if (enteredTime < 0) {
            statusMessage.textContent = "Please enter a valid time.";
            return;
        }

        if (enteredTime === 0) {
            statusMessage.textContent = "Enter a time greater than zero.";
            return;
        }

        timeLeft = enteredTime;
        originalTime = enteredTime;
        timerStarted = true;

        displayTime();
    }

    statusMessage.textContent = "Timer running";

    // Runs the countdown once every second
    timer = setInterval(function () {
        timeLeft = timeLeft - 1;

        displayTime();

        // Stops the timer after it reaches zero
        if (timeLeft <= 0) {
            clearInterval(timer);
            timer = null;
            timerStarted = false;

            statusMessage.textContent = "Time is up!";
        }
    }, 1000);
}


// Pauses the timer without resetting the time
function stopTimer() {
    if (timer === null) {
        statusMessage.textContent = "Timer is not running.";
        return;
    }

    clearInterval(timer);
    timer = null;

    statusMessage.textContent = "Timer paused";
}


// Resets the timer to the entered duration
function resetTimer() {
    clearInterval(timer);
    timer = null;
    timerStarted = false;

    let enteredTime = getTimeFromInputs();

    if (enteredTime < 0) {
        timeLeft = 0;
        statusMessage.textContent = "Please enter a valid time.";
    } else {
        originalTime = enteredTime;
        timeLeft = originalTime;
        statusMessage.textContent = "Timer reset";
    }

    displayTime();
}


// Updates the display while the user changes the inputs
function updateInputTime() {
    // Does not change the display while a timer is active
    if (timerStarted === true) {
        return;
    }

    let enteredTime = getTimeFromInputs();

    if (enteredTime >= 0) {
        timeLeft = enteredTime;
        originalTime = enteredTime;
        displayTime();

        statusMessage.textContent = "Timer ready";
    }
}


// Runs a function when each button is clicked
startButton.addEventListener("click", startTimer);
stopButton.addEventListener("click", stopTimer);
resetButton.addEventListener("click", resetTimer);

// Updates the timer when the inputs are changed
minutesInput.addEventListener("input", updateInputTime);
secondsInput.addEventListener("input", updateInputTime);

// Displays the initial time when the page loads
displayTime();