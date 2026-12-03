
const USUARIO_PARQUEADERO = "daniel_parqueadero"
const CLAVE_PARQUEADERO = "Parqueodaniel1920"

function verificarIngresoParqueadero() {

    let intentosFallidos = 0
    let ingresoAutorizado = false;

    do {

        let usuario = prompt("Ingrese su usuario:")
        let clave = prompt("Ingrese su contraseña:")

        if (usuario === USUARIO_PARQUEADERO && clave === CLAVE_PARQUEADERO) {

            alert("Bienvenido al parqueadero Daniel.")
            ingresoAutorizado = true

        } else {

            intentosFallidos++

            if (intentosFallidos < 3) {

                alert("Datos incorrectos. Intentos restantes: " + (3 - intentosFallidos))

            } else {

                alert("Acceso bloqueado.")

            }
        }

    } while (intentosFallidos < 3 && !ingresoAutorizado)

    return ingresoAutorizado

    
const calcularEspaciosDisponibles = (capacidad, ocupados) => {
    return capacidad - ocupados
}

const calcularCostoEstacionamiento = (horas, tarifa) => {
    return horas * tarifa
}

function administrarParqueadero() {

    let opcion
    let registroVehiculos = []
    let capacidadParqueadero = 10
    let tarifaPorHora = 3000

    do {

        opcion = prompt(
            "PARQUEADERO DANIEL\n\n" +
            "1. Ingresar vehículo\n" +
            "2. Retirar vehículo\n" +
            "3. Consultar vehículos\n" +
            "4. Consultar espacios disponibles\n" +
            "5. Calcular costo de estacionamiento\n" +
            "6. Salir\n\n" +
            "Seleccione una opción:"
        )

        if (opcion === "1") {

            if (registroVehiculos.length < capacidadParqueadero) {

                let placa = prompt("Ingrese la placa del vehículo:")

                if (placa !== null && placa.trim() !== "") {

                    placa = placa.trim().toUpperCase()

                    if (!registroVehiculos.includes(placa)) {

                        registroVehiculos.push(placa)
                        alert("Vehículo ingresado correctamente.")

                    } else {

                        alert("Este vehículo ya está registrado.")

                    }

                } else {

                    alert("Ingrese una placa válida.")

                }

            } else {

                alert("El parqueadero está lleno.")

            }

        } else if (opcion === "2") {

            let placa = prompt("Ingrese la placa del vehículo:")

            if (placa !== null && placa.trim() !== "") {

                let posicion = registroVehiculos.indexOf(placa.trim().toUpperCase())

                if (posicion !== -1) {

                    registroVehiculos.splice(posicion, 1)
                    alert("Vehículo retirado correctamente.")

                } else {

                    alert("Vehículo no encontrado.")

                }

            } else {

                alert("Ingrese una placa válida.")

            }

        } else if (opcion === "3") {

            if (registroVehiculos.length > 0) {

                console.log("Vehículos estacionados:", registroVehiculos)
                alert("Consulta realizada. Revise la consola.")

            } else {

                alert("No hay vehículos estacionados.")

            }

        } else if (opcion === "4") {

            let disponibles = calcularEspaciosDisponibles(
                capacidadParqueadero,
                registroVehiculos.length
            );

            console.log("Espacios disponibles:", disponibles)
            alert("Espacios disponibles: " + disponibles)

        } else if (opcion === "5") {

            let horas = Number(prompt("Ingrese las horas de estacionamiento:"))

            if (Number.isFinite(horas) && horas > 0) {

                let total = calcularCostoEstacionamiento(horas, tarifaPorHora)

                console.log("Total a pagar:", total)
                alert("Total a pagar: $" + total)

            } else {

                alert("Ingrese una cantidad de horas válida.")

            }

        } else if (opcion !== "6") {

            alert("Opción no válida.")

        }

    } while (opcion !== "6")

    alert("Sistema de parqueadero cerrado.")

    }

    
function iniciarSistemaParqueadero() {

    if (verificarIngresoParqueadero() === true) {

        administrarParqueadero();

    } else {

        alert("No fue posible ingresar al parqueadero.");

    }

}

iniciarSistemaParqueadero();

}
