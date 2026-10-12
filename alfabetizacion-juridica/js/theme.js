/**
 * theme.js — modo claro/oscuro para Alfabetización Jurídica.
 * Aplica el tema guardado de inmediato (sin parpadeo) y enlaza el
 * botón de la navbar una vez que los componentes se han inyectado.
 * Si la persona nunca eligió, manda el tema del sistema.
 */
(function () {
    const KEY = 'theme'; // misma clave que la presentación → el tema persiste entre sitios
    const root = document.documentElement;
    const sistemaOscuro = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function guardado() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; } // modo privado
    }

    function inicial() {
        return guardado() || (sistemaOscuro && sistemaOscuro.matches ? 'dark' : 'light');
    }

    function syncIcon(theme) {
        const btn = document.getElementById('theme-btn');
        if (!btn) return;
        btn.setAttribute('aria-pressed', String(theme === 'dark'));
        const icon = btn.querySelector('i');
        if (!icon) return;
        icon.classList.toggle('fa-sun', theme === 'dark');
        icon.classList.toggle('fa-moon', theme !== 'dark');
    }

    function apply(theme) {
        root.setAttribute('data-theme', theme);
        root.setAttribute('data-bs-theme', theme);
        syncIcon(theme);
    }

    // Aplicar cuanto antes para evitar el flash
    apply(inicial());

    if (sistemaOscuro && sistemaOscuro.addEventListener) {
        sistemaOscuro.addEventListener('change', ev => {
            if (!guardado()) apply(ev.matches ? 'dark' : 'light');
        });
    }

    window.addEventListener('componentsLoaded', () => {
        syncIcon(root.getAttribute('data-theme'));
        const btn = document.getElementById('theme-btn');
        if (!btn) return;
        btn.addEventListener('click', () => {
            const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            try { localStorage.setItem(KEY, next); } catch (e) { /* modo privado */ }
            apply(next);
        });

        // La navbar llega por fetch y es la misma en las tres páginas: acá se
        // marca en cuál estás, para la vista y para el lector de pantalla.
        const actual = location.pathname.split('/').pop() || 'index.html';
        document.querySelectorAll('#navbar-container .nav-link').forEach(link => {
            const destino = link.getAttribute('href').split('/').pop();
            if (destino === actual) link.setAttribute('aria-current', 'page');
        });
    });
})();
