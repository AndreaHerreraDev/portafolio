// 1. EFECTO MÁQUINA DE ESCRIBIR
const textElement = document.querySelector('.typewriter');
// Palabras que irán cambiando
const words = ["Análisis y Desarrollo de Software", "Desarrollo Backend", "Calidad de Software (QA)"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        // Borrando letras
        textElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        // Escribiendo letras
        textElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    // Velocidad de escritura/borrado
    let typeSpeed = isDeleting ? 50 : 100;

    // Si terminó de escribir la palabra completa
    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // Pausa larga al mostrar la palabra
        isDeleting = true;
    } 
    // Si terminó de borrar la palabra
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length; // Pasa a la siguiente palabra
        typeSpeed = 500; // Pausa antes de empezar a escribir
    }

    setTimeout(type, typeSpeed);
}

// Iniciar efecto al cargar
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(type, 1000);
});

// 2. ANIMACIONES AL HACER SCROLL (Intersection Observer)
// Selecciona todos los elementos con la clase .reveal
const revealElements = document.querySelectorAll('.reveal');

// Configura el observador
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // Si el elemento entra en la pantalla
        if (entry.isIntersecting) {
            entry.target.classList.add('active'); // Agrega clase para animar
            observer.unobserve(entry.target); // Deja de observarlo
        }
    });
}, {
    root: null,
    threshold: 0.15 // Se activa cuando el 15% del elemento es visible
});

// Aplica el observador a cada elemento
revealElements.forEach(el => {
    revealObserver.observe(el);
});

// 3. NAVBAR ACTIVA AL HACER SCROLL
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Calcula en qué sección estamos
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    // Resalta el link correspondiente en el menú
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});