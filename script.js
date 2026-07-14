alert("Script funcionando");

/*=========================================================
    A SKY MADE FOR SABRINA
    script.js
=========================================================*/

"use strict";

/*=========================================================
                    SELECTORES
=========================================================*/

const preloader = document.getElementById("preloader");

const cursorGlow = document.getElementById("cursorGlow");

const menuButton = document.getElementById("menuButton");

const navLinks = document.querySelector(".nav-links");

const navigationItems = document.querySelectorAll(".nav-links a");

const header = document.getElementById("header");

const backToTop = document.getElementById("backToTop");

const startJourney = document.getElementById("startJourney");

const playMusicHero = document.getElementById("playMusic");

const audio = document.getElementById("backgroundMusic");

const playSong = document.getElementById("playSong");

const pauseSong = document.getElementById("pauseSong");

const restartSong = document.getElementById("restartSong");

const progressBar = document.getElementById("progressBar");

const days = document.getElementById("days");

const hours = document.getElementById("hours");

const minutes = document.getElementById("minutes");

const seconds = document.getElementById("seconds");

const meteorContainer = document.getElementById("meteorContainer");

const flowerContainer = document.getElementById("flowerContainer");

const floatingSparkles = document.getElementById("floatingSparkles");

const floatingHearts = document.getElementById("floatingHearts");

const floatingPetals = document.getElementById("floatingPetals");

const notificationContainer = document.getElementById("notificationContainer");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const closeLightbox = document.getElementById("closeLightbox");

const previousImage = document.getElementById("previousImage");

const nextImage = document.getElementById("nextImage");

const galleryImages = document.querySelectorAll(".gallery-item img");

/*=========================================================
                VARIABLES
=========================================================*/

let currentImage = 0;

let isPlaying = false;

/*=========================================================
                PRELOADER
=========================================================*/

window.addEventListener("load", () => {

    setTimeout(() => {

        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";

        setTimeout(() => {

            preloader.style.display = "none";

        }, 800);

    }, 1800);

});

/*=========================================================
                CURSOR GLOW
=========================================================*/

document.addEventListener("mousemove", (event) => {

    cursorGlow.style.left = `${event.clientX}px`;

    cursorGlow.style.top = `${event.clientY}px`;

});

/*=========================================================
                NAVBAR
=========================================================*/

menuButton.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

/*=========================================================
                HEADER
=========================================================*/

window.addEventListener("scroll", () => {

    if(window.scrollY > 40){

        header.style.background = "rgba(5,8,22,.85)";

        header.style.backdropFilter = "blur(18px)";

    }else{

        header.style.background = "rgba(5,8,22,.45)";

    }

});

/*=========================================================
                BOTÓN SUBIR
=========================================================*/

