
// ------------------------------
// PROYECTO INTEGRADOR - MODULO 2
// MOTOR DE DATOS Y DECISIONES
// Emprendimiento: EO Athletic
//          ------


//  DICCIONARIO DE DATOS

// Datos del emprendimiento
const NOMBRE_NEGOCIO = "EO Athletic";

// Datos del cliente y del servicio
let nombreCliente = "Augusto Manjon";
let servicioSeleccionado = "Entrenamiento funcional";
let precioBase = 60000;
let duracionMinutos = 60;

// Datos de la reserva
let fechaTurno = "2026-12-10";
let horaTurno = "18:00";
let cuposDisponibles = 0;

// Datos de la suscripcion y el pago
let suscripcionActiva = true;
let pagoConfirmado = true;

// Control de reservas
let yaTieneReservaEseDia = false;
let turnoConfirmado = false;

// Datos de promocion y facturacion
let codigoCupon = "PROMOEO2026";
let descuento = 0;
let precioFinal = 0;



// =========================================================================
// REGLA DE NEGOCIO 1: EVALUACION DE DISPONIBILIDAD DE RESERVA
//
// El sistema permitirá realizar una reserva únicamente cuando se cumplan
// todas las condiciones establecidas: el cliente deberá contar con una
// suscripción activa y el pago mensual confirmado, no deberá tener otra
// reserva registrada para el mismo día, deberá seleccionar un día habilitado
// (de lunes a sábado) y un horario comprendido dentro de la franja de atención
// del centro, de 07:00 a 22:00 horas. Además, el horario seleccionado deberá
// permitir completar la duración del servicio antes del cierre y deberá
// existir al menos un cupo disponible. Si todas estas condiciones se cumplen,
// el sistema autorizará la reserva y descontará un cupo de la disponibilidad.
// En caso contrario, rechazará la solicitud e informará que no fue posible
// confirmar el turno.

// =========================================================================

let reservaAutorizada = false;

// Validacion del dia seleccionado
let fechaSeleccionada = new Date(`${fechaTurno}T00:00:00`);
let diaSemana = fechaSeleccionada.getDay();
let diaHabil = diaSemana >= 1 && diaSemana <= 6;

// Calculo de la hora de finalizacion
let horaInicioMinutos = Number(horaTurno.split(":")[0]) * 60 +
                        Number(horaTurno.split(":")[1]);

let horaFinMinutos = horaInicioMinutos + duracionMinutos;

// Validacion del horario de atencion: 07:00 a 22:00
let horarioValido = horaInicioMinutos >= 420 &&
                    horaInicioMinutos < 1320 &&
                    horaFinMinutos <= 1320;

let horaFinTurno = `${String(Math.floor(horaFinMinutos / 60)).padStart(2, "0")}:${String(horaFinMinutos % 60).padStart(2, "0")}`;

// Evaluacion de las condiciones
if (
    cuposDisponibles > 0 &&
    suscripcionActiva === true &&
    pagoConfirmado === true &&
    yaTieneReservaEseDia === false &&
    diaHabil === true &&
    horarioValido === true
) {
    reservaAutorizada = true;
    cuposDisponibles--;

    console.log(`[EXITO] Reserva autorizada. Cupos restantes: ${cuposDisponibles}`);

} else {
    console.log(`[RECHAZADO] No es posible reservar. Verifique su suscripcion, pago, horario o disponibilidad.`);
}


// =========================================================================
//  REGLA DE NEGOCIO 2: CALCULO DE DESCUENTOS Y TARIFA FINAL
//
// Una vez autorizada la reserva, el sistema verificará si el cliente ingresó
// el código promocional PROMOEO2026. Si el código es válido, se aplicará un
// descuento del 20% sobre el precio base del servicio seleccionado. Si el
// cliente no ingresa ningún código promocional, deberá abonar el importe
// original. En caso de ingresar un código incorrecto, el sistema informará
// que la promoción no es válida y mantendrá el precio sin descuentos.
// Finalmente, calculará el importe total que deberá abonar el cliente y
// mostrará un resumen con el precio base, el descuento aplicado y el precio
// final.
// =========================================================================

if (reservaAutorizada === true) {

    let porcentajeDescuento = 0;

    // Evaluacion del codigo promocional
    if (codigoCupon === "PROMOEO2026") {
        porcentajeDescuento = 0.20;

        console.log(`[BENEFICIO] Se aplico un descuento del 20% por codigo promocional.`);

    } else if (codigoCupon === "") {
        console.log(`[TARIFA ESTANDAR] No se registran descuentos aplicables.`);

    } else {
        console.log(`[AVISO] El codigo promocional ingresado no es valido.`);
    }

    // Calculos matematicos
    const montoDescuento = precioBase * porcentajeDescuento;
    const precioFinal = precioBase - montoDescuento;

    // Resumen de la reserva
    console.log(`
----------------------------------------------------
RESUMEN DE FACTURACION DE EO ATHLETIC
----------------------------------------------------
Cliente: ${nombreCliente}
Servicio: ${servicioSeleccionado}
Fecha: ${fechaTurno}
Horario: ${horaTurno} a ${horaFinTurno}
Precio base: $${precioBase}
Descuento aplicado: -$${montoDescuento}
TOTAL FINAL: $${precioFinal}
----------------------------------------------------
¡Reserva confirmada!
`);

} else {
    console.log(`Proceso finalizado sin confirmar la reserva.`);
}



//ESCENARIOS DE PRUEBA: 

//Escenario A:
// Cliente: Augusto Manjon
// Servicio: Entrenamiento funcional
// Fecha: 2026-12-10
// Horario: 18:00 a 19:00
// Precio base: $60000
// Descuento aplicado: -$12000
// TOTAL FINAL: $48000
// ----------------------------------------------------
// ¡Reserva confirmada!

//Escenario B:
// Cliente: Augusto Manjon
// Servicio: Entrenamiento funcional
// Fecha: 2026-12-10
// Horario: 18:00 a 19:00
// Precio base: $60000
// Descuento aplicado: -$0
// TOTAL FINAL: $60000
// ----------------------------------------------------
// ¡Reserva confirmada!


//Escenario C:
//[RECHAZADO] No es posible reservar. Verifique su suscripcion, pago, horario o disponibilidad.
//Proceso finalizado sin confirmar la reserva.