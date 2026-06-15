// Funcionalidad del Carrusel Automático
const images = document.querySelectorAll('.carousel-slide img');
const dotsContainer = document.querySelector('.carousel-dots');
let currentIndex = 0;

function showNextImage() {
    images[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % images.length;
    images[currentIndex].classList.add('active');
}

// Cambiar imagen cada 4 segundos
setInterval(showNextImage, 4000);

// Funcionalidad de FAQ Interactivo (Acordeón)
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const content = header.nextElementSibling;
        const icon = header.querySelector('i');
        
        // Cerrar otros abiertos
        document.querySelectorAll('.accordion-content').forEach(item => {
            if (item !== content) {
                item.style.maxHeight = null;
                item.previousElementSibling.querySelector('i').style.transform = 'rotate(0deg)';
            }
        });

        // Alternar el actual
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
            icon.style.transform = 'rotate(0deg)';
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
            icon.style.transform = 'rotate(180deg)';
        }
    });
});

// Animación de entrada suave al hacer scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Lógica de los Contadores Animados
const iniciarContadores = () => {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    counters.forEach(counter => {
        const animate = () => {
            const target = +counter.getAttribute('data-target');
            const data = +counter.innerText;
            const increment = target / speed;

            if (data < target) {
                counter.innerText = Math.ceil(data + increment);
                setTimeout(animate, 20);
            } else {
                counter.innerText = target;
            }
        };
        animate();
    });
};

// Iniciar cuando el usuario llegue a esa sección o al cargar
window.addEventListener('load', iniciarContadores);


/* --- AL FINAL DEL ARCHIVO --- */

// 1. Inicializamos el mapa en el contenedor 'map'
const map = L.map('map').setView([20, -10], 2); 

// 2. Cargamos el diseño oscuro del mapa
L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; CartoDB'
}).addTo(map);

// 3. Tus puntos de interés (Gran Barrera, Galápagos, etc.)
const marineSpots = [
    { name: "Gran Barrera de Coral", coords: [-18.2871, 147.6992], desc: "El mayor arrecife del mundo." },
    // ... los demás puntos que ya tienes ...
];

// 4. Dibujamos los círculos en el mapa
marineSpots.forEach(spot => {
    L.circleMarker(spot.coords, {
        radius: 8,
        fillColor: "#64ffda", // Turquesa del sitio
        color: "#0077b6",
        fillOpacity: 0.8
    }).addTo(map).bindPopup(`<b>${spot.name}</b><br>${spot.desc}`);
});
function abrirModal(titulo, texto) {
  document.getElementById("modal").style.display = "block";
  document.getElementById("modal-titulo").innerText = titulo;
  document.getElementById("modal-texto").innerText = texto;
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}

// Cerrar si se da click fuera
window.onclick = function(event) {
  let modal = document.getElementById("modal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

function abrirModal(titulo, texto) {
  document.getElementById("modal").style.display = "block";
  document.getElementById("modal-titulo").innerText = titulo;
  document.getElementById("modal-texto").innerText = texto;
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}

window.onclick = function(event) {
  let modal = document.getElementById("modal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
function abrirModal(titulo, texto) {
  document.getElementById("modal").style.display = "block";
  document.getElementById("modal-titulo").textContent = titulo;
  document.getElementById("modal-texto").textContent = texto;
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}

window.onclick = function(event) {
  let modal = document.getElementById("modal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
}


function abrirModal(boton) {
  let card = boton.parentElement;

  let titulo = card.querySelector("h2").textContent;
  let texto = card.querySelector(".extra").textContent;

  document.getElementById("modal").style.display = "block";
  document.getElementById("modal-titulo").textContent = titulo;
  document.getElementById("modal-texto").textContent = texto;
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}

window.onclick = function(event) {
  let modal = document.getElementById("modal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

function abrirModal(titulo, texto) {
  document.getElementById("modal").style.display = "block";
  document.getElementById("modal-titulo").textContent = titulo;
  document.getElementById("modal-texto").textContent = texto;
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}

window.onclick = function(event) {
  let modal = document.getElementById("modal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
let index = 0;
mostrarSlide(index);

function cambiarSlide(direccion) {
  mostrarSlide(index += direccion);
}

function mostrarSlide(n) {
  let slides = document.getElementsByClassName("slide");

  if (n >= slides.length) index = 0;
  if (n < 0) index = slides.length - 1;

  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
  }

  slides[index].classList.add("active");
}
setInterval(() => {
  cambiarSlide(1);
}, 3000); // cambia cada 3 segundos


