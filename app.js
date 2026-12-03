// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: Gimnasio PowerFit
// =============================================================================

// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

// 1.1. Objetos literales

// Creamos la configuración del gimnasio y la congelamos
const configuracion = Object.freeze({
    iva: 0.21,
    moneda: "EUR"
});

// Creamos el emisor utilizando propiedades abreviadas
const nombre = "Gimnasio PowerFit";
const ciudad = "Jaén";

const emisor = { nombre, ciudad };

// Creamos el recibo con los datos del cliente y del socio
const factura = {
    numero: "R-2026-0001",
    fecha: "2026-12-03",
    cliente: {
        nombre: "Carlos García",
        nif: "12345678Z",
        email: "carlos@example.com"
    },
    emisor,
    concepto: "Cuota mensual",
    unidades: 2,
    precioUnitario: 30,
    pagada: false,
    socio: {
        numeroSocio: 101,
        tarifa: "completa"
    }
};

// Consultamos las propiedades utilizando el punto
console.log(factura.numero);
console.log(factura.cliente.nombre);

// Consultamos una propiedad utilizando corchetes
console.log(factura["precioUnitario"]);

// Consultamos una propiedad utilizando una variable
const campo = "unidades";

console.log(factura[campo]);
console.log(factura.campo);

// Cambiamos el número de meses
factura.unidades = 3;

// Añadimos la forma de pago
factura.formaPago = "Tarjeta";

// Eliminamos la propiedad pagada
delete factura.pagada;

// Comprobamos que la configuración está congelada
console.log(Object.isFrozen(configuracion));

//configuracion.iva = 0.10;

// Mostramos los datos del recibo en la ficha principal
pintarFicha("#ficha-principal", "Recibo " + factura.numero, {
    "Fecha": factura.fecha,
    "Cliente": factura.cliente.nombre,
    "NIF": factura.cliente.nif,
    "Emisor": factura.emisor.nombre,
    "Número de socio": factura.socio.numeroSocio,
    "Tarifa": factura.socio.tarifa,
    "Concepto": factura.concepto,
    "Meses": factura.unidades,
    "Precio mensual": factura.precioUnitario + " €",
    "Importe": factura.unidades * factura.precioUnitario + " €"
});
