const formulario = document.getElementById("formularioInscripcion");
const fechaNacimiento = document.getElementById("fechaNacimiento");
if (fechaNacimiento) fechaNacimiento.max = new Date().toISOString().split("T")[0];

if (formulario) {
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    limpiarErrores();
    const ids = ["nombre", "apellido", "fechaNacimiento", "telefono", "email", "posicion", "experiencia"];
    let valido = true;

    ids.forEach((id) => {
      const campo = document.getElementById(id);
      const valor = campo.value.trim();
      let error = "";
      if (!valor) error = "Este campo es obligatorio.";
      else if (["nombre", "apellido"].includes(id) && valor.length < 3) error = "Escribe al menos 3 caracteres.";
      else if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) error = "Ingresa un correo electrónico válido.";
      else if (id === "telefono" && !/^\d{7,10}$/.test(valor)) error = "Ingresa entre 7 y 10 números.";
      else if (id === "fechaNacimiento" && new Date(valor + "T00:00:00") > new Date()) error = "La fecha no puede estar en el futuro.";

      if (error) { mostrarError(campo, error); valido = false; }
      else marcarCorrecto(campo);
    });

    const acepta = document.getElementById("aceptaDatos");
    if (!acepta.checked) {
      document.getElementById("errorAceptaDatos").textContent = "Debes aceptar el uso de datos para continuar.";
      valido = false;
    }

    const resultado = document.getElementById("mensajeExito");
    if (valido) {
      resultado.textContent = "✓ Datos validados. Esta demostración no envía ni guarda la inscripción; conecta un servidor para recibir solicitudes.";
      resultado.className = "";
    } else {
      resultado.textContent = "Revisa los campos marcados e inténtalo de nuevo.";
      resultado.className = "mensaje-error-final";
      const primerError = formulario.querySelector(".error, #aceptaDatos:not(:checked)");
      if (primerError) primerError.focus();
    }
  });

  function mostrarError(campo, mensaje) {
    campo.classList.add("error");
    campo.classList.remove("correcto");
    const nodo = document.getElementById("error" + campo.id.charAt(0).toUpperCase() + campo.id.slice(1));
    if (nodo) nodo.textContent = mensaje;
  }
  function marcarCorrecto(campo) {
    campo.classList.add("correcto");
    campo.classList.remove("error");
    const nodo = document.getElementById("error" + campo.id.charAt(0).toUpperCase() + campo.id.slice(1));
    if (nodo) nodo.textContent = "";
  }
  function limpiarErrores() {
    formulario.querySelectorAll(".error, .correcto").forEach(c => c.classList.remove("error", "correcto"));
    formulario.querySelectorAll(".mensaje-error").forEach(n => n.textContent = "");
    const resultado = document.getElementById("mensajeExito");
    resultado.textContent = "";
    resultado.className = "";
  }
}
