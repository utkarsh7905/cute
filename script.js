/* ============================================
   INTERNATIONAL CUTIE PIE DAY - SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    initBalloons();
    initPawTrail();
    initFloatingHearts();
    initFlipCards();
    initCarousel();
    initSurpriseBoxes();
    initConfetti();
    initLoveMeter();
    initSendLove();
    initPawGame();
    initScrollAnimations();
});

// ============ FLOATING BALLOONS ============
function initBalloons() {
    const container = document.getElementById('balloonsContainer');
    const colors = ['#FFB6C1', '#E6E6FA', '#98FB98', '#FFDAB9', '#FFD700', '#D8BFD8'];

    function createBalloon() {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        balloon.style.left = Math.random() * 100 + '%';
        balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        balloon.style.animationDuration = (8 + Math.random() * 7) + 's';
        balloon.style.animationDelay = Math.random() * 2 + 's';
        balloon.style.width = (40 + Math.random() * 30) + 'px';
        balloon.style.height = (50 + Math.random() * 35) + 'px';

        balloon.addEventListener('click', () => popBalloon(balloon));
        container.appendChild(balloon);

        setTimeout(() => balloon.remove(), 15000);
    }

    // Create initial balloons
    for (let i = 0; i < 5; i++) {
        setTimeout(createBalloon, i * 500);
    }

    // Keep creating balloons
    setInterval(createBalloon, 3000);
}

function popBalloon(balloon) {
    balloon.classList.add('pop');
    createHeartBurst(balloon.getBoundingClientRect());
    setTimeout(() => balloon.remove(), 300);
}

function createHeartBurst(rect) {
    const container = document.body;
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.className = 'burst-heart';
        heart.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            width: 15px;
            height: 15px;
            pointer-events: none;
            z-index: 1000;
        `;
        heart.innerHTML = `<svg viewBox="0 0 24 24" fill="#FF91A4"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
        container.appendChild(heart);

        const angle = (i / 8) * Math.PI * 2;
        const distance = 50 + Math.random() * 50;
        heart.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`, opacity: 0 }
        ], { duration: 600, easing: 'ease-out' });

        setTimeout(() => heart.remove(), 600);
    }
}

// ============ PAW TRAIL ============
function initPawTrail() {
    const container = document.getElementById('pawTrail');
    let lastPawTime = 0;

    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastPawTime < 150) return;
        lastPawTime = now;

        const paw = document.createElement('div');
        paw.className = 'paw-print';
        paw.innerHTML = '<div class="toe"></div><div class="toe"></div><div class="toe"></div><div class="toe"></div>';
        paw.style.left = (e.clientX - 15) + 'px';
        paw.style.top = (e.clientY - 17) + 'px';
        paw.style.transform = `rotate(${Math.random() * 40 - 20}deg)`;
        container.appendChild(paw);

        setTimeout(() => paw.remove(), 1000);
    });
}

// ============ FLOATING HEARTS ============
function initFloatingHearts() {
    const container = document.getElementById('floatingHearts');

    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.animationDelay = (Math.random() * 6) + 's';
        heart.style.transform = `scale(${0.5 + Math.random() * 1})`;
        container.appendChild(heart);
    }
}

// ============ FLIP CARDS ============
function initFlipCards() {
    const cards = document.querySelectorAll('.flip-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
            if (card.classList.contains('flipped')) {
                triggerMiniConfetti(card.getBoundingClientRect());
            }
        });
    });
}

function triggerMiniConfetti(rect) {
    const colors = ['#FFB6C1', '#E6E6FA', '#FFD700', '#98FB98'];
    for (let i = 0; i < 15; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top}px;
            width: 8px;
            height: 8px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            pointer-events: none;
            z-index: 1000;
        `;
        document.body.appendChild(confetti);

        const angle = Math.random() * Math.PI * 2;
        const velocity = 50 + Math.random() * 100;
        confetti.animate([
            { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
            { transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity + 100}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
        ], { duration: 1000, easing: 'ease-out' });

        setTimeout(() => confetti.remove(), 1000);
    }
}

// ============ CAROUSEL ============
function initCarousel() {
    const track = document.getElementById('carouselTrack');
    const slides = track.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('carouselDots');

    let currentIndex = 0;
    const totalSlides = slides.length;

    // Create dots
    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.carousel-dot');

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateCarousel();
    });

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel();
    });

    // Auto-advance
    setInterval(() => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel();
    }, 5000);
}

// ============ SURPRISE BOXES ============
function initSurpriseBoxes() {
    const boxes = document.querySelectorAll('.surprise-box');
    if (!boxes.length) return; // Exit if no boxes exist
    boxes.forEach(box => {
        box.addEventListener('click', () => {
            if (!box.classList.contains('opened')) {
                box.classList.add('opened');
                triggerMiniConfetti(box.getBoundingClientRect());
            }
        });
    });
}

// ============ CONFETTI SYSTEM ============
let confettiCanvas, confettiCtx, confettiParticles = [];

function initConfetti() {
    confettiCanvas = document.getElementById('confettiCanvas');
    confettiCtx = confettiCanvas.getContext('2d');

    function resize() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const confettiBtn = document.getElementById('confettiBtn');
    confettiBtn.addEventListener('click', () => {
        createConfettiBurst();
    });

    animateConfetti();
}

function createConfettiBurst() {
    const colors = ['#FFB6C1', '#E6E6FA', '#FFD700', '#98FB98', '#FF91A4', '#D8BFD8'];

    for (let i = 0; i < 150; i++) {
        confettiParticles.push({
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
            vx: (Math.random() - 0.5) * 20,
            vy: (Math.random() - 0.5) * 20 - 10,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: 5 + Math.random() * 10,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 10,
            shape: Math.random() > 0.5 ? 'circle' : 'rect'
        });
    }
}

function animateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiParticles.forEach((p, i) => {
        p.vy += 0.3; // gravity
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.vx *= 0.99;

        confettiCtx.save();
        confettiCtx.translate(p.x, p.y);
        confettiCtx.rotate(p.rotation * Math.PI / 180);
        confettiCtx.fillStyle = p.color;

        if (p.shape === 'circle') {
            confettiCtx.beginPath();
            confettiCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
            confettiCtx.fill();
        } else {
            confettiCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        confettiCtx.restore();

        if (p.y > confettiCanvas.height + 50) {
            confettiParticles.splice(i, 1);
        }
    });

    requestAnimationFrame(animateConfetti);
}

// ============ LOVE METER ============
function initLoveMeter() {
    const meterBtn = document.getElementById('meterBtn');
    const meterFill = document.getElementById('meterFill');
    const meterResult = document.getElementById('meterResult');

    let holdInterval;
    let currentValue = 0;

    const messages = [
        { min: 0, max: 25, text: "Keep holding! Your cuteness is warming up!" },
        { min: 25, max: 50, text: "Ooh! Getting cuter by the second!" },
        { min: 50, max: 75, text: "Wow! You're officially super cute!" },
        { min: 75, max: 100, text: "MAXIMUM CUTIE PIE DETECTED! You're absolutely adorable!" }
    ];

    function startHold() {
        meterResult.innerHTML = '';
        holdInterval = setInterval(() => {
            if (currentValue < 100) {
                currentValue += 2;
                meterFill.style.width = currentValue + '%';
            }
        }, 50);
    }

    function endHold() {
        clearInterval(holdInterval);
        const message = messages.find(m => currentValue >= m.min && currentValue <= m.max) || messages[3];
        meterResult.innerHTML = `<p>${message.text}</p>`;

        if (currentValue >= 75) {
            createConfettiBurst();
        }

        setTimeout(() => {
            currentValue = 0;
            meterFill.style.width = '0%';
        }, 3000);
    }

    meterBtn.addEventListener('mousedown', startHold);
    meterBtn.addEventListener('mouseup', endHold);
    meterBtn.addEventListener('mouseleave', endHold);
    meterBtn.addEventListener('touchstart', (e) => { e.preventDefault(); startHold(); });
    meterBtn.addEventListener('touchend', endHold);
}

// ============ SEND LOVE ============
function initSendLove() {
    const textarea = document.getElementById('loveMessage');
    const charCount = document.getElementById('charCount');
    const sendBtn = document.getElementById('sendBtn');
    const messageArea = document.querySelector('.message-area');
    const sentMessage = document.getElementById('sentMessage');
    const displayMessage = document.getElementById('displayMessage');
    const writeAgainBtn = document.getElementById('writeAgainBtn');

    // Exit if elements don't exist (section was removed)
    if (!textarea || !sendBtn) return;

    textarea.addEventListener('input', () => {
        charCount.textContent = textarea.value.length;
    });

    sendBtn.addEventListener('click', () => {
        if (textarea.value.trim()) {
            displayMessage.textContent = textarea.value;
            messageArea.style.display = 'none';
            sentMessage.classList.add('show');
            createConfettiBurst();
        }
    });

    writeAgainBtn.addEventListener('click', () => {
        textarea.value = '';
        charCount.textContent = '0';
        sentMessage.classList.remove('show');
        messageArea.style.display = 'block';
    });
}

// ============ PAW GAME ============
function initPawGame() {
    const gameArea = document.getElementById('gameArea');
    const gameStart = document.getElementById('gameStart');
    const gameOver = document.getElementById('gameOver');
    const startBtn = document.getElementById('startGameBtn');
    const playAgainBtn = document.getElementById('playAgainBtn');
    const scoreDisplay = document.getElementById('pawScore');
    const timeDisplay = document.getElementById('pawTime');
    const finalScore = document.getElementById('finalScore');
    const gameMessage = document.getElementById('gameMessage');

    let score = 0;
    let timeLeft = 30;
    let gameInterval;
    let spawnInterval;

    const messages = [
        { min: 0, max: 5, text: "Nice try! Keep practicing!" },
        { min: 6, max: 15, text: "Great job! You're getting good!" },
        { min: 16, max: 25, text: "Amazing! You're a paw-catching pro!" },
        { min: 26, max: 100, text: "Incredible! You're the ultimate cutie pie champion!" }
    ];

    function startGame() {
        score = 0;
        timeLeft = 30;
        scoreDisplay.textContent = score;
        timeDisplay.textContent = timeLeft;
        gameStart.style.display = 'none';
        gameOver.classList.remove('show');

        // Clear any existing paws
        gameArea.querySelectorAll('.game-paw').forEach(p => p.remove());

        gameInterval = setInterval(() => {
            timeLeft--;
            timeDisplay.textContent = timeLeft;
            if (timeLeft <= 0) endGame();
        }, 1000);

        spawnInterval = setInterval(spawnPaw, 800);
    }

    function spawnPaw() {
        const paw = document.createElement('div');
        paw.className = 'game-paw';
        paw.innerHTML = '<div class="toe"></div><div class="toe"></div><div class="toe"></div><div class="toe"></div>';

        const maxX = gameArea.clientWidth - 60;
        const maxY = gameArea.clientHeight - 70;
        paw.style.left = (Math.random() * maxX) + 'px';
        paw.style.top = (Math.random() * maxY) + 'px';

        paw.addEventListener('click', () => {
            score++;
            scoreDisplay.textContent = score;
            paw.remove();
            triggerMiniConfetti(paw.getBoundingClientRect());
        });

        gameArea.appendChild(paw);

        setTimeout(() => {
            if (paw.parentNode) paw.remove();
        }, 2000);
    }

    function endGame() {
        clearInterval(gameInterval);
        clearInterval(spawnInterval);
        gameArea.querySelectorAll('.game-paw').forEach(p => p.remove());

        finalScore.textContent = score;
        const msg = messages.find(m => score >= m.min && score <= m.max) || messages[3];
        gameMessage.textContent = msg.text;
        gameOver.classList.add('show');

        if (score >= 15) {
            createConfettiBurst();
        }
    }

    startBtn.addEventListener('click', startGame);
    playAgainBtn.addEventListener('click', startGame);
}

// ============ SCROLL ANIMATIONS ============
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add animation classes to sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Make hero visible immediately
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
    }
}

// Add visible class styles
const style = document.createElement('style');
style.textContent = `
    section.visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);
