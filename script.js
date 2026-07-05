/* ==========================================
   HAPPY BIRTHDAY ANJALI ❤️
   script.js (Part 1)
========================================== */

const loadingScreen = document.getElementById("loadingScreen");
const introSection = document.getElementById("introSection");
const birthdaySection = document.getElementById("birthdaySection");
const reasonSection = document.getElementById("reasonSection");
const letterSection = document.getElementById("letterSection");
const skySection = document.getElementById("skySection");
const finalSection = document.getElementById("finalSection");

const enterBtn = document.getElementById("enterBtn");
const openSurprise = document.getElementById("openSurprise");
const continueBtn = document.getElementById("continueBtn");
const nextLetter = document.getElementById("nextLetter");
const skyBtn = document.getElementById("skyBtn");
const finalBtn = document.getElementById("finalBtn");
const restartBtn = document.getElementById("restartBtn");

const music = document.getElementById("bgMusic");

const typingElement = document.getElementById("typingText");

const message = `

On your special day, I just wanted to take a moment to wish you happiness, success, and all the wonderful things life has to offer.

I truly appreciate your kindness and the way you're always willing to help me whenever I need it.

Your support and positive attitude mean a lot more than you know.

You have a way of making people feel comfortable and bringing good energy wherever you go.

Keep being you.

The world needs more people like you.

May this year bring you endless opportunities, good health, and beautiful moments that stay with you forever.

Enjoy your day to the fullest.

Happy Birthday once again ❤️

`;

let index = 0;

function typeWriter(){

if(index < message.length){

typingElement.innerHTML += message.charAt(index);

index++;

setTimeout(typeWriter,35);

}

}

function hideAll(){

introSection.classList.add("hidden");

birthdaySection.classList.add("hidden");

reasonSection.classList.add("hidden");

letterSection.classList.add("hidden");

skySection.classList.add("hidden");

finalSection.classList.add("hidden");

}

enterBtn.onclick=()=>{

loadingScreen.style.display="none";

introSection.classList.remove("hidden");

music.play().catch(()=>{});

}

openSurprise.onclick=()=>{

hideAll();

birthdaySection.classList.remove("hidden");

typingElement.innerHTML="";

index=0;

typeWriter();

launchConfetti();

}

continueBtn.onclick=()=>{

hideAll();

reasonSection.classList.remove("hidden");

}

nextLetter.onclick=()=>{

hideAll();

letterSection.classList.remove("hidden");

}

skyBtn.onclick=()=>{

hideAll();

skySection.classList.remove("hidden");

}

finalBtn.onclick=()=>{

hideAll();

finalSection.classList.remove("hidden");

launchConfetti();

startFireworks();

}

restartBtn.onclick=()=>{

location.reload();

};

/* Floating Hearts */

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML=["❤️","💖","💜","✨"][Math.floor(Math.random()*4)];

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*25)+"px";

heart.style.animationDuration=(5+Math.random()*4)+"s";

document.getElementById("heartContainer").appendChild(heart);

setTimeout(()=>heart.remove(),9000);

}

setInterval(createHeart,500);

/* Floating Particles */

function createParticle(){

const p=document.createElement("div");

p.className="particle";

p.style.left=Math.random()*100+"vw";

p.style.animationDuration=(6+Math.random()*8)+"s";

document.getElementById("particleContainer").appendChild(p);

setTimeout(()=>p.remove(),14000);

}

setInterval(createParticle,300);

/* Balloons */

function createBalloon(){

const balloon=document.createElement("div");

const colors=["pink","blue","purple"];

balloon.className="balloon "+colors[Math.floor(Math.random()*colors.length)];

balloon.style.left=Math.random()*100+"vw";

balloon.style.animationDuration=(10+Math.random()*6)+"s";

document.body.appendChild(balloon);

setTimeout(()=>balloon.remove(),17000);

}

setInterval(createBalloon,2500);
/* ==========================================
   script.js (Part 2 - Final)
========================================== */

