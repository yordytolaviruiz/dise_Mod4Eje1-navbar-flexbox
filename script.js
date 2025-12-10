// Menú hamburguesa - Versión corregida y funcional
document.addEventListener('DOMContentLoaded', function() {
    // Seleccionar elementos
    const navbarToggle = document.getElementById('navbarToggle');
    const navbarMenu = document.getElementById('navbarMenu');
    const navbarActions = document.querySelector('.navbar-actions');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');
    
    // Debug: Verificar que los elementos existen
    console.log('Elementos del menú:');
    console.log('navbarToggle:', navbarToggle);
    console.log('navbarMenu:', navbarMenu);
    console.log('navbarActions:', navbarActions);
    
    // Solo continuar si los elementos principales existen
    if (!navbarToggle || !navbarMenu) {
        console.error('Elementos esenciales del menú no encontrados');
        return;
    }
    
    /**
     * Toggle del menú móvil
     */
    navbarToggle.addEventListener('click', function(e) {
        console.log('Botón hamburguesa clickeado');
        
        // Toggle de la clase "active"
        this.classList.toggle('active');
        navbarMenu.classList.toggle('active');
        
        if (navbarActions) {
            navbarActions.classList.toggle('active');
        }
        
        // Prevenir scroll del body cuando el menú está abierto
        if (navbarMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
            console.log('Menú abierto');
        } else {
            document.body.style.overflow = '';
            console.log('Menú cerrado');
        }
        
        e.stopPropagation(); // Evita que el click se propague
    });
    
    /**
     * Cerrar el menú al hacer clic en un enlace (en móviles)
     */
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Solo cerrar en móvil (ancho menor a 768px)
            if (window.innerWidth <= 768) {
                navbarToggle.classList.remove('active');
                navbarMenu.classList.remove('active');
                if (navbarActions) navbarActions.classList.remove('active');
                document.body.style.overflow = '';
                console.log('Menú cerrado al hacer clic en enlace');
            }
            
            // Quitar clase active de todos los enlaces
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Añadir clase active al enlace clicado
            link.classList.add('active');
        });
    });
    
    /**
     * Cerrar el menú al hacer clic fuera de él (en móviles)
     */
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            const isClickInsideMenu = navbarMenu.contains(e.target);
            const isClickInsideToggle = navbarToggle.contains(e.target);
            const isClickInsideActions = navbarActions ? navbarActions.contains(e.target) : false;
            const isMenuOpen = navbarMenu.classList.contains('active');
            
            if (!isClickInsideMenu && !isClickInsideToggle && !isClickInsideActions && isMenuOpen) {
                navbarToggle.classList.remove('active');
                navbarMenu.classList.remove('active');
                if (navbarActions) navbarActions.classList.remove('active');
                document.body.style.overflow = '';
                console.log('Menú cerrado al hacer clic fuera');
            }
        }
    });
    
    /**
     * Cambiar el estilo de la navbar al hacer scroll
     */
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Cambiar el color de fondo de la navbar al hacer scroll
        if (currentScroll > 100) {
            navbar.style.background = 'rgba(10, 10, 20, 0.98)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'rgba(10, 10, 20, 0.95)';
            navbar.style.backdropFilter = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
    /**
     * Scroll spy - Resaltar el enlace de la sección actual
     */
    const sections = document.querySelectorAll('.section');
    
    const observerOptions = {
        root: null,
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Quitar active de todos los enlaces
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                
                // Añadir active al enlace correspondiente
                const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);
    
    // Observar todas las secciones
    sections.forEach(section => {
        observer.observe(section);
    });
    
    /**
     * Efectos de partículas para el fondo hero
     */
    function createParticles() {
        const heroSection = document.querySelector('.section-hero');
        if (!heroSection) return;
        
        // Limpiar partículas existentes
        const existingParticles = heroSection.querySelectorAll('.particle');
        existingParticles.forEach(p => p.remove());
        
        for (let i = 0; i < 40; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Posición aleatoria
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            
            // Tamaño aleatorio
            const size = Math.random() * 3 + 1;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            // Color aleatorio (cian o magenta)
            particle.style.backgroundColor = Math.random() > 0.5 ? '#00ffff' : '#ff00ff';
            particle.style.opacity = Math.random() * 0.5 + 0.1;
            
            // Animación
            const duration = Math.random() * 10 + 10;
            particle.style.animation = `floatParticle ${duration}s linear infinite`;
            particle.style.animationDelay = `${Math.random() * 5}s`;
            
            heroSection.appendChild(particle);
        }
    }
    
    // Agregar CSS para las partículas
    const style = document.createElement('style');
    style.textContent = `
        .particle {
            position: absolute;
            border-radius: 50%;
            pointer-events: none;
            z-index: 0;
        }
        
        @keyframes floatParticle {
            0% {
                transform: translateY(100vh) translateX(0);
                opacity: 0;
            }
            10% {
                opacity: 0.7;
            }
            90% {
                opacity: 0.7;
            }
            100% {
                transform: translateY(-100px) translateX(calc((Math.random() - 0.5) * 200px));
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Crear partículas
    createParticles();
    
    // Recrear partículas al redimensionar
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(createParticles, 250);
    });
    
    /**
     * Efecto de escritura para el título principal
     */
    function typeWriterEffect() {
        const heroTitle = document.querySelector('.section-hero h1');
        if (!heroTitle) return;
        
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                heroTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        
        // Iniciar después de un breve retraso
        setTimeout(typeWriter, 500);
    }
    
    // Iniciar efecto de escritura
    typeWriterEffect();
    
    /**
     * Animación de aparición suave para las cards al hacer scroll
     */
    const observeElements = document.querySelectorAll('.service-card, .portfolio-item, .testimonial');
    
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1
    });
    
    observeElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeInObserver.observe(element);
    });
});

/**
 * Cerrar menú al presionar Escape
 */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && window.innerWidth <= 768) {
        const navbarToggle = document.getElementById('navbarToggle');
        const navbarMenu = document.getElementById('navbarMenu');
        const navbarActions = document.querySelector('.navbar-actions');
        
        if (navbarToggle && navbarMenu && navbarMenu.classList.contains('active')) {
            navbarToggle.classList.remove('active');
            navbarMenu.classList.remove('active');
            if (navbarActions) navbarActions.classList.remove('active');
            document.body.style.overflow = '';
            console.log('Menú cerrado con Escape');
        }
    }
});