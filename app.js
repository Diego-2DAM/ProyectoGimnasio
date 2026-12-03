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


// 1.2. Referencias y copia

// Creamos un alias que apunta a la misma factura
const alias = factura;

console.log(alias === factura);

// Creamos una copia superficial de la factura
const copiaSuperficial = { ...factura, numero: "R-2026-0002" };

console.log(copiaSuperficial === factura);
console.log(copiaSuperficial.cliente === factura.cliente);

// La copia con ... no es suficiente porque los objetos
// anidados como cliente y socio siguen siendo compartidos.

// Creamos una copia profunda para no modificar la factura original
const duplicado = structuredClone(factura);

// Cambiamos los datos del recibo duplicado
duplicado.numero = "R-2026-0002";
duplicado.fecha = "2027-01-03";
duplicado.unidades = 1;
duplicado.cliente.email = "carlos.garcia@example.com";

// Cambiamos la tarifa del socio en el duplicado
duplicado.socio.tarifa = "mañanas";

// Comprobamos que los objetos anidados son diferentes
console.log(duplicado.cliente === factura.cliente);
console.log(duplicado.socio === factura.socio);

// Comprobamos que el email original no ha cambiado
console.log(factura.cliente.email);
console.log(duplicado.cliente.email);

// Comprobamos que la tarifa original no ha cambiado
console.log(factura.socio.tarifa);
console.log(duplicado.socio.tarifa);

// Mostramos los datos del recibo duplicado
pintarFicha("#oferta", "Recibo " + duplicado.numero, {
    "Fecha": duplicado.fecha,
    "Cliente": duplicado.cliente.nombre,
    "Email": duplicado.cliente.email,
    "Número de socio": duplicado.socio.numeroSocio,
    "Tarifa": duplicado.socio.tarifa,
    "Concepto": duplicado.concepto,
    "Meses": duplicado.unidades,
    "Precio mensual": duplicado.precioUnitario + " €",
    "Importe": duplicado.unidades * duplicado.precioUnitario + " €"
});
