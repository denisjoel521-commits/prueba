const arrayHobbies = [];

const usuario = {
    username: "",
    password: "",
    direccion: "",
    comuna: "",
    telefono: "",
    url: "",
    hobbies: []
};

function validar() {
    const usernameValido   = validarUsername();
    const passwordValido   = validarPassword();
    const rePasswordValido = validarRePassword();
    const direccionValida  = validarDireccion();
    const comunaValida     = validarComuna();
    const telefonoValido   = validarTelefono();
    const urlValida        = validarUrl();
    const hobbiesValidos   = validarHobbies();

    if (usernameValido && passwordValido && rePasswordValido &&
        direccionValida && comunaValida && telefonoValido &&
        urlValida && hobbiesValidos) {

        usuario.username  = document.getElementById("username").value;
        usuario.password  = document.getElementById("password").value;
        usuario.direccion = document.getElementById("direccion").value;
        usuario.comuna    = document.getElementById("comuna").value;
        usuario.telefono  = document.getElementById("telefono").value;
        usuario.url       = document.getElementById("url").value;
        usuario.hobbies   = arrayHobbies.slice();

        return true;
    }
    return false;
}

function validarUsername() {
    const input    = document.getElementById("username");
    const div      = document.getElementById("username-msg");
    const username = input.value.trim();

    if (username === "") {
        mostrarError(div, "El nombre de usuario es obligatorio.");
        return false;
    }
    if (username.length < 5 || username.length > 10) {
        mostrarError(div, "El nombre de usuario debe tener entre 5 y 10 caracteres.");
        return false;
    }

    const primerChar = username[0];
    if (!esLetra(primerChar)) {
        mostrarError(div, "El nombre de usuario debe comenzar con una letra.");
        return false;
    }

    let encontroDigito = false;
    for (let i = 0; i < username.length; i++) {
        const c = username[i];
        if (esDigito(c)) {
            encontroDigito = true;
        } else if (esLetra(c)) {
            if (encontroDigito) {
                mostrarError(div, "Los dígitos solo pueden aparecer al final del nombre de usuario.");
                return false;
            }
        } else {
            mostrarError(div, "El nombre de usuario no puede contener caracteres especiales ni acentos.");
            return false;
        }
    }

    limpiarError(div);
    return true;
}

function validarPassword() {
    const input    = document.getElementById("password");
    const div      = document.getElementById("password-msg");
    const password = input.value;
    const username = document.getElementById("username").value.trim();

    if (password === "") {
        mostrarError(div, "La contraseña es obligatoria.");
        return false;
    }
    if (password.length < 3 || password.length > 6) {
        mostrarError(div, "La contraseña debe tener entre 3 y 6 caracteres.");
        return false;
    }

    let tieneLetra  = false;
    let tieneDigito = false;
    for (let i = 0; i < password.length; i++) {
        if (esLetra(password[i]))  tieneLetra  = true;
        if (esDigito(password[i])) tieneDigito = true;
    }
    if (!tieneLetra) {
        mostrarError(div, "La contraseña debe contener al menos una letra.");
        return false;
    }
    if (!tieneDigito) {
        mostrarError(div, "La contraseña debe contener al menos un dígito.");
        return false;
    }

    if (username !== "" && contieneSubcadena(password.toLowerCase(), username.toLowerCase())) {
        mostrarError(div, "La contraseña no puede contener el nombre de usuario.");
        return false;
    }

    limpiarError(div);
    return true;
}

function validarRePassword() {
    const input      = document.getElementById("re-password");
    const div        = document.getElementById("re-password-msg");
    const rePassword = input.value;
    const password   = document.getElementById("password").value;

    if (rePassword === "") {
        mostrarError(div, "Debe confirmar su contraseña.");
        return false;
    }
    if (rePassword !== password) {
        mostrarError(div, "Las contraseñas no coinciden.");
        return false;
    }

    limpiarError(div);
    return true;
}

function validarDireccion() {
    const input     = document.getElementById("direccion");
    const div       = document.getElementById("direccion-msg");
    const direccion = input.value.trim();

    if (direccion === "") {
        mostrarError(div, "La dirección es obligatoria.");
        return false;
    }

    limpiarError(div);
    return true;
}

function validarComuna() {
    const select = document.getElementById("comuna");
    const div    = document.getElementById("comuna-msg");
    const comuna = select.value;

    if (comuna === "") {
        mostrarError(div, "Debe seleccionar una comuna.");
        return false;
    }

    limpiarError(div);
    return true;
}

