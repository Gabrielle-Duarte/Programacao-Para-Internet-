let startTime, updatedTime, difference, tInterval;
let running = false;
let stoppedTimes = [];

const timerDisplay = document.getElementById('timer');
const startPauseBtn = document.getElementById('startPauseBtn');
const stopBtn = document.getElementById('stopBtn');
const stopList = document.getElementById('stopList');

// Exibição do cronômetro
function updateTimer() {
    updatedTime = new Date().getTime();
    difference = updatedTime - startTime;
    const hours = Math.floor(difference / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    
    timerDisplay.innerHTML = 
        (hours > 9 ? hours : "0" + hours) + ":" + 
        (minutes > 9 ? minutes : "0" + minutes) + ":" + 
        (seconds > 9 ? seconds : "0" + seconds);
}

// Inicia, pausa ou registra uma parada no cronômetro
function startPauseTimer() {
    if (!running) {
        running = true;
        startPauseBtn.innerText = "Pausar";
        if (!startTime) {
            startTime = new Date().getTime();
        } else {
            startTime = new Date().getTime() - difference;
        }
        tInterval = setInterval(updateTimer, 1000);
    } else {
        // Registra uma parada sem parar o cronômetro
        stoppedTimes.push(timerDisplay.innerHTML);
        displayStops();
    }
}

// Exibe as paradas 
function displayStops() {
    stopList.innerHTML = "";
    stoppedTimes.forEach((time, index) => {
        const listItem = document.createElement('li');
        listItem.innerText = `Parada ${index + 1}: ${time}`;
        stopList.appendChild(listItem);
    });
}

function stopTimer() {
    running = false;
    clearInterval(tInterval);
    startPauseBtn.innerText = "Iniciar";
    startTime = undefined;
    difference = 0;
    timerDisplay.innerHTML = "00:00:00";
    stoppedTimes = [];
    stopList.innerHTML = "";
}


document.addEventListener('keydown', function(event) {
    if (event.key === 's') {
        startPauseTimer();
    } else if (event.key === 'z') {
        stopTimer();
    }
});

// Botões 
startPauseBtn.addEventListener('click', startPauseTimer);
stopBtn.addEventListener('click', stopTimer);
