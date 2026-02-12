document.addEventListener('DOMContentLoaded', function() {
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const backBtn = document.getElementById('back-btn');
    const screenQuestion = document.getElementById('screen-question');
    const screenLetter = document.getElementById('screen-letter');

    // Evento para el botón "No" - se mueve al hacer clic
    noBtn.addEventListener('click', function(e) {
        e.preventDefault();
        moveButton();
    });

    // Evento para el botón "Sí" - lleva a la carta
    yesBtn.addEventListener('click', function() {
        showLetter();
    });

    // Evento para el botón "Volver"
    backBtn.addEventListener('click', function() {
        showQuestion();
    });

    // Función para mover el botón "No"
    function moveButton() {
        const randomX = Math.random() * 200 - 100;
        const randomY = Math.random() * 150 - 75;
        
        noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
        noBtn.style.transition = 'transform 0.3s ease-out';
    }

    // Función para mostrar la carta
    function showLetter() {
        screenQuestion.classList.add('hidden');
        screenLetter.classList.remove('hidden');
        startCountdown();
    }

    // Función para mostrar la pregunta
    function showQuestion() {
        screenLetter.classList.add('hidden');
        screenQuestion.classList.remove('hidden');
        noBtn.style.transform = 'translate(0, 0)';
    }

    // Función para el contador de San Valentín
    function startCountdown() {
        const valentinesDay = new Date('2026-02-14T00:00:00').getTime();

        function updateCountdown() {
            const now = new Date().getTime();
            const distance = valentinesDay - now;

            if (distance > 0) {
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);

                document.getElementById('days').textContent = days;
                document.getElementById('hours').textContent = hours;
                document.getElementById('minutes').textContent = minutes;
                document.getElementById('seconds').textContent = seconds;
            } else {
                document.getElementById('days').textContent = '0';
                document.getElementById('hours').textContent = '0';
                document.getElementById('minutes').textContent = '0';
                document.getElementById('seconds').textContent = '0';
            }
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }
});
