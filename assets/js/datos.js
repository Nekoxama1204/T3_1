export class Datos {
    obtenerDatos(cantidad) {
        let data = new google.visualization.DataTable();
        data.addColumn('timeofday', 'Time of Day');
        data.addColumn('number', 'Nivel de Motivación');
        data.addColumn('number', 'Nivel de energia');

        let filas = [];
        for (let i = 0; i < cantidad; i++) {
            let hora = 6 + i; 
            let displayHora = hora <= 12 ? (hora === 12 ? '12 pm' : `${hora} am`) : (hora === 24 ? '12 am' : (hora > 24 ? `${hora - 24} am` : `${hora - 12} pm`));
            let motivacion = Math.floor(Math.random() * 10) + 1;
            let energia = parseFloat((Math.random() * 10).toFixed(1));

            filas.push([{ v: [hora, 0, 0], f: displayHora }, motivacion, energia]);
        }

        data.addRows(filas);
        return data;
    }
}