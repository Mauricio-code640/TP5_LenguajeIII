let formulario = document.getElementById('miFormulario');
let cajaErrores = document.getElementById('zona-errores');
let cajaExito = document.getElementById('mensajeExito');

formulario.addEventListener('submit', function(e) {
    e.preventDefault(); 

    let nombre = document.getElementById('nomUser').value.trim();
    let apellido = document.getElementById('apeUser').value.trim();
    let email = document.getElementById('correoUser').value.trim();
    let fecha = document.getElementById('fechaUser').value;
    let p1 = document.getElementById('passUno').value;
    let p2 = document.getElementById('passDos').value;

    let erroresEncontrados = "";

    if (nombre === "" || apellido === "" || email === "" || fecha === "" || p1 === "" || p2 === "") {
        erroresEncontrados += "• Faltan completar campos obligatorios.\n";
    }

    let soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$/;
    
    if (nombre !== "") {
        if (nombre.length <= 3) {
            erroresEncontrados += "• El nombre debe tener más de 3 letras.\n";
        } else if (!soloLetras.test(nombre)) {
            erroresEncontrados += "• El nombre solo puede contener letras.\n";
        }
    }

    if (apellido !== "") {
        if (apellido.length <= 3) {
            erroresEncontrados += "• El apellido debe tener más de 3 letras.\n";
        } else if (!soloLetras.test(apellido)) {
            erroresEncontrados += "• El apellido solo puede contener letras.\n";
        }
    }

    if (email !== "") {
        if (!email.endsWith("@ucasal.edu.ar") && !email.endsWith("@ucasal")) {
            erroresEncontrados += "• Use un correo de la UCASAL (@ucasal o @ucasal.edu.ar).\n";
        }
    }

    if (fecha !== "") {
        let naci = new Date(fecha);
        let hoy = new Date();
        let edad = hoy.getFullYear() - naci.getFullYear();
        
        let mesActual = hoy.getMonth();
        let mesNaci = naci.getMonth();
        
        if (mesActual < mesNaci || (mesActual === mesNaci && hoy.getDate() < naci.getDate())) {
            edad = edad - 1;
        }

        if (edad < 18) {
            erroresEncontrados += "• Debes ser mayor de 18 años.\n";
        } else if (edad > 40) {
            erroresEncontrados += "• Debes ser menor de 40 años.\n";
        }
    }

    if (p1 !== "" && p2 !== "") {
        if (p1 !== p2) {
            erroresEncontrados += "• Las contraseñas ingresadas no coinciden.\n";
        }
    }

    let passCifrada = "";
    if (p1 !== "") {
        for (let i = 0; i < p1.length; i++) {
            passCifrada += "*";
        }
    }

    if (erroresEncontrados !== "") {
        cajaErrores.innerText = erroresEncontrados;
        cajaErrores.style.display = "block";
        cajaExito.style.display = "none";
    } else {
        cajaErrores.style.display = "none";
        cajaExito.innerText = "¡Registro completado con éxito!\nContraseña guardada: " + passCifrada;
        cajaExito.style.display = "block";
        formulario.reset();
    }
});