window.addEventListener("scroll", () => {

    if(window.scrollY > 600){

        backToTop.classList.add("show");

    }else{

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/*=========================================================
                BOTÓN COMENZAR
=========================================================*/

startJourney.addEventListener("click", () => {

    document.getElementById("story").scrollIntoView({

        behavior:"smooth"

    });

});

/*=========================================================
                    REPRODUCTOR DE MÚSICA
=========================================================*/

function playAudio(){

    audio.play();

    isPlaying = true;

}

function pauseAudio(){

    audio.pause();

    isPlaying = false;

}

function restartAudio(){

    audio.currentTime = 0;

    audio.play();

    isPlaying = true;

}

playMusicHero.addEventListener("click", playAudio);

playSong.addEventListener("click", playAudio);

pauseSong.addEventListener("click", pauseAudio);

restartSong.addEventListener("click", restartAudio);

/*=========================================================
                BARRA DE PROGRESO
=========================================================*/

audio.addEventListener("timeupdate", () => {

    if(audio.duration){

        const progress =

            (audio.currentTime / audio.duration) * 100;

        progressBar.style.width = `${progress}%`;

    }

});

/*=========================================================
                    LIGHTBOX
=========================================================*/

const galleryArray = [...galleryImages];

function openLightbox(index){

    currentImage = index;

    lightbox.classList.add("active");

    lightboxImage.src = galleryArray[index].src;

}

galleryArray.forEach((image,index)=>{

    image.addEventListener("click",()=>{

        openLightbox(index);

    });

});

function previousPhoto(){

    currentImage--;

    if(currentImage < 0){

        currentImage = galleryArray.length-1;

    }

    lightboxImage.src = galleryArray[currentImage].src;

}

function nextPhoto(){

    currentImage++;

    if(currentImage >= galleryArray.length){

        currentImage = 0;

    }

    lightboxImage.src = galleryArray[currentImage].src;

}

previousImage.addEventListener("click", previousPhoto);

nextImage.addEventListener("click", nextPhoto);

closeLightbox.addEventListener("click",()=>{

    lightbox.classList.remove("active");

});

/*=========================================================
                CERRAR AL HACER CLICK
=========================================================*/

lightbox.addEventListener("click",(event)=>{

    if(event.target === lightbox){

        lightbox.classList.remove("active");

    }

});

/*=========================================================
                    TECLADO
=========================================================*/

document.addEventListener("keydown",(event)=>{

    if(!lightbox.classList.contains("active")) return;

    if(event.key==="ArrowLeft"){

        previousPhoto();

    }

    if(event.key==="ArrowRight"){

        nextPhoto();

    }

    if(event.key==="Escape"){

        lightbox.classList.remove("active");

    }

});

/*=========================================================
                AUTOPLAY INTELIGENTE
=========================================================*/

document.addEventListener("click",()=>{

    if(!isPlaying){

        audio.play().catch(()=>{});

        isPlaying = true;

    }

},{once:true});

/*=========================================================
                CUENTA REGRESIVA
=========================================================*/

/*
    IMPORTANTE:
    Cambia la fecha por el cumpleaños real de Sabrina.
    Formato: Año-Mes-Día
*/

const birthday = new Date("2026-07-14T00:00:00");

function updateCountdown(){

    const now = new Date();

    const difference = birthday - now;

    if(difference <= 0){

        days.textContent = "00";
        hours.textContent = "00";
        minutes.textContent = "00";
        seconds.textContent = "00";

        return;

    }

    const totalSeconds = Math.floor(difference / 1000);

    const totalMinutes = Math.floor(totalSeconds / 60);

    const totalHours = Math.floor(totalMinutes / 60);

    const totalDays = Math.floor(totalHours / 24);

    days.textContent = String(totalDays).padStart(2,"0");

    hours.textContent = String(totalHours % 24).padStart(2,"0");

    minutes.textContent = String(totalMinutes % 60).padStart(2,"0");

    seconds.textContent = String(totalSeconds % 60).padStart(2,"0");

}

updateCountdown();

setInterval(updateCountdown,1000);

/*=========================================================
                METEOROS
=========================================================*/

function createMeteor(){

    const meteor = document.createElement("span");

    meteor.className = "meteor";

    meteor.style.left = `${Math.random()*100}%`;

    meteor.style.top = `${Math.random()*40}%`;

    meteor.style.animationDuration = `${2 + Math.random()*2}s`;

    meteorContainer.appendChild(meteor);

    setTimeout(()=>{

        meteor.remove();

    },4000);

}

setInterval(createMeteor,2200);

/*=========================================================
                DESTELLOS
=========================================================*/

function createSparkle(){

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.style.left = `${Math.random()*100}%`;

    sparkle.style.top = `${Math.random()*100}%`;

    sparkle.style.animationDuration = `${2+Math.random()*3}s`;

    floatingSparkles.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.remove();

    },5000);

}

setInterval(createSparkle,500);

/*=========================================================
                CORAZONES
=========================================================*/

function createHeart(){

    const heart = document.createElement("i");

    heart.className = "fa-solid fa-heart";

    heart.style.position = "absolute";

    heart.style.left = `${Math.random()*100}%`;

    heart.style.bottom = "-30px";

    heart.style.color = "#ff82b8";

    heart.style.opacity = ".8";

    heart.style.fontSize = `${14 + Math.random()*20}px`;

    heart.style.animation = `heartFloat ${5 + Math.random()*4}s linear`;

    floatingHearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

}

setInterval(createHeart,900);

/*=========================================================
                TULIPANES
=========================================================*/

const tulips = [

    "🌷",
    "🌷",
    "💜",
    "🌸"

];

function createPetal(){

    const petal = document.createElement("span");

    petal.textContent = tulips[
        Math.floor(Math.random()*tulips.length)
    ];

    petal.style.position = "absolute";

    petal.style.left = `${Math.random()*100}%`;

    petal.style.top = "-40px";

    petal.style.fontSize = `${20 + Math.random()*14}px`;

    petal.style.animation =
        `petalFall ${8 + Math.random()*5}s linear`;

    floatingPetals.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },14000);

}

setInterval(createPetal,1500);

/*=========================================================
                ANIMACIONES AL HACER SCROLL
=========================================================*/

const animatedElements = document.querySelectorAll(
    ".timeline-card, .gallery-item, .letter-paper, .music-card, .time-box, .final-content"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            entry.target.style.transition = "all .8s ease";

        }

    });

},{
    threshold:0.15
});

animatedElements.forEach(element=>{

    element.style.opacity="0";

    element.style.transform="translateY(60px)";

    observer.observe(element);

});

/*=========================================================
                PARALLAX SUAVE
=========================================================*/

document.addEventListener("mousemove",(event)=>{

    const x = (event.clientX / window.innerWidth - 0.5) * 20;
    const y = (event.clientY / window.innerHeight - 0.5) * 20;

    const moon = document.querySelector(".moon");

    if(moon){

        moon.style.transform =
            `translate(${x}px, ${y}px)`;

    }

});

/*=========================================================
                NOTIFICACIÓN
=========================================================*/

