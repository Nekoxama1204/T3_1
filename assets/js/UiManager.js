// assets/js/UiManager.js

export class UiManager {
    constructor() {
        this.navbarId = 'mainNavbar';
    }

    // Tarea: Cargar el favicon dinámicamente con JS
    cargarFavicon(ruta) {
        let link = document.querySelector("link[rel~='icon']");
        
        // Si no existe la etiqueta link para el icono, la creamos
        if (!link) {
            link = document.createElement('link');
            link.rel = 'icon';
            document.head.appendChild(link);
        }
        
        link.href = ruta;
        link.type = 'image/png'; // Asegúrate que tu imagen sea png
        console.log(`Favicon cargado dinámicamente desde: ${ruta}`);
    }

    // Tarea: Funcionalidad básica del Navbar (ej. resaltar enlace activo)
    inicializarNavbar() {
        const navLinks = document.querySelectorAll(`#${this.navbarId} .nav-link`);
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                // Quitamos 'active' de todos
                document.querySelectorAll(`#${this.navbarId} .nav-link`).forEach(l => l.classList.remove('active'));
                // Añadimos 'active' al clickeado
                this.classList.add('active');
            });
        });
        console.log("Navbar inicializado.");
    }
}