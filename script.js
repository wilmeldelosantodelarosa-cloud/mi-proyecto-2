// script.js

document.addEventListener('DOMContentLoaded', function() {
    
    // --- Lógica del Modo Oscuro/Claro ---
    const themeSwitch = document.getElementById('theme-switch');
    const currentTheme = localStorage.getItem('theme');

    // Aplicar tema guardado al cargar la página
    if (currentTheme) {
        document.body.classList.add(currentTheme);
        if (currentTheme === 'dark-mode') {
            themeSwitch.checked = true;
        }
    }

    // Evento para cambiar el tema
    themeSwitch.addEventListener('change', function() {
        if (this.checked) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light-mode'); // Guardamos 'light-mode' para consistencia
        }
    });

    // --- Activar Scrollspy de Bootstrap ---
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            offset: 74,
        });
    };

    // --- Colapsar menú responsivo al hacer clic en un enlace ---
    const navLinks = document.querySelectorAll('.nav-link');
    const menuToggle = document.getElementById('navbarResponsive');
    const bsCollapse = new bootstrap.Collapse(menuToggle, {toggle: false});
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            if (menuToggle.classList.contains('show')) {
                bsCollapse.toggle();
            }
        });
    });

    // --- Validación del Formulario de Contacto ---
    const contactForm = document.getElementById('contactForm');
    const emailModal = new bootstrap.Modal(document.getElementById('emailModal'));

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        event.stopPropagation();

        if (contactForm.checkValidity()) {
            // Simulación de envío de correo
            emailModal.show();
            contactForm.reset();
            contactForm.classList.remove('was-validated');
        } else {
            contactForm.classList.add('was-validated');
        }
    }, false);

    // --- Generación Dinámica del Carrusel de Testimonios ---
    const testimonials = [
        { name: "Carlos Pérez", text: "¡Excelente servicio! Me sentí muy cómodo y el resultado fue increíble. 😁", stars: 5, gender: "men", id: 21 },
        { name: "Ana Martínez", text: "El equipo es muy profesional y amable. Recomiendo la clínica al 100%. 👍", stars: 5, gender: "women", id: 22 },
        { name: "Juan Rodríguez", text: "Mi tratamiento de ortodoncia fue un éxito. ¡Gracias Dra. Gómez! 🦷", stars: 5, gender: "men", id: 23 },
        { name: "Laura Sánchez", text: "La limpieza bucal fue muy completa. Se nota la dedicación. ✨", stars: 5, gender: "women", id: 24 },
        { name: "Miguel González", text: "Tenía miedo de ir al dentista, pero aquí me hicieron sentir seguro. 😊", stars: 5, gender: "men", id: 25 },
        { name: "Sofía Hernández", text: "Modernas instalaciones y tecnología de punta. Muy satisfecho. 💯", stars: 5, gender: "women", id: 26 },
        { name: "Diego Fernández", text: "Resolvieron mi emergencia dental de forma rápida y eficaz. ¡Gracias! 🙏", stars:5, gender: "men", id: 27 },
        { name: "Valentina López", text: "El Dr. Guillermo es un genio con los brackets. Mi sonrisa cambió por completo. 😄", stars: 5, gender: "women", id: 28 },
        { name: "Javier Torres", text: "Muy puntuales con las citas y el trato es personalizado. ⭐⭐⭐⭐⭐", stars: 5, gender: "men", id: 29 },
        { name: "Camila Díaz", text: "La mejor clínica dental a la que he ido. ¡Sigan así! 👏", stars: 5, gender: "women", id: 30 }
    ];

    const carouselInner = document.querySelector('#testimonialCarousel .carousel-inner');
    let carouselItemsHTML = '';
    const itemsPerSlide = window.innerWidth >= 992 ? 4 : (window.innerWidth >= 768 ? 2 : 1);

    for (let i = 0; i < testimonials.length; i += itemsPerSlide) {
        const isActive = i === 0 ? 'active' : '';
        carouselItemsHTML += `<div class="carousel-item ${isActive}"><div class="row">`;
        
        const slideTestimonials = testimonials.slice(i, i + itemsPerSlide);
        
        slideTestimonials.forEach(testimonial => {
            const starIcons = '<i class="fas fa-star"></i>'.repeat(testimonial.stars);
            carouselItemsHTML += `
                <div class="col-lg-3 col-md-6 mb-4 d-flex align-items-stretch">
                    <div class="card testimonial-card h-100 shadow-sm w-100">
                        <div class="card-body">
                            <div class="d-flex align-items-center mb-3">
                                <div class="testimonial-img-wrapper">
                                    <img src="https://randomuser.me/api/portraits/${testimonial.gender}/${testimonial.id}.jpg" alt="Foto de ${testimonial.name}" class="testimonial-img">
                                </div>
                                <div class="ms-3">
                                    <h5 class="card-title mb-0">${testimonial.name}</h5>
                                    <div class="text-warning">${starIcons}</div>
                                </div>
                            </div>
                            <p class="card-text fst-italic">"${testimonial.text}"</p>
                        </div>
                    </div>
                </div>`;
        });

        carouselItemsHTML += `</div></div>`;
    }
    carouselInner.innerHTML = carouselItemsHTML;
});