function showNotification(message){

    if(!notificationContainer) return;

    const notification = document.createElement("div");

    notification.textContent = message;

    notification.style.position = "fixed";
    notification.style.top = "100px";
    notification.style.left = "50%";
    notification.style.transform = "translateX(-50%)";
    notification.style.padding = "14px 22px";
    notification.style.borderRadius = "999px";
    notification.style.background = "rgba(255,255,255,.12)";
    notification.style.backdropFilter = "blur(14px)";
    notification.style.color = "#fff";
    notification.style.zIndex = "99999";
    notification.style.opacity = "0";
    notification.style.transition = ".35s";

    notificationContainer.appendChild(notification);

    requestAnimationFrame(()=>{

        notification.style.opacity = "1";

    });

    setTimeout(()=>{

        notification.style.opacity = "0";

        setTimeout(()=>{

            notification.remove();

        },350);

    },2500);

}

/*=========================================================
                MENSAJES
=========================================================*/

playSong.addEventListener("click",()=>{

    showNotification("🎵 La música comenzó a sonar.");

});

pauseSong.addEventListener("click",()=>{

    showNotification("⏸ Música en pausa.");

});

restartSong.addEventListener("click",()=>{

    showNotification("🔄 Canción reiniciada.");

});

/*=========================================================
                EFECTO ESTRELLAS
=========================================================*/

const stars = document.getElementById("stars");
const stars2 = document.getElementById("stars2");
const stars3 = document.getElementById("stars3");

window.addEventListener("scroll",()=>{

    const offset = window.scrollY;

    if(stars){

        stars.style.transform =
            `translateY(${offset*0.08}px)`;

    }

    if(stars2){

        stars2.style.transform =
            `translateY(${offset*0.15}px)`;

    }

    if(stars3){

        stars3.style.transform =
            `translateY(${offset*0.22}px)`;

    }

});

/*=========================================================
                INICIALIZACIÓN
=========================================================*/

console.clear();

console.log("%cA Sky Made For Sabrina",
    "font-size:24px;font-weight:bold;color:#ff82b8;");

console.log("%cProyecto cargado correctamente ❤️",
    "font-size:14px;color:#ffffff;");

showNotification("✨ Bienvenida a tu cielo, Sabrina.");

/*=========================================================
                FIN DEL ARCHIVO
=========================================================*/

/*=========================================================
            SCRIPT.JS - PULIDO PROFESIONAL (PARTE 1)
=========================================================*/

/*-------------------------
    Efecto Ripple Botones
--------------------------*/

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", function(event){

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        const size = Math.max(rect.width, rect.height);

        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;

        ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 700);

    });

});

/*-------------------------
    Scroll Progress
--------------------------*/

const progressLine = document.createElement("div");

progressLine.id = "scrollProgress";

document.body.appendChild(progressLine);

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const percent = (scrollTop / scrollHeight) * 100;

    progressLine.style.width = percent + "%";

});

/*-------------------------
    Hero Parallax
--------------------------*/

const hero = document.querySelector(".hero");

window.addEventListener("mousemove", (event)=>{

    if(!hero) return;

    const moveX = (event.clientX / window.innerWidth - .5) * 15;
    const moveY = (event.clientY / window.innerHeight - .5) * 15;

    hero.style.backgroundPosition =
        `${50 + moveX}% ${50 + moveY}%`;

});

/*-------------------------
    Mostrar sección activa
--------------------------*/

const sections = document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const top = section.offsetTop - 180;

        if(window.scrollY >= top){

            current = section.id;

        }

    });

    navigationItems.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#" + current){

            link.classList.add("active");

        }

    });

});

/*-------------------------
    Animación de la luna
--------------------------*/

const moon = document.querySelector(".moon");

if(moon){

    let angle = 0;

    setInterval(()=>{

        angle += 0.002;

        moon.style.transform = `
            translate(
                ${Math.cos(angle)*8}px,
                ${Math.sin(angle)*8}px
            )
        `;

    },16);

}

/*-------------------------
    Ocultar Navbar al bajar
--------------------------*/

let lastScroll = 0;

window.addEventListener("scroll",()=>{

    const current = window.pageYOffset;

    if(current > lastScroll && current > 200){

        header.style.transform = "translateY(-100%)";

    }else{

        header.style.transform = "translateY(0)";

    }

    lastScroll = current;

});

/*-------------------------
    Fade de música
--------------------------*/

function fadeInMusic(){

    audio.volume = 0;

    audio.play();

    let volume = 0;

    const interval = setInterval(()=>{

        volume += 0.05;

        if(volume >= 1){

            volume = 1;

            clearInterval(interval);

        }

        audio.volume = volume;

    },120);

}

playMusicHero.addEventListener("click", fadeInMusic);

/*-------------------------
    Mensaje de bienvenida
--------------------------*/

setTimeout(()=>{

    showNotification(
        "🌙 Bienvenida a un cielo creado especialmente para ti."
    );

},2500);

/*=========================================================
                FIN DEL PULIDO 1
=========================================================*/