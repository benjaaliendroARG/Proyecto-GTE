/*==================================
        HEADER DINÁMICO
==================================*/

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 70){

        header.classList.add("scrolled");

    }else{

        header.classList.remove("scrolled");

    }

});


/*==================================
        SCROLL SUAVE
==================================*/

document.querySelectorAll('nav a').forEach(link=>{

    link.addEventListener("click",function(e){

        e.preventDefault();

        const destino=document.querySelector(this.getAttribute("href"));

        if(destino){

            destino.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


/*==================================
      ANIMACIÓN DE APARICIÓN
==================================*/

const elementos=document.querySelectorAll(".hidden");

const observador=new IntersectionObserver((entradas)=>{

    entradas.forEach(entrada=>{

        if(entrada.isIntersecting){

            entrada.target.classList.add("show");

        }

    });

},{

    threshold:.15

});

elementos.forEach(el=>{

    observador.observe(el);

});


/*==================================
      BOTÓN VOLVER ARRIBA
==================================*/

const topButton=document.getElementById("topButton");

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topButton.style.display="flex";

    }else{

        topButton.style.display="none";

    }

});

topButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
/*==================================
      ANIMACIÓN DEL HERO
==================================*/

window.addEventListener("load", () => {

    const hero = document.querySelector(".hero-content");

    hero.style.opacity = "0";
    hero.style.transform = "translateY(40px)";

    setTimeout(() => {

        hero.style.transition = "1s ease";

        hero.style.opacity = "1";
        hero.style.transform = "translateY(0)";

    }, 250);

});


/*==================================
      MENÚ ACTIVO
==================================*/

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;
        const height = section.offsetHeight;

        if (scrollY >= top && scrollY < top + height) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("activo");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("activo");

        }

    });

});


/*==================================
    EFECTO DE LUZ EN TARJETAS
==================================*/

const tarjetas = document.querySelectorAll(".acceso");

tarjetas.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background =
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(25,135,84,.18),
        #ffffff 75%)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "#F8FBFF";

    });

});


/*==================================
    ANIMACIÓN DE LOS ÍCONOS
==================================*/

document.querySelectorAll(".icono").forEach(icono => {

    icono.addEventListener("mouseenter", () => {

        icono.style.transform = "scale(1.15) rotate(8deg)";

    });

    icono.addEventListener("mouseleave", () => {

        icono.style.transform = "scale(1) rotate(0deg)";

    });

});
/*==================================
        PARALLAX HERO
==================================*/

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    let desplazamiento = window.pageYOffset;

    hero.style.backgroundPosition =
        `center ${desplazamiento * 0.35}px`;

});


/*==================================
      EFECTO DINÁMICO TARJETAS
==================================*/

const colores = [

"#0B5ED7",

"#198754"

];

document.querySelectorAll(".acceso").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        const color = colores[Math.floor(Math.random()*colores.length)];

        card.style.boxShadow =
        `0 18px 35px ${color}30`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.boxShadow =
        "0 8px 18px rgba(0,0,0,.08)";

    });

});


/*==================================
        AÑO AUTOMÁTICO
==================================*/

const anio = document.getElementById("anio");

if(anio){

    anio.textContent = new Date().getFullYear();

}


/*==================================
      PRELOAD SUAVE
==================================*/

window.addEventListener("load",()=>{

    document.body.style.opacity="1";

});


/*==================================
        MENSAJE CONSOLA
==================================*/

console.clear();

console.log("%cGrupo Técnico Estudiantil",
"color:#0B5ED7;font-size:24px;font-weight:bold;");

console.log("%cSitio desarrollado por Atlas Studio.",
"color:#198754;font-size:15px;");

console.log("%cProyecto académico - UNR Ciencias Exactas",
"color:#666;font-size:13px;");