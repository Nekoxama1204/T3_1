// assets/js/graficacion.js
import { Datos } from './datos.js';
import { Opciones } from './opciones.js';

export class Graficacion {
    constructor(contenedorId, inputId, labelId) {
        this.contenedorId = contenedorId;
        this.inputId = inputId;
        this.labelId = labelId;
        this.datosManager = new Datos();
        this.opcionesManager = new Opciones();
        this.chart = null; // Guardaremos la instancia de la gráfica aquí
        this.currentData = null; // Guardaremos los datos actuales
    }

    iniciar() {
        google.charts.load('current', { packages: ['corechart', 'bar'] });
        google.charts.setOnLoadCallback(() => {
            this.configurarEventosInput();
            this.dibujar();
        });
    }

    configurarEventosInput() {
        const slider = document.getElementById(this.inputId);
        const label = document.getElementById(this.labelId);
        
        if (!slider || !label) {
            console.error("No se encontraron los elementos de control HTML (input/label).");
            return;
        }

        slider.addEventListener('input', (event) => {
            const valor = event.target.value;
            label.textContent = valor;
            this.dibujar(parseInt(valor));
        });
    }

    dibujar(cantidad = parseInt(document.getElementById(this.inputId).value)) {
        this.currentData = this.datosManager.obtenerDatos(cantidad);
        const options = this.opcionesManager.obtenerOpciones();
        
        const contenedor = document.getElementById(this.contenedorId);
        if (!contenedor) return;

        // Instanciamos la gráfica si no existe
        if (!this.chart) {
            this.chart = new google.visualization.ColumnChart(contenedor);
            // Tarea: Agregar interactividad (Escuchar clics en las barras)
            this.configurarInteractividadGrafica();
        }
        
        this.chart.draw(this.currentData, options);
    }

    // Tarea: Que las graficas sean interactivas con el usuario (Eventos)
    configurarInteractividadGrafica() {
        // Evento 'select': Se dispara al hacer clic en una barra/punto
        google.visualization.events.addListener(this.chart, 'select', () => {
            const selection = this.chart.getSelection();
            
            // Si hay algo seleccionado
            if (selection.length > 0) {
                const row = selection[0].row;     // Índice de la fila (hora)
                const col = selection[0].column;  // Índice de la columna (Motivación o Energía)

                // Verificamos que se haya hecho clic en un dato válido (no leyendas)
                if (row != null && col != null) {
                    // Obtenemos los valores directamente de 'currentData' usando la selección
                    const horaFormateada = this.currentData.getFormattedValue(row, 0); // Columna 0 es Tiempo
                    const tipoDato = this.currentData.getColumnLabel(col);            // Etiqueta de la columna clikeada
                    const valorDato = this.currentData.getValue(row, col);             // Valor numérico

                    // Acción interactiva: Mostrar una alerta personalizada
                    alert(`👇 Detalle Interactivo 👇\n\nHora: ${horaFormateada}\nMétrica: ${tipoDato}\nNivel: ${valorDato}/10`);
                    
                    // Opcional: Deseleccionar la barra después de la alerta
                    this.chart.setSelection([]); 
                }
            }
        });
        console.log("Interactividad de la gráfica configurada (evento 'select').");
    }
}