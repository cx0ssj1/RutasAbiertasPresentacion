/* Fija el tema antes del primer pintado sin requerir 'unsafe-inline' en CSP. */
(function () {
    try {
        var t = localStorage.getItem('theme');
        if (t === 'dark' || (!t && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    } catch (e) { /* modo privado */ }
})();
