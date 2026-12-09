
// Seleccionamos el formulario y el espacio para mostrar mensajes
const formulario = document.getElementById("formulario-contacto");
const respuesta = document.getElementById("respuesta-formulario");

// Escuchamos cuando el usuario intenta enviar el formulario
formulario.addEventListener("submit", function(event) {

    // Evitamos que la página se recargue
    event.preventDefault();

    // Verificamos que los campos sean válidos
    if (formulario.checkValidity()) {

        respuesta.textContent =
            "¡Gracias por contactarnos! Tu mensaje ha sido registrado correctamente.";

        // Limpiamos los campos
        formulario.reset();

    } else {

        // Mostramos los mensajes de validación del navegador
        formulario.reportValidity();

    }

});
