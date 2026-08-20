document.addEventListener('DOMContentLoaded', () => {

    // --- 1. MENÚ MÓVIL INTERACTIVO ---
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navbar = document.getElementById('navbar'); // Corregido para usar el ID

    if (mobileBtn && navbar) {
        mobileBtn.addEventListener('click', () => {
            navbar.classList.toggle('active');
            mobileBtn.classList.toggle('open');
        });

        const navLinks = document.querySelectorAll('.nav-links a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('active');
                mobileBtn.classList.remove('open');
            });
        });
    }

    // --- 2. EFECTO DEL ENCABEZADO AL HACER SCROLL ---
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // --- 3. EFECTO PARALLAX GALERÍA (GSAP) ---
    // Verificamos si GSAP cargó correctamente
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        const galleryImages = gsap.utils.toArray('.parallax-item');

        // Hacemos visibles las imágenes para animarlas
        gsap.set(galleryImages, { visibility: "visible" });

        galleryImages.forEach((img) => {
            gsap.fromTo(img,
                {
                    scale: 0.7,
                    opacity: 0,
                    y: 0
                },
                {
                    scale: 1.2,
                    opacity: 1,
                    y: 120, // Efecto parallax
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: img,
                        start: "top 80%",
                        end: "+=600",
                        scrub: true,

                    }
                }
            );
        });
    } else {
        console.error("GSAP no se ha cargado correctamente.");
    }
});