function validarTelefono() {
    const input    = document.getElementById("telefono");
    const div      = document.getElementById("telefono-msg");
    const telefono = input.value.trim();

    if (telefono === "") {
        mostrarError(div, "El número de teléfono es obligatorio.");
        return false;
    }

    let inicio = 0;
    if (telefono[0] === "+") {
        inicio = 1;
    }

       let conteoDigitos = 0;
    for (let i = inicio; i < telefono.length; i++) {
        const c = telefono[i];
        if (esDigito(c)) {
            conteoDigitos++;
        } else if (c !== " " && c !== "-") {
            mostrarError(div, "El teléfono solo puede contener dígitos, espacios, guiones y un '+' al inicio.");
            return false;
        }
    }

    if (conteoDigitos < 7 || conteoDigitos > 15) {
        mostrarError(div, "El número de teléfono debe tener entre 7 y 15 dígitos.");
        return false;
    }

    limpiarError(div);
    return true;
}

function validarUrl() {
    const input = document.getElementById("url");
    const div   = document.getElementById("url-msg");
    const url   = input.value.trim();

      if (url === "") {
        limpiarError(div);
        return true;
    }

      const prefijoHttp  = "http://";
    const prefijoHttps = "https://";
    let resto = "";

    if (contieneSubcadena(url, prefijoHttps) && url.indexOf(prefijoHttps) === 0) {
        resto = url.substring(prefijoHttps.length);
    } else if (contieneSubcadena(url, prefijoHttp) && url.indexOf(prefijoHttp) === 0) {
        resto = url.substring(prefijoHttp.length);
    } else {
        mostrarError(div, "La URL debe comenzar con http:// o https://");
        return false;
    }

     if (resto === "" || resto.indexOf(".") === -1) {
        mostrarError(div, "La URL no es válida. Ej: https://mipagina.cl");
        return false;
    }

     if (resto[0] === "." || resto[resto.length - 1] === ".") {
        mostrarError(div, "La URL no es válida. Ej: https://mipagina.cl");
        return false;
    }

    limpiarError(div);
    return true;
}

function validarHobbies() {
    const div = document.getElementById("hobby-list-msg");

    if (arrayHobbies.length < 2) {
        mostrarError(div, "Debe agregar al menos 2 aficiones.");
        return false;
    }

    limpiarError(div);
    return true;
}
    const input    = document.getElementById("hobby");
    const div      = document.getElementById("hobby-msg");
    const hobby    = input.value.trim();

    if (hobby === "") {
        mostrarError(div, "Ingrese una afición antes de agregar.");
        return;
    }
    for (let i = 0; i < arrayHobbies.length; i++) {
        if (arrayHobbies[i].toLowerCase() === hobby.toLowerCase()) {
            mostrarError(div, "Esa afición ya fue agregada.");
            return;
        }
    }
function agregarHobby() {
    arrayHobbies.push(hobby);
    actualizarListaHobbies();
    limpiarError(div);
    limpiarError(document.getElementById("hobby-list-msg"));
    input.value = "";
}

function actualizarListaHobbies() {
    const ul = document.getElementById("hobby-list");
    ul.innerHTML = "";

    for (let i = 0; i < arrayHobbies.length; i++) {
        const li     = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        const texto   = document.createElement("span");
        texto.innerText = arrayHobbies[i];

        const boton   = document.createElement("button");
        boton.innerText  = "✕";
        boton.className  = "btn btn-sm btn-danger";
        boton.type       = "button";
        boton.setAttribute("data-index", i);
        boton.onclick    = function () {
            eliminarHobby(parseInt(this.getAttribute("data-index")));
        };

        li.appendChild(texto);
        li.appendChild(boton);
        ul.appendChild(li);
    }
}

function eliminarHobby(index) {
    arrayHobbies.splice(index, 1);
    actualizarListaHobbies();
}

function limpiar() {
    arrayHobbies.length = 0;
    actualizarListaHobbies();

    const ids = ["username-msg", "password-msg", "re-password-msg",
                 "direccion-msg", "comuna-msg", "telefono-msg",
                 "url-msg", "hobby-msg", "hobby-list-msg"];

    for (let i = 0; i < ids.length; i++) {
        limpiarError(document.getElementById(ids[i]));
    }
}

function mostrarError(div, mensaje) {
    div.innerText = mensaje;
}

function limpiarError(div) {
    div.innerText = "";
}

function esLetra(c) {
    const codigo = c.charCodeAt(0);
    return (codigo >= 65 && codigo <= 90) || (codigo >= 97 && codigo <= 122);
}
function esDigito(c) {
    const codigo = c.charCodeAt(0);
    return codigo >= 48 && codigo <= 57;
}
function contieneSubcadena(cadena, sub) {
    return cadena.indexOf(sub) !== -1;
}