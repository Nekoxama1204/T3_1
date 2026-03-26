// assets/js/main.js
import { UiManager } from './UiManager.js';
import { Graficacion } from './graficacion.js';

// 1. Instanciar y configurar el gestor de UI general
const ui = new UiManager();

// Tarea: Favicon cargado dinámicamente con JS
ui.cargarFavicon('./assets/img/favicon.png'); 
ui.inicializarNavbar();

// 2. Instanciar y configurar el gestor de la gráfica
// Pasamos los IDs: contenedor de gráfica, input slider, label de valor
const grafica = new Graficacion('chart_div', 'rangoValores', 'valorRango');
grafica.iniciar();