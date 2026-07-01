let milliseconds = 0;
let seconds = 50;
let minutes = 1;

let reset_button = true;
let play_button = true;
let stop_button = true;

let stopwatchInterval;
let millisecondsInterval;
let secondsInterval;
let minutesInterval;

const zeroFill = n => {
    return ('0' + n).slice(-2);
}

function Start() {
    stop_button = true;
    play_button = false;
    reset_button = true;

    stopwatchInterval = setInterval(() => {

        buttonDisable();
        
        if(milliseconds <= 9){
            document.getElementById('milliseconds').innerHTML = zeroFill(milliseconds);
        }else{
            document.getElementById('milliseconds').innerHTML = milliseconds;
        }

        if(seconds <= 9){
            document.getElementById('seconds').innerHTML = zeroFill(seconds);
        }else{
            document.getElementById('seconds').innerHTML = seconds;
        }

        if(minutes <= 9){
            document.getElementById('minutes').innerHTML = zeroFill(minutes);
        }else{
            document.getElementById('minutes').innerHTML = minutes;
        }

    }, 1)

    millisecondsInterval = setInterval(() => {
        milliseconds++

        if (milliseconds > 99) {
            milliseconds = 0;
        }
    }, 1)

    secondsInterval = setInterval(() => {
        seconds++
    }, 1000)

    minutesInterval = setInterval(() => {
        if (seconds >= 60) {
            seconds = 0;
            minutes++;
        }
    }, 1)
}

function Stop() {
    play_button = true;
    stop_button = false;
    reset_button = true;

    clearInterval(millisecondsInterval);
    clearInterval(secondsInterval);
    clearInterval(minutesInterval);
}

function Reset() {
    let reset = () => {
        milliseconds = 0;
        seconds = 0;
        minutes = 0;

        Stop();
    }

    reset();

    stop_button = false;
    play_button = true;
    reset_button = false;
}

function buttonDisable() {
    if (play_button == false) {
        document.getElementById("start").disabled = true;
        document.getElementById("start").style.opacity = 0.1;
    } else {
        document.getElementById("start").disabled = false;
        document.getElementById("start").style.opacity = 1;
    }
    if (stop_button == false) {
        document.getElementById("stop").disabled = true;
        document.getElementById("stop").style.opacity = 0.1;
    } else {
        document.getElementById("stop").disabled = false;
        document.getElementById("stop").style.opacity = 1;
    }
    if (reset_button == false) {
        document.getElementById("reset").disabled = true;
        document.getElementById("reset").style.opacity = 0.1;
    } else {
        document.getElementById("reset").disabled = false;
        document.getElementById("reset").style.opacity = 1;
    }
}