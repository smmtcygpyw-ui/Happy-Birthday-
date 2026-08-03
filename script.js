// Ensure strict loading order
document.addEventListener("DOMContentLoaded", () => {
    
    /* -------------------------------------------------------------
       SECTION 1: LOADING & WELCOME SCREEN
    ------------------------------------------------------------- */
    const loadingScreen = document.getElementById("loading-screen");
    const loadingText = document.getElementById("loading-text");
    const welcomeScreen = document.getElementById("welcome-screen");
    const openBtn = document.getElementById("open-surprise");
    const mainContent = document.getElementById("main-content");
    const bgMusic = document.getElementById("bg-music");
    const musicToggle = document.getElementById("music-toggle");

    const loadingTexts = ["Loading memories...", "Adding magic...", "Almost ready..."];
    let textIndex = 0;

    const textInterval = setInterval(() => {
        if (textIndex < loadingTexts.length) {
            loadingText.style.opacity = 0;
            setTimeout(() => {
                loadingText.innerText = loadingTexts[textIndex];
                loadingText.style.opacity = 1;
                textIndex++;
            }, 500);
        } else {
            clearInterval(textInterval);
            setTimeout(() => {
                loadingScreen.style.opacity = 0;
                setTimeout(() => {
                    loadingScreen.classList.add("hidden");
                    welcomeScreen.classList.remove("hidden");
                }, 1000);
            }, 500);
        }
    }, 1200);

    // Start Experience
    openBtn.addEventListener("click", () => {
        // Play Audio safely
        bgMusic.volume = 0.5;
        bgMusic.play().catch(e => console.log("Audio play blocked by browser."));
        
        // Explode initial confetti
        createConfetti(100);

        welcomeScreen.style.opacity = 0;
        setTimeout(() => {
            welcomeScreen.classList.add("hidden");
            mainContent.classList.remove("hidden");
            setTimeout(() => mainContent.style.opacity = 1, 100);
            
            // Trigger first section animation
            document.getElementById("hero").classList.add("visible");
        }, 1000);
    });

    // Music Control
    let isPlaying = true;
    musicToggle.addEventListener("click", () => {
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.innerText = "🔇 Paused";
        } else {
            bgMusic.play();
            musicToggle.innerText = "🎵 Play";
        }
        isPlaying = !isPlaying;
    });


    /* -------------------------------------------------------------
       SCROLL ANIMATIONS (INTERSECTION OBSERVER)
    ------------------------------------------------------------- */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                
                // Stagger timeline items if they are within this section
                const timelineItems = entry.target.querySelectorAll('.timeline-item');
                timelineItems.forEach((item, index) => {
                    setTimeout(() => item.classList.add("visible"), index * 300);
                });

                // Final message staggered text
                const revealTexts = entry.target.querySelectorAll('.reveal-text');
                revealTexts.forEach((text, index) => {
                    setTimeout(() => text.classList.add("visible"), index * 800);
                });

                // Init fireworks if section reached
                if (entry.target.id === "fireworks-section") {
                    startFireworks();
                }
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll(".observe-section").forEach(sec => observer.observe(sec));


    /* -------------------------------------------------------------
       SECTION 4: PHOTO MODAL GALLERY
    ------------------------------------------------------------- */
    const photoCards = document.querySelectorAll(".photo-card img");
    const modal = document.getElementById("photo-modal");
    const modalImg = document.getElementById("modal-img");
    const closeModal = document.querySelector(".close-modal");
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");
    let currentPhotoIndex = 0;

    const photos = Array.from(photoCards).map(img => img.src);

    photoCards.forEach((img, index) => {
        img.addEventListener("click", () => {
            currentPhotoIndex = index;
            modalImg.src = photos[currentPhotoIndex];
            modal.classList.remove("hidden");
        });
    });

    closeModal.addEventListener("click", () => modal.classList.add("hidden"));

    const updateModalImage = () => { modalImg.src = photos[currentPhotoIndex]; };

    prevBtn.addEventListener("click", () => {
        currentPhotoIndex = (currentPhotoIndex === 0) ? photos.length - 1 : currentPhotoIndex - 1;
        updateModalImage();
    });

    nextBtn.addEventListener("click", () => {
        currentPhotoIndex = (currentPhotoIndex === photos.length - 1) ? 0 : currentPhotoIndex + 1;
        updateModalImage();
    });

    // Mobile Swipe for Modal
    let touchStartX = 0;
    modal.addEventListener("touchstart", e => touchStartX = e.changedTouches[0].screenX);
    modal.addEventListener("touchend", e => {
        let touchEndX = e.changedTouches[0].screenX;
        if (touchEndX < touchStartX - 50) nextBtn.click();
        if (touchEndX > touchStartX + 50) prevBtn.click();
    });


    /* -------------------------------------------------------------
       SECTION 5: SLIDESHOW
    ------------------------------------------------------------- */
    const slideImg = document.getElementById("slide-img");
    const slideQuote = document.getElementById("slide-quote");
    const quotes = [
        "Every moment is special.",
        "Smiles that light up the room.",
        "Creating core memories.",
        "Friendship at its finest.",
        "Unforgettable days.",
        "The best kind of chaos.",
        "Pure happiness.",
        "Forever kind of vibe."
    ];
    let slideIndex = 0;

    setInterval(() => {
        slideImg.style.opacity = 0;
        slideQuote.style.opacity = 0;
        setTimeout(() => {
            slideIndex = (slideIndex + 1) % photos.length;
            slideImg.src = photos[slideIndex];
            slideQuote.innerText = quotes[slideIndex];
            slideImg.style.opacity = 1;
            slideQuote.style.opacity = 1;
        }, 500);
    }, 4000);


    /* -------------------------------------------------------------
       SECTION 8: SECRET LETTER
    ------------------------------------------------------------- */
    const envelope = document.getElementById("envelope");
    envelope.addEventListener("click", () => {
        envelope.classList.add("open");
    });


    /* -------------------------------------------------------------
       SECTION 9: COMPLIMENT MACHINE (40 Compliments)
    ------------------------------------------------------------- */
    const compliments = [
        "You make people smile without trying.", "Your kindness is your biggest strength.", "The world needs more people like you.", "Stay exactly the way you are.", "Never stop smiling.",
        "You make friendship feel effortless.", "You're genuinely one of the sweetest people I've met.", "Your vibe is unmatched.", "You have a heart of gold.", "You bring out the best in people.",
        "Your laugh is contagious.", "You are incredibly thoughtful.", "You light up every room you enter.", "Your energy is pure magic.", "You are appreciated more than you know.",
        "You're a brilliant listener.", "You have impeccable taste.", "You make ordinary days feel extraordinary.", "Your positivity is inspiring.", "You're undeniably awesome.",
        "You are so deeply valued.", "You make everything better.", "Your soul is beautiful.", "You're a true gem.", "You handle things with such grace.",
        "You're an absolute star.", "I admire your resilience.", "You have a fantastic sense of humor.", "You make people feel seen.", "You radiate warmth.",
        "You're a masterpiece.", "You have a comforting presence.", "Your perspective is refreshing.", "You are one of a kind.", "You spread joy wherever you go.",
        "You are incredibly intelligent.", "You are fiercely loyal.", "Your authenticity is your superpower.", "You're a joy to be around.", "You make life brighter."
    ];
    let availableCompliments = [...compliments];
    const compBtn = document.getElementById("compliment-btn");
    const compDisplay = document.getElementById("compliment-display");

    compBtn.addEventListener("click", () => {
        if (availableCompliments.length === 0) availableCompliments = [...compliments]; // Reset if empty
        const randomIndex = Math.floor(Math.random() * availableCompliments.length);
        const text = availableCompliments.splice(randomIndex, 1)[0];
        
        compDisplay.classList.remove("hidden");
        compDisplay.style.opacity = 0;
        compDisplay.style.transform = "scale(0.8)";
        
        setTimeout(() => {
            compDisplay.innerText = text;
            compDisplay.style.opacity = 1;
            compDisplay.style.transform = "scale(1)";
        }, 200);
    });


    /* -------------------------------------------------------------
       SECTION 11: INTERACTIVE HEART WALL
    ------------------------------------------------------------- */
    document.addEventListener("click", (e) => {
        // Prevent interfering with buttons/cards
        if(e.target.closest('button') || e.target.closest('.glass-card')) return;
        
        const heart = document.createElement("div");
        heart.innerHTML = "💙";
        heart.className = "heart";
        heart.style.left = `${e.clientX}px`;
        heart.style.top = `${e.clientY}px`;
        heart.style.transition = "all 1s ease-out";
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.transform = `translate(${(Math.random() - 0.5) * 100}px, -150px) rotate(${Math.random() * 360}deg) scale(1.5)`;
            heart.style.opacity = 0;
        }, 10);

        setTimeout(() => heart.remove(), 1000);
    });


    /* -------------------------------------------------------------
       SECTION 12: DIGITAL GIFT BOX
    ------------------------------------------------------------- */
    const giftBox = document.getElementById("gift-box");
    giftBox.addEventListener("click", () => {
        if(!giftBox.classList.contains("opened")){
            giftBox.classList.add("opened");
            createConfetti(50);
        }
    });


    /* -------------------------------------------------------------
       SECTION 13: BIRTHDAY WISHES WALL (20 Wishes)
    ------------------------------------------------------------- */
    const wishes = [
        "May your smile never fade.", "May all your dreams come true.", "May this year bring endless happiness.", "Stay exactly the wonderful person you are.", "Keep shining.",
        "May every day make you smile.", "Wishing you health, happiness and success.", "May your heart always be full.", "Here's to a brilliant year ahead.", "May you achieve everything you desire.",
        "Wishing you a day as beautiful as you.", "May joy always find its way to you.", "Keep being your amazing self.", "May peace surround you always.", "Wishing you endless laughter.",
        "May you be surrounded by love.", "May your path be filled with light.", "Here's to unforgettable adventures.", "May good fortune follow you.", "Happy Birthday, Bestie!"
    ];
    const wishesContainer = document.getElementById("wishes-container");
    wishes.forEach(wish => {
        const card = document.createElement("div");
        card.className = "glass-card wish-card cute-font";
        card.innerText = wish;
        wishesContainer.appendChild(card);
    });


    /* -------------------------------------------------------------
       SECTION 14: FLOATING BALLOONS
    ------------------------------------------------------------- */
    const balloonColors = ['var(--white)', 'var(--baby-blue)', 'var(--royal-blue)', '#fbcfe8', 'var(--silver)'];
    setInterval(() => {
        if(document.visibilityState === 'hidden') return;
        const balloon = document.createElement("div");
        balloon.className = "balloon";
        balloon.style.left = `${Math.random() * 100}vw`;
        balloon.style.background = balloonColors[Math.floor(Math.random() * balloonColors.length)];
        balloon.style.setProperty('--speed', `${10 + Math.random() * 10}s`);
        
        // Pop easter egg
        balloon.addEventListener("click", (e) => {
            e.stopPropagation();
            balloon.style.transform = "scale(1.5)";
            balloon.style.opacity = 0;
            setTimeout(() => balloon.remove(), 200);
        });

        document.getElementById("balloons-container").appendChild(balloon);
        setTimeout(() => balloon.remove(), 20000); // Cleanup
    }, 3000);


    /* -------------------------------------------------------------
       SECTION 15: FIREWORKS (CANVAS)
    ------------------------------------------------------------- */
    const canvas = document.getElementById('fireworks-canvas');
    const ctx = canvas.getContext('2d');
    let fireworksActive = false;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor(x, y, color) {
            this.x = x; this.y = y; this.color = color;
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 4 + 1;
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed;
            this.alpha = 1;
            this.decay = Math.random() * 0.02 + 0.01;
        }
        update() {
            this.vy += 0.05; // gravity
            this.x += this.vx;
            this.y += this.vy;
            this.alpha -= this.decay;
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    let particles = [];
    function startFireworks() {
        if(fireworksActive) return;
        fireworksActive = true;
        const colors = ['#ffffff', '#bae6fd', '#2563eb', '#e5e7eb'];
        
        function animate() {
            if(!fireworksActive) return;
            requestAnimationFrame(animate);
            ctx.fillStyle = 'rgba(15, 23, 42, 0.2)'; // trailing effect
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            if (Math.random() < 0.05) {
                const x = Math.random() * canvas.width;
                const y = Math.random() * canvas.height * 0.5;
                const color = colors[Math.floor(Math.random() * colors.length)];
                for (let i = 0; i < 50; i++) particles.push(new Particle(x, y, color));
            }

            particles.forEach((p, index) => {
                p.update();
                p.draw();
                if (p.alpha <= 0) particles.splice(index, 1);
            });
        }
        animate();
    }


    /* -------------------------------------------------------------
       EASTER EGGS
    ------------------------------------------------------------- */
    // 1. Cake Confetti
    document.getElementById("hero-cake").addEventListener("click", (e) => {
        e.stopPropagation();
        createConfetti(30);
    });

    // 2. Double click title -> Floating Hearts
    document.querySelector(".hero-title").addEventListener("dblclick", () => {
        for(let i=0; i<20; i++) {
            setTimeout(() => {
                const h = document.createElement("div");
                h.innerText = "💙";
                h.style.position = "fixed";
                h.style.left = `${Math.random() * 100}vw`;
                h.style.top = "100vh";
                h.style.transition = "all 3s ease-in";
                h.style.zIndex = 9999;
                document.body.appendChild(h);
                setTimeout(() => {
                    h.style.transform = `translateY(-120vh) rotate(${Math.random() * 360}deg)`;
                    h.style.opacity = 0;
                }, 50);
                setTimeout(() => h.remove(), 3000);
            }, i * 100);
        }
    });

    // 3. 'S' Key for Stars
    document.addEventListener("keydown", (e) => {
        if(e.key.toLowerCase() === 's') {
            const star = document.createElement("div");
            star.innerText = "✨";
            star.className = "star-burst";
            star.style.left = `${Math.random() * 100}vw`;
            star.style.top = `${Math.random() * 100}vh`;
            star.style.fontSize = "3rem";
            star.style.transition = "all 1s ease-out";
            document.body.appendChild(star);
            setTimeout(() => { star.style.transform = "scale(2)"; star.style.opacity = 0; }, 50);
            setTimeout(() => star.remove(), 1000);
        }
    });

    // 4. Moon click -> Night Mode
    document.getElementById("moon-icon").addEventListener("click", () => {
        document.body.classList.toggle("night-mode");
    });

    // Confetti Helper
    function createConfetti(amount) {
        const colors = ['#38bdf8', '#ffffff', '#2563eb', '#fdf2f8'];
        for(let i=0; i<amount; i++){
            const conf = document.createElement("div");
            conf.style.position = "fixed";
            conf.style.left = `${Math.random() * 100}vw`;
            conf.style.top = `-10px`;
            conf.style.width = "10px";
            conf.style.height = "10px";
            conf.style.background = colors[Math.floor(Math.random() * colors.length)];
            conf.style.zIndex = 10000;
            conf.style.transition = "all 2s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
            document.body.appendChild(conf);
            setTimeout(() => {
                conf.style.transform = `translate(${Math.random()*200 - 100}px, 100vh) rotate(${Math.random()*720}deg)`;
                conf.style.opacity = 0;
            }, 10);
            setTimeout(() => conf.remove(), 2000);
        }
    }
});
