(function () {
    document.addEventListener('DOMContentLoaded', inicializar);

    function inicializar() {
        configurarAnimacionesScroll();
        configurarFiltrosRecursos();
        configurarModales();
        configurarDescargas();
    }

    function configurarAnimacionesScroll() {
        const observador = new IntersectionObserver((entradas, observer) => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('show');
                    observer.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.hidden').forEach(el => observador.observe(el));
    }

    function configurarFiltrosRecursos() {
        const botones = document.querySelectorAll('.filter-btn');
        const vacio = document.getElementById('recursos-vacio');
        botones.forEach(boton => {
            boton.addEventListener('click', (e) => {
                const filtro = e.currentTarget.dataset.filter;

                botones.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                e.currentTarget.classList.add('active');
                e.currentTarget.setAttribute('aria-pressed', 'true');

                let visibles = 0;
                document.querySelectorAll('.resource-item').forEach(item => {
                    const categorias = item.dataset.category || '';
                    const debeMostrar = filtro === 'all' || categorias.includes(filtro);
                    item.classList.toggle('resource-hidden', !debeMostrar);
                    if (debeMostrar) visibles++;
                });

                if (vacio) vacio.hidden = visibles > 0;
            });
        });
    }

    function configurarModales() {
        document.querySelectorAll('[data-bs-target="#resourceModal"]').forEach(boton => {
            boton.addEventListener('click', () => {
                const tipoRecurso = boton.dataset.resource;
                const titulo = boton.closest('.card-ucsc')?.querySelector('h5')?.textContent || 'Recurso';
                const modalTitle = document.getElementById('resourceModalLabel');
                const modalContent = document.getElementById('resourceContent');

                if (modalTitle) modalTitle.textContent = titulo;
                if (modalContent) {
                    const wrap = document.createElement('div');
                    wrap.className = 'text-center py-4';
                    const spinner = document.createElement('div');
                    spinner.className = 'spinner-border text-primary';
                    spinner.setAttribute('role', 'status');
                    const sr = document.createElement('span');
                    sr.className = 'visually-hidden';
                    sr.textContent = 'Cargando...';
                    spinner.appendChild(sr);
                    wrap.appendChild(spinner);
                    modalContent.replaceChildren(wrap);
                }

                setTimeout(() => {
                    if (!modalContent) return;
                    const alertBox = document.createElement('div');
                    const mapa = {
                        infografias: ['alert alert-info', 'Contenido de infografía sobre derechos educativos.'],
                        audio: ['alert alert-success', 'Contenido de audio sobre ajustes razonables.'],
                        videos: ['alert alert-warning', 'Contenido de video con Lengua de Señas.'],
                    };
                    const [clase, texto] = mapa[tipoRecurso] || [
                        'alert alert-secondary',
                        'Este recurso estará disponible próximamente.',
                    ];
                    alertBox.className = clase;
                    alertBox.textContent = texto;
                    modalContent.replaceChildren(alertBox);
                }, 300);
            });
        });
    }

    function configurarDescargas() {
        document.getElementById('downloadLenguaje')?.addEventListener('click', () =>
            mostrarNotificacion('Iniciando descarga de Guía de Lenguaje Inclusivo', 'info'));
        document.getElementById('downloadNormativa')?.addEventListener('click', () =>
            mostrarNotificacion('Iniciando descarga de Normativa Completa', 'info'));
    }

    function mostrarNotificacion(mensaje, tipo = 'info') {
        const elemento = document.createElement('div');
        elemento.className = `custom-notification notification-${tipo}`;
        elemento.setAttribute('role', 'alert');

        const texto = document.createElement('span');
        texto.textContent = mensaje;

        const cerrar = document.createElement('button');
        cerrar.type = 'button';
        cerrar.className = 'btn-close-notif';
        cerrar.setAttribute('aria-label', 'Cerrar aviso');
        cerrar.textContent = '\u00D7';

        elemento.append(texto, cerrar);
        document.body.appendChild(elemento);

        const quitar = () => {
            elemento.classList.remove('show');
            elemento.addEventListener('transitionend', () => elemento.remove(), { once: true });
        };

        setTimeout(() => elemento.classList.add('show'), 10);
        cerrar.addEventListener('click', quitar);
        setTimeout(quitar, 5000);
    }
})();
