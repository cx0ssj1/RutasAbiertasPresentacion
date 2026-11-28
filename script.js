/* ============================================================
   RUTAS ABIERTAS — interacciones compartidas del sitio
   ------------------------------------------------------------
   Lo cargan la portada, /testers-form/ y /privacidad/. Va todo
   dentro de una función para no chocar con los nombres del script
   propio de cada página, y cada parte revisa que su elemento exista
   antes de tocarlo.
   ============================================================ */
(function () {
    const root = document.documentElement;

    // ---------- MENÚ MÓVIL ----------
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.getElementById('nav-links');

    function setMenu(open) {
        navLinks.classList.toggle('active', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        const icon = menuToggle.querySelector('i');
        icon.classList.toggle('fa-bars', !open);
        icon.classList.toggle('fa-xmark', open);
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('active')));

        // Cerrar el menú al pulsar un enlace (móvil)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => setMenu(false));
        });

        // Escape cierra el menú y devuelve el foco al botón que lo abrió
        document.addEventListener('keydown', ev => {
            if (ev.key === 'Escape' && navLinks.classList.contains('active')) {
                setMenu(false);
                menuToggle.focus();
            }
        });
    }

    // ---------- TEMA CLARO / OSCURO ----------
    // Si la persona nunca eligió, manda el sistema. Lo que elija con el
    // botón queda guardado y desde ahí manda eso.
    const themeBtn = document.getElementById('theme-btn');
    const sistemaOscuro = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function temaGuardado() {
        try { return localStorage.getItem('theme'); } catch (e) { return null; } // modo privado
    }

    // Las capturas de la app y el logotipo de la barra también cambian de tema:
    // data-name es el nombre del archivo, y la versión oscura lleva el sufijo "Dark".
    function updateImages(isDark) {
        document.querySelectorAll('.app-screen[data-name]').forEach(img => {
            const name = img.dataset.name;
            const src = isDark ? `/layouts/web/dark/${name}Dark.webp` : `/layouts/web/light/${name}.webp`;
            if (img.getAttribute('src') !== src) img.setAttribute('src', src);
        });
        document.querySelectorAll('.navbar .logo img').forEach(img => {
            const src = isDark ? '/logo/marca-blanca.png' : '/logo/marca.png';
            if (img.getAttribute('src') !== src) img.setAttribute('src', src);
        });
    }

    function applyTheme(theme) {
        const isDark = theme === 'dark';
        root.setAttribute('data-theme', theme);
        if (themeBtn) {
            themeBtn.setAttribute('aria-pressed', String(isDark));
            const icon = themeBtn.querySelector('i');
            icon.classList.toggle('fa-sun', isDark);
            icon.classList.toggle('fa-moon', !isDark);
        }
        updateImages(isDark);
    }

    applyTheme(temaGuardado() || (sistemaOscuro && sistemaOscuro.matches ? 'dark' : 'light'));

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            try { localStorage.setItem('theme', next); } catch (e) { /* modo privado */ }
        });
    }

    if (sistemaOscuro && sistemaOscuro.addEventListener) {
        sistemaOscuro.addEventListener('change', ev => {
            if (!temaGuardado()) applyTheme(ev.matches ? 'dark' : 'light');
        });
    }

    // ---------- NAVBAR AL HACER SCROLL ----------
    const navbar = document.getElementById('navbar');
    if (navbar) {
        const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // ---------- HISTORIA: EL TELÉFONO SIGUE A LA PARADA ----------
    // Cada tramo (portada, por qué, cada parada) dice qué pantalla le toca
    // con data-pantalla. Manda el que cruza la mitad de la ventana: es el que
    // se está leyendo. Sin JS el teléfono se queda en el mapa y cada parada
    // igual se entiende por su texto.
    const historia = document.querySelector('.historia');
    if (historia && 'IntersectionObserver' in window) {
        const tramos = historia.querySelectorAll('[data-pantalla]:not(img)');
        const pantallas = historia.querySelectorAll('.pantalla');
        const paradas = historia.querySelectorAll('.ruta--historia .parada');

        const activar = tramo => {
            const nombre = tramo.dataset.pantalla;
            pantallas.forEach(img => img.classList.toggle('is-activa', img.dataset.pantalla === nombre));
            paradas.forEach(parada => parada.classList.toggle('is-activa', parada === tramo));
        };

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) activar(entry.target);
            });
        }, { rootMargin: '-48% 0px -48% 0px' });

        tramos.forEach(tramo => observer.observe(tramo));
    }
})();
