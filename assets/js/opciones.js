export class Opciones {
    obtenerOpciones() {
        return {
            trendlines: {
                0: { type: 'linear', lineWidth: 5, opacity: .3 },
                1: { type: 'exponential', lineWidth: 10, opacity: .3 }
            },
            hAxis: {
                title: 'Tiempo del día',
                format: 'h:mm a'
            },
            vAxis: {
                title: 'Escala (Del 1 - 10)',
                viewWindow: {
                    min: 0,
                    max: 10
                }
            },
            legend: { 
                position: 'right',
                alignment: 'center'
            }
        };
    }
}