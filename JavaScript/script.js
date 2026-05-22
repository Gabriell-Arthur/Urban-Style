/* ========================= */
/* MENU MOBILE */
/* ========================= */

const hamburger =
document.getElementById('hamburger');

const navLinks =
document.getElementById('navLinks');

hamburger.addEventListener(
'click',
() => {

  navLinks.classList.toggle(
  'active'
  );

});

/* FECHAR MENU AO CLICAR */

document
.querySelectorAll('.nav-links a')
.forEach((link) => {

  link.addEventListener(
  'click',
  () => {

    navLinks.classList.remove(
    'active'
    );

  });

});

/* ========================= */
/* HEADER EFEITO */
/* ========================= */

window.addEventListener(
'scroll',
() => {

  const header =
  document.getElementById(
  'header'
  );

  if(window.scrollY > 50){

    header.style.background =
    'rgba(10,10,10,.95)';

    header.style.boxShadow =
    '0 10px 30px rgba(0,0,0,.4)';

  }

  else{

    header.style.background =
    'rgba(10,10,10,.6)';

    header.style.boxShadow =
    'none';
  }

});

/* ========================= */
/* LOADER */
/* ========================= */

const loader =
document.querySelector('.loader');

window.addEventListener(
'load',
() => {

  setTimeout(() => {

    loader.classList.add(
    'hide'
    );

  },2500);

});

/* ========================= */
/* CURSOR */
/* ========================= */

const cursor =
document.querySelector('.cursor');

const follower =
document.querySelector(
'.cursor-follower'
);

window.addEventListener(
'mousemove',
(e) => {

  cursor.style.left =
  e.clientX + 'px';

  cursor.style.top =
  e.clientY + 'px';

  follower.style.left =
  e.clientX + 'px';

  follower.style.top =
  e.clientY + 'px';

});

/* HOVER CURSOR */

const hoverItems =
document.querySelectorAll(
'a, button, .collection-card, .feature'
);

hoverItems.forEach((item) => {

  item.addEventListener(
  'mouseenter',
  () => {

    cursor.style.transform =
    'translate(-50%, -50%) scale(1.8)';

    cursor.style.background =
    'rgba(214,179,106,.15)';

  });

  item.addEventListener(
  'mouseleave',
  () => {

    cursor.style.transform =
    'translate(-50%, -50%) scale(1)';

    cursor.style.background =
    'transparent';

  });

});

/* ========================= */
/* HERO PARALLAX */
/* ========================= */

window.addEventListener(
'mousemove',
(e) => {

  const glow =
  document.querySelector(
  '.image-glow'
  );

  const x =
  (window.innerWidth - e.pageX * 2)
  / 90;

  const y =
  (window.innerHeight - e.pageY * 2)
  / 90;

  glow.style.transform =
  `
translate(${x}px, ${y}px)
  `;

});

/* ========================= */
/* REVEAL SCROLL */
/* ========================= */

const revealElements =
document.querySelectorAll(

'.hero-content, .hero-image, .collection-card, .drops-left, .drops-right, .about-image, .about-content, .contact-box'

);

function revealOnScroll(){

  const trigger =
  window.innerHeight * 0.85;

  revealElements.forEach(
  (element,index) => {

    const top =
    element.getBoundingClientRect().top;

    if(top < trigger){

      element.style.opacity = '1';

      element.style.transform =
      'translateY(0)';

      element.style.transition =
      `
all .9s ease
${index * 0.08}s
      `;
    }

  });

}

/* ESTADO INICIAL */

revealElements.forEach(
(element) => {

  element.style.opacity = '0';

  element.style.transform =
  'translateY(80px)';

});

window.addEventListener(
'scroll',
revealOnScroll
);

revealOnScroll();

/* ========================= */
/* EFEITO 3D NOS CARDS */
/* ========================= */

const cards =
document.querySelectorAll(
'.collection-card'
);

cards.forEach((card) => {

  card.addEventListener(
  'mousemove',
  (e) => {

    const rect =
    card.getBoundingClientRect();

    const x =
    e.clientX - rect.left;

    const y =
    e.clientY - rect.top;

    const centerX =
    rect.width / 2;

    const centerY =
    rect.height / 2;

    const rotateX =
    ((y - centerY) / 18);

    const rotateY =
    ((centerX - x) / 18);

    card.style.transform =
    `
perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)
    `;

  });

  card.addEventListener(
  'mouseleave',
  () => {

    card.style.transform =
    `
perspective(1000px)
rotateX(0)
rotateY(0)
translateY(0)
    `;

  });

});

/* ========================= */
/* SCROLL TOP */
/* ========================= */

const scrollBtn =
document.querySelector(
'.scroll-top'
);

window.addEventListener(
'scroll',
() => {

  if(window.scrollY > 500){

    scrollBtn.classList.add(
    'show'
    );

  }

  else{

    scrollBtn.classList.remove(
    'show'
    );

  }

});

/* CLICK */

scrollBtn.addEventListener(
'click',
() => {

  window.scrollTo({

    top:0,

    behavior:'smooth'

  });

});

/* ========================= */
/* TEXTO DIGITANDO */
/* ========================= */

const heroMini =
document.querySelector(
'.hero-mini'
);

const text =
'NEW DROP 2026';

heroMini.innerHTML = '';

let index = 0;

function typingEffect(){

  if(index < text.length){

    heroMini.innerHTML +=
    text.charAt(index);

    index++;

    setTimeout(
    typingEffect,
    120
    );

  }

}

typingEffect();

/* ========================= */
/* BOTÃO FORM */
/* ========================= */

const form =
document.querySelector(
'.contact-form'
);

form.addEventListener(
'submit',
(e) => {

  e.preventDefault();

  const button =
  form.querySelector('button');

  button.innerHTML =
  'ENVIADO 🔥';

  button.style.background =
  '#fff';

});

/* ========================= */
/* EFEITO NAS IMAGENS */
/* ========================= */

const images =
document.querySelectorAll(
'.collection-image img'
);

images.forEach((img) => {

  img.addEventListener(
  'mousemove',
  (e) => {

    const rect =
    img.getBoundingClientRect();

    const x =
    ((e.clientX - rect.left)
    / rect.width) * 100;

    const y =
    ((e.clientY - rect.top)
    / rect.height) * 100;

    img.style.transformOrigin =
    `${x}% ${y}%`;

  });

});

/* ========================= */
/* MARQUEE PAUSE */
/* ========================= */

const marquee =
document.querySelector(
'.marquee-content'
);

marquee.addEventListener(
'mouseenter',
() => {

  marquee.style.animationPlayState =
  'paused';

});

marquee.addEventListener(
'mouseleave',
() => {

  marquee.style.animationPlayState =
  'running';

});

/* ========================= */
/* PARTÍCULAS */
/* ========================= */

for(let i = 0; i < 18; i++){

  const particle =
  document.createElement('span');

  particle.classList.add(
  'particle'
  );

  document.body.appendChild(
  particle
  );

  particle.style.left =
  Math.random() * 100 + 'vw';

  particle.style.animationDuration =
  5 + Math.random() * 10 + 's';

  particle.style.animationDelay =
  Math.random() * 5 + 's';

}

/* ========================= */
/* SOM PARALLAX */
/* ========================= */

window.addEventListener(
'scroll',
() => {

  const scroll =
  window.scrollY;

  const heroImage =
  document.querySelector(
  '.hero-image img'
  );

  heroImage.style.transform =
  `
translateY(${scroll * 0.08}px)
  `;

});