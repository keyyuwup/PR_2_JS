    //Завдання 1: Годинник з "0"
document.addEventListener('DOMContentLoaded', () => {

    function formatTime(num) {
        if (num < 10) {
            return '0' + num;
        } else {
            return num;
        }
    }

    function startAutoClock() {
        const clockInput = document.getElementById('clock');
        
        function update() {
            let time = new Date();

            let hours = formatTime(time.getHours());
            let minutes = formatTime(time.getMinutes());
            let seconds = formatTime(time.getSeconds());
            
            clockInput.value = hours + ":" + minutes + ":" + seconds;

            setTimeout(update, 1000);
        }
        update();
    }

    startAutoClock();

    //Завдання 2: Оновлення по кнопці
    const manualTimeEl = document.getElementById('manual-time');
    const updateBtn = document.getElementById('update-btn');

    function updateTimeManually() {
        let time = new Date();
        
        let hours = formatTime(time.getHours());
        let minutes = formatTime(time.getMinutes());
        let seconds = formatTime(time.getSeconds());
        
        manualTimeEl.textContent = hours + ":" + minutes + ":" + seconds;
    }

    updateBtn.addEventListener('click', updateTimeManually);

    updateTimeManually();

    //Завдання 3: Друкарська машинка
    const typewriterEl = document.getElementById('typewriter');
    const textToType = "Це ефект друкарської машинки на JavaScript!";
    let typeIndex = 0;

    function typeWithInterval() {
        const intervalId = setInterval(() => {
            typewriterEl.textContent += textToType[typeIndex];
            typeIndex++;

            if (typeIndex >= textToType.length) {
                clearInterval(intervalId);
            }
        }, 100);
    }

    typeWithInterval();

    //Завдання 3: Рішення 3Б з вкладеним setTimeout
    // function typeWithTimeout() {
    //     if (typeIndex < textToType.length) {
    //         typewriterEl.textContent += textToType[typeIndex];
    //         typeIndex++;

    //         setTimeout(typeWithTimeout, 100);
    //     }
    // }
    
    // typeWithTimeout();

    //Завдання 4: Гра-ставка
    const betBtn = document.getElementById('bet-btn');
    const betResultEl = document.getElementById('bet-result');

    betBtn.addEventListener('click', () => {
        const betAmountStr = prompt("Введіть вашу ставку (суму):");
        const betAmount = parseInt(betAmountStr, 10);

        if (isNaN(betAmount) || betAmount <= 0) {
            alert("Будь ласка, введіть коректне додатне число.");
            return;
        }

        betResultEl.textContent = "Обробка ставки... ";
        betResultEl.className = '';

        setTimeout(() => {

            const min = -5;
            const max = 5;
            const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;

            if (randomNum <= 0) {
                betResultEl.textContent = `Випало число ${randomNum}. Ви не вгадали і втратили ставку.`;
                betResultEl.className = 'lose';
            } else {
                const winnings = betAmount * randomNum;
                betResultEl.textContent = `Випало число ${randomNum}! Ви виграли ${winnings} гривень!`;
                betResultEl.className = 'win';
            }
        }, 1000);
    });

});