/* 🎊 Confetti */

function launchConfetti() {

    if (typeof confetti !== "function") return;

    const duration = 5000;
    const end = Date.now() + duration;

    (function frame() {

        confetti({
            particleCount: 4,
            angle: 60,
            spread: 70,
            origin: { x: 0 }
        });

        confetti({
            particleCount: 4,
            angle: 120,
            spread: 70,
            origin: { x: 1 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }

    })();

}

/* 🎆 Fireworks */

function startFireworks() {

    if (typeof confetti !== "function") return;

    setInterval(() => {

        confetti({

            particleCount: 120,

            spread: 360,

            startVelocity: 45,

            origin: {

                x: Math.random(),

                y: Math.random() * 0.6

            }

        });

    }, 1800);

}

/* ✨ Cursor Glow */

const cursor = document.createElement("div");

cursor.className = "cursor-glow";

document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});

/* 🌟 Extra Sparkling Stars */

function createSpark() {

    const star = document.createElement("div");

    star.className = "starSpark";

    star.style.left = Math.random() * window.innerWidth + "px";

    star.style.top = Math.random() * window.innerHeight + "px";

    star.style.animationDuration = (1 + Math.random() * 3) + "s";

    document.body.appendChild(star);

    setTimeout(() => {

        star.remove();

    }, 4000);

}

setInterval(createSpark, 350);

/* 💜 Floating Glow Circles */

["glow1", "glow2", "glow3"].forEach(cls => {

    const glow = document.createElement("div");

    glow.className = "glowCircle " + cls;

    document.body.appendChild(glow);

});

/* 🎈 Welcome Animation */

window.onload = () => {

    document.body.classList.add("fadeIn");

};

/* ⌨️ Secret Keys */

let secret = "";

document.addEventListener("keydown", (e) => {

    secret += e.key.toLowerCase();

    if (secret.length > 20) {

        secret = secret.slice(-20);

    }

    // Press H
    if (e.key.toLowerCase() === "h") {

        alert("😊 Hope you're smiling!");

    }

    // Press A
    if (e.key.toLowerCase() === "a") {

        launchConfetti();

    }

});

/* 🌠 Random Shooting Stars */

function createShootingStar() {

    const star = document.createElement("div");

    star.style.position = "fixed";

    star.style.width = "180px";

    star.style.height = "2px";

    star.style.background = "linear-gradient(to right,#fff,transparent)";

    star.style.left = "-200px";

    star.style.top = Math.random() * 40 + "%";

    star.style.transform = "rotate(-25deg)";

    star.style.boxShadow = "0 0 15px white";

    star.style.pointerEvents = "none";

    star.style.zIndex = "999";

    document.body.appendChild(star);

    star.animate([

        {

            transform: "translateX(0) translateY(0) rotate(-25deg)",

            opacity: 1

        },

        {

            transform: "translateX(1700px) translateY(700px) rotate(-25deg)",

            opacity: 0

        }

    ], {

        duration: 2000,

        easing: "linear"

    });

    setTimeout(() => {

        star.remove();

    }, 2000);

}

setInterval(createShootingStar, 7000);

/* ❤️ Click Anywhere */

document.addEventListener("click", (e) => {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";

    heart.style.left = e.clientX + "px";

    heart.style.top = e.clientY + "px";

    heart.style.fontSize = "24px";

    heart.style.pointerEvents = "none";

    heart.style.transition = "1s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.style.transform = "translateY(-120px) scale(2)";

        heart.style.opacity = "0";

    }, 10);

    setTimeout(() => {

        heart.remove();

    }, 1000);

});

/* 🌌 Console Surprise */

console.log("%c🎂 Happy Birthday Anjali ❤️", "font-size:22px;color:#ff66cc;font-weight:bold;");
console.log("%cMade with ❤️ especially for you.", "font-size:16px;color:#00d4ff;");
