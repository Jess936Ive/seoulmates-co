$(document).ready(function () { // esto espera a que la página esté lista

    const datosVentas = [ // esto guarda los datos de las ventas
        { categoria: "K-pop", unidades: 85, ventas: 12400 }, // datos de k-pop
        { categoria: "Skincare", unidades: 52, ventas: 8200 }, // datos de skincare
        { categoria: "Snacks", unidades: 48, ventas: 4800 }, // datos de snacks
        { categoria: "Accesorios", unidades: 30, ventas: 3050 } // datos de accesorios
    ]; // aquí termina la lista de datos

    let ventasTotales = 0; // esto guarda el total de ingresos
    let productosVendidos = 0; // esto guarda el total de productos vendidos
    const pedidos = 126; // esto representa los pedidos del mes
    const clientes = 98; // esto representa a los clientes del mes

    datosVentas.forEach(function (producto) { // esto recorre cada categoría
        ventasTotales += producto.ventas; // esto suma los ingresos
        productosVendidos += producto.unidades; // esto suma las unidades vendidas
    }); // aquí termina el recorrido de los datos

    $("#ventas-totales").text("$" + ventasTotales.toLocaleString("es-MX")); // esto muestra el total de ventas
    $("#total-pedidos").text(pedidos); // esto muestra los pedidos
    $("#total-clientes").text(clientes); // esto muestra a los clientes
    $("#productos-vendidos").text(productosVendidos); // esto muestra los productos vendidos

const ventaMaxima = Math.max(...datosVentas.map(producto => producto.ventas)); // esto identifica la categoría con mayores ingresos

datosVentas.forEach(function (producto) { // esto recorre las categorías
    const porcentaje = (producto.ventas / ventaMaxima) * 100; // esto calcula el tamaño de cada barra
    const fila = $("<div>").addClass("fila-grafico"); // esto crea una fila para cada categoría
    const etiqueta = $("<div>").addClass("etiqueta-grafico"); // esto crea el espacio para los textos
    const nombre = $("<span>").text(producto.categoria); // esto muestra el nombre de la categoría
    const importe = $("<span>").text("$" + producto.ventas.toLocaleString("es-MX")); // esto muestra los ingresos

    etiqueta.append(nombre, importe); // esto reúne el nombre y los ingresos
    const fondo = $("<div>").addClass("fondo-barra"); // esto crea el fondo de la barra
    const barra = $("<button>").addClass("barra-venta"); // esto crea una barra interactiva

    barra.attr("type", "button"); // esto define la barra como un botón
    barra.attr("aria-label", "Consultar ventas de " + producto.categoria); // esto facilita la accesibilidad
    barra.css("width", porcentaje + "%"); // esto asigna el tamaño de la barra
    fondo.append(barra); // esto coloca la barra dentro de su fondo
    fila.append(etiqueta, fondo); // esto reúne los elementos de la fila
    $("#grafico-ventas").append(fila); // esto agrega la fila al gráfico

barra.on("click", function () { // esto detecta cuando hacemos clic en una barra
    const participacion = (producto.ventas / ventasTotales) * 100; // esto calcula su participación en las ventas
    const detalle = producto.categoria + " | Ingresos: $" + producto.ventas.toLocaleString("es-MX") + " MXN | Unidades vendidas: " + producto.unidades + " | Participación: " + participacion.toFixed(2) + "%"; // esto reúne la información de la categoría
    $("#detalle-ventas").stop(true, true).hide().text(detalle).fadeIn(500); // esto muestra la información con una animación suave
}); // aquí termina el evento click

barra.hover(function () { // esto detecta cuando el cursor está sobre la barra
    $(this).css("background-color", "#872454"); // esto oscurece la barra
}, function () { // esto detecta cuando el cursor sale de la barra
    $(this).css("background-color", "#b03070"); // esto recupera el color original
}); // aquí termina el evento hover
}); // aquí termina la creación de las barras

function mostrarReporte(busqueda = "") { // esto crea una función para mostrar las ventas
    $("#datos-reporte").empty(); // esto limpia los datos anteriores de la tabla
    const textoBusqueda = busqueda.toLowerCase().trim(); // esto prepara el texto de la búsqueda
    const datosFiltrados = datosVentas.filter(function (producto) { // esto filtra las categorías
        return producto.categoria.toLowerCase().includes(textoBusqueda); // esto busca las coincidencias
    }); // aquí termina el filtro

    datosFiltrados.forEach(function (producto) { // esto recorre las categorías encontradas
        const fila = $("<tr>"); // esto crea una fila de la tabla
        const categoria = $("<td>").text(producto.categoria); // esto muestra la categoría
        const unidades = $("<td>").text(producto.unidades); // esto muestra las unidades vendidas
        const ingresos = $("<td>").text("$" + producto.ventas.toLocaleString("es-MX")); // esto muestra los ingresos

        fila.append(categoria, unidades, ingresos); // esto reúne los datos de la fila
        $("#datos-reporte").append(fila); // esto agrega la fila a la tabla
    }); // aquí termina el recorrido
    $("#resultado-busqueda").text(datosFiltrados.length + " de " + datosVentas.length + " categorías encontradas"); // esto muestra cuántas categorías encontramos
} // aquí termina la función del reporte

mostrarReporte(); // esto carga los datos al abrir la página

$("#buscar-categoria").on("keyup", function () { // esto detecta cuando soltamos una tecla
    const busqueda = $(this).val(); // esto obtiene lo que estamos escribiendo
    mostrarReporte(busqueda); // esto actualiza la tabla según la búsqueda
}); // aquí termina el evento keyup

$("#buscar-categoria").on("keydown", function (evento) { // esto detecta cuando presionamos una tecla
    if (evento.key === "Escape") { // esto comprueba si presionamos escape
        $(this).val(""); // esto borra el texto del buscador
        mostrarReporte(); // esto vuelve a mostrar todas las categorías
    } // aquí termina la condición
}); // aquí termina el evento keydown

$("#buscar-categoria").on("input", function () { // esto detecta otros cambios en el buscador
    mostrarReporte($(this).val()); // esto actualiza la tabla también en celulares
}); // aquí termina el evento input

$("#boton-reporte").on("click", function () { // esto detecta cuando pulsamos el botón
    const abierto = $(this).attr("aria-expanded") === "true"; // esto comprueba si el reporte está abierto
    $("#contenido-reporte").stop(true, true).slideToggle(400); // esto muestra u oculta el reporte suavemente
    $(this).attr("aria-expanded", !abierto); // esto actualiza el estado del botón
    if (abierto) { // esto comprueba si estamos cerrando el reporte
        $(this).text("Mostrar reporte"); // esto cambia el texto del botón
    } else { // esto ocurre cuando volvemos a abrir el reporte
        $(this).text("Ocultar reporte"); // esto recupera el texto original
    } // aquí termina la condición
}); // aquí termina el evento click

}); // aquí termina la función principal
