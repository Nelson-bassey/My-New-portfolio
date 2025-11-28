/*======== toggle navbar icon ========= */

let menuIcon = document.querySelector ('#menu-icon');
let navBar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navBar.classList.toggle('active');
};


/* ========= scroll section active link ========= */
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*= ' + id + ']').classList.add('active');
            });
        };
    });
    /* ========== sticky navbar ========== */
    let header = document.querySelector('header');

    header.classList.toggle('sticky', window.scrollY > 100);

    /* ========== remove toggle and navbar when click navbar link  (scroll) ========== */
    menuIcon.classList.remove('bx-x');
    navBar.classList.remove('active');
};

/* ========== scroll reveal  ========== */
ScrollReveal({
    reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.services-container, .portfolio-box, .contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img, .social-media', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content, .multiple-text, .home-img', { origin: 'right' });


document.addEventListener("DOMContentLoaded", function () {
    const texts = ["Frontend Developer", "Graphic Designer", "Freelancer", "Youtuber", "Blogger"];
    let count = 0;
    let index = 0;
    let currentText = "";
    let letter = "";
    const target = document.querySelector(".multiple-text");

    function type() {
        if (count === texts.length) {
            count = 0;    // start over when finished
        }

        currentText = texts[count];
        letter = currentText.slice(0, ++index);

        target.textContent = letter;

        if (letter.length === currentText.length) {
            count++;
            index = 0;
            setTimeout(type, 1000);    // wait before typing next word
        } else {
            setTimeout(type, 200);    // typing speed
        }
    }

    type();
});