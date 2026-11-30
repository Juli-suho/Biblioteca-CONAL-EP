/* =========================================================
   BIBLIOTECA CONALEP
   ACCESO DOCENTE
   FORMACIÓN ACADÉMICA · APRENDIZAJE
========================================================= */

document.addEventListener("DOMContentLoaded", iniciarAccesoDocente);

/* ---------------------------------------------------------
   CONFIGURACIÓN PROVISIONAL
--------------------------------------------------------- */

const ACCESO_DOCENTE_DEMO = {
    usuario: "docente",
    correo: "",
    password: "Conalep2026!"
};

const LOGO_DOCENTE = "recursos/logo-aguila.png";

/* ---------------------------------------------------------
   REGISTROS DE DEMOSTRACIÓN
--------------------------------------------------------- */

const MATERIALES_DOCENTE_DEMO = [];

/* ---------------------------------------------------------
   CORREO UTILIZADO EN LA RECUPERACIÓN SIMULADA
--------------------------------------------------------- */

let CORREO_RECUPERACION_DOCENTE = "";

/* ---------------------------------------------------------
   IMÁGENES LOCALES DE LAS CARRERAS
--------------------------------------------------------- */

const IMAGENES_DOCENTE = {
    "inteligencia-artificial": "recursos/carreras/9.png",
    "informatica": "recursos/carreras/10.png",
    "electricidad-industrial": "recursos/carreras/11.png",
    "refrigeracion": "recursos/carreras/12.png"
};

/* ---------------------------------------------------------
   CATEGORÍAS
--------------------------------------------------------- */

const CATEGORIAS_DOCENTE = {
    "inteligencia-artificial": "TECNOLOGÍA",
    "informatica": "SISTEMAS",
    "electricidad-industrial": "INDUSTRIA",
    "refrigeracion": "CLIMATIZACIÓN"
};

/* ---------------------------------------------------------
   DESCRIPCIONES
--------------------------------------------------------- */

const DESCRIPCIONES_DOCENTE = {
    "inteligencia-artificial":
        "Explora el análisis de datos, la automatización y los sistemas inteligentes.",

    "informatica":
        "Conoce el desarrollo de software, las redes y la administración de datos.",

    "electricidad-industrial":
        "Consulta temas relacionados con circuitos, instalaciones y control eléctrico.",

    "refrigeracion":
        "Explora sistemas de refrigeración, climatización y mantenimiento."
};

/* =========================================================
   INICIALIZACIÓN
========================================================= */

function iniciarAccesoDocente() {

    const seccion = document.getElementById("acerca");

    if (!seccion) {
        console.error("Acceso Docente: no se encontró #acerca.");
        return;
    }

    seccion.innerHTML = `
        <section class="teacher-section">
            <div class="teacher-wrap">

                <div id="teacher-app"></div>

                <footer class="teacher-footer">
                    BIBLIOTECA CONALEP
                    <span>·</span>
                    ÁREAS DEL CONOCIMIENTO
                </footer>

            </div>
        </section>
    `;

    const app = document.getElementById("teacher-app");

    app.addEventListener("click", manejarAccionesDocente);
    app.addEventListener("submit", manejarFormularioDocente);

    mostrarInicioSesionDocente();
}

/* =========================================================
   UTILIDADES
========================================================= */

function escaparDocente(valor) {

    return String(valor ?? "").replace(/[&<>"']/g, caracter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caracter]);

}

function cambiarVistaDocente(contenido, subir = true) {

    const app = document.getElementById("teacher-app");

    if (!app) return;

    app.innerHTML = contenido;

    if (subir) {

        const seccion = document.getElementById("acerca");

        if (seccion) {
            seccion.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }
}

/* =========================================================
   1. INICIO DE SESIÓN
========================================================= */

function mostrarInicioSesionDocente(precargar = false) {

    const correoPrecargado = precargar
        ? escaparDocente(ACCESO_DOCENTE_DEMO.correo)
        : "";

    const passwordPrecargada = precargar
        ? escaparDocente(ACCESO_DOCENTE_DEMO.password)
        : "";

    cambiarVistaDocente(`

        <div class="teacher-login-layout">

            <aside class="teacher-login-aside">

                <div class="teacher-brand">

                    <img
                        src="${LOGO_DOCENTE}"
                        alt="Logotipo de la biblioteca CONALEP"
                        class="teacher-login-logo">

                    <span class="teacher-brand-name">
                        BIBLIOTECA CONALEP
                    </span>

                </div>

                <div class="teacher-login-message">

                    <span class="teacher-eyebrow teacher-eyebrow-light">
                        FORMACIÓN ACADÉMICA
                    </span>

                    <div class="teacher-gold-line"></div>

                    <p>
                        Consulta tus asignaturas, planes de formación,
                        materiales de apoyo y proyectos académicos
                        desde un solo lugar.
                    </p>

                </div>

                <div class="teacher-aside-bottom">
                    <span>
                        EDUCACIÓN · CONOCIMIENTO · EXCELENCIA
                    </span>
                </div>

            </aside>

            <div class="teacher-login-card">

                <div class="teacher-login-card-heading">

                    <span class="teacher-eyebrow">
                        PLATAFORMA INSTITUCIONAL
                    </span>

                    <h3>Acceso docente</h3>

                    <p>
                        Ingresa con tus credenciales para continuar
                        al espacio académico.
                    </p>

                </div>

                <form
                    id="teacher-login-form"
                    class="teacher-login-form">

                    <label for="teacher-username">
                        Usuario o correo electrónico
                    </label>

                    <input
                        type="text"
                        id="teacher-username"
                        name="username"
                        placeholder="Escribe tu usuario"
                        value="${correoPrecargado}"
                        autocomplete="username"
                        required>

                    <label for="teacher-password">
                        Contraseña
                    </label>

                    <div class="teacher-password-field">

                        <input
                            type="password"
                            id="teacher-password"
                            name="password"
                            placeholder="Escribe tu contraseña"
                            value="${passwordPrecargada}"
                            autocomplete="current-password"
                            required>

                        <button
                            type="button"
                            class="teacher-password-toggle"
                            data-action="mostrar-password"
                            aria-label="Mostrar contraseña">
                            VER
                        </button>

                    </div>

                    <p
                        id="teacher-login-error"
                        class="teacher-login-error"
                        role="alert"
                        hidden>
                    </p>

                    <button
                        type="submit"
                        class="teacher-primary-button teacher-login-submit">

                        INICIAR SESIÓN
                        <span>→</span>

                    </button>

                </form>

                <div class="teacher-recovery-link" style="text-align:right; margin-top:16px;">

                    <button
                        type="button"
                        class="teacher-text-link"
                        data-action="recuperar">

                        ¿OLVIDASTE TU CONTRASEÑA? →

                    </button>

                </div>

                <div class="teacher-demo-note">

                    <strong>Acceso de demostración</strong>

                    <span>Usuario inicial: docente</span>
                    <span>Contraseña inicial: Conalep2026!</span>

                    <small>
                        Después de recuperar la contraseña,
                        podrás ingresar con tu correo y la nueva contraseña.
                    </small>

                </div>

                <div class="teacher-login-footer">
                    BIBLIOTECA VIRTUAL · ÁREA DOCENTE
                </div>

            </div>

        </div>

    `, false);
}

/* =========================================================
   2. RECUPERACIÓN DE CONTRASEÑA
========================================================= */

function mostrarRecuperacionDocente() {

    cambiarVistaDocente(`

        <div class="teacher-login-layout">

            <aside class="teacher-login-aside">

                <div class="teacher-brand">

                    <img
                        src="${LOGO_DOCENTE}"
                        alt="Logotipo de la biblioteca CONALEP"
                        class="teacher-login-logo">

                    <span class="teacher-brand-name">
                        BIBLIOTECA CONALEP
                    </span>

                </div>

                <div class="teacher-login-message">

                    <span class="teacher-eyebrow teacher-eyebrow-light">
                        ASISTENCIA DOCENTE
                    </span>

                    <div class="teacher-gold-line"></div>

                    <p>
                        Recupera el acceso a tu espacio académico
                        y continúa consultando tus materiales,
                        asignaturas y proyectos.
                    </p>

                </div>

                <div class="teacher-aside-bottom">
                    <span>
                        EDUCACIÓN · CONOCIMIENTO · EXCELENCIA
                    </span>
                </div>

            </aside>

            <div class="teacher-login-card">

                <div class="teacher-login-card-heading">

                    <span class="teacher-eyebrow">
                        PLATAFORMA INSTITUCIONAL
                    </span>

                    <h3>Recuperar contraseña</h3>

                    <p>
                        Ingresa el correo electrónico asociado
                        a tu cuenta docente para continuar.
                    </p>

                </div>

                <form
                    id="teacher-recovery-form"
                    class="teacher-login-form">

                    <label for="teacher-recovery-email">
                        Correo electrónico
                    </label>

                    <input
                        type="email"
                        id="teacher-recovery-email"
                        name="email"
                        placeholder="Escribe tu correo electrónico"
                        autocomplete="email"
                        required>

                    <button
                        type="submit"
                        class="teacher-primary-button teacher-login-submit">

                        ENVIAR SOLICITUD
                        <span>→</span>

                    </button>

                </form>

                <div style="text-align:center; margin-top:20px;">

                    <button
                        type="button"
                        class="teacher-text-link"
                        data-action="volver-login">

                        ← VOLVER AL INICIO DE SESIÓN

                    </button>

                </div>

                <div class="teacher-login-footer">
                    BIBLIOTECA VIRTUAL · ÁREA DOCENTE
                </div>

            </div>

        </div>

    `, false);
}

/* =========================================================
   3. CORREO DE RECUPERACIÓN SIMULADO
========================================================= */

function mostrarCorreoRecuperacionDocente() {

    cambiarVistaDocente(`

        <div class="teacher-login-layout">

            <aside class="teacher-login-aside">

                <div class="teacher-brand">

                    <img
                        src="${LOGO_DOCENTE}"
                        alt="Logotipo de la biblioteca CONALEP"
                        class="teacher-login-logo">

                    <span class="teacher-brand-name">
                        BIBLIOTECA CONALEP
                    </span>

                </div>

                <div class="teacher-login-message">

                    <span class="teacher-eyebrow teacher-eyebrow-light">
                        VERIFICACIÓN DE IDENTIDAD
                    </span>

                    <div class="teacher-gold-line"></div>

                    <p>
                        Hemos preparado un mensaje de recuperación
                        para continuar con el restablecimiento
                        de tu contraseña.
                    </p>

                </div>

                <div class="teacher-aside-bottom">
                    <span>
                        SEGURIDAD · PRIVACIDAD · CONFIANZA
                    </span>
                </div>

            </aside>

            <div class="teacher-login-card">

                <div class="teacher-login-card-heading">

                    <span class="teacher-eyebrow">
                        BANDEJA DE ENTRADA
                    </span>

                    <h3>Solicitud registrada</h3>

                    <p>
                        Tu solicitud de recuperación se registró
                        correctamente en esta demostración.
                    </p>

                </div>

                <div style="
                    margin-top:25px;
                    padding:18px;
                    border:1px solid #d8e2dc;
                    border-radius:12px;
                    background:#f1f5f2;
                    color:#263445;
                ">

                    <div style="
                        display:flex;
                        align-items:center;
                        justify-content:space-between;
                        gap:12px;
                        margin-bottom:20px;
                    ">

                        <strong style="
                            color:#104938;
                            font-size:12px;
                            letter-spacing:1px;
                        ">
                            CORREO ELECTRÓNICO
                        </strong>

                        <span style="
                            font-size:10px;
                            padding:6px 10px;
                            border-radius:20px;
                            background:#d9f3e3;
                            color:#16834a;
                            font-weight:bold;
                        ">
                            MENSAJE
                        </span>

                    </div>

                    <div style="
                        display:flex;
                        align-items:center;
                        gap:12px;
                        padding-bottom:16px;
                        border-bottom:1px solid #d8e2dc;
                    ">

                        <div style="
                            width:45px;
                            height:45px;
                            flex-shrink:0;
                            border-radius:50%;
                            display:flex;
                            align-items:center;
                            justify-content:center;
                            background:#16834a;
                            color:#ffffff;
                            font-size:21px;
                            font-weight:bold;
                        ">
                            B
                        </div>

                        <div style="min-width:0;">

                            <strong style="
                                display:block;
                                color:#183b2d;
                                font-size:15px;
                                font-weight:700;
                            ">
                                Biblioteca CONALEP
                            </strong>

                            <small style="
                                display:block;
                                color:#64748b;
                                font-size:12px;
                                margin-top:3px;
                                overflow-wrap:anywhere;
                            ">
                               Conalep@bibliotecaconalep.edu.mx
                            </small>

                        </div>

                    </div>

                    <div style="
                        padding:20px;
                        margin-top:16px;
                        background:#ffffff;
                        color:#263445;
                        border:1px solid #e2e8e4;
                        border-radius:10px;
                        text-align:left;
                    ">

                        <h3 style="
                            color:#104938;
                            margin:0 0 12px;
                            font-size:20px;
                        ">
                            Restablece tu contraseña
                        </h3>

                        <p style="
                            color:#64748b;
                            font-size:12px;
                            margin:0 0 18px;
                        ">
                            Para: ${escaparDocente(CORREO_RECUPERACION_DOCENTE)}
                        </p>

                        <p style="
                            color:#263445;
                            line-height:1.7;
                            font-size:14px;
                            margin:0;
                        ">
                            Hemos recibido una solicitud para restablecer
                            la contraseña de tu cuenta docente en la
                            Biblioteca Virtual CONALEP.
                        </p>

                        <p style="
                            color:#263445;
                            line-height:1.7;
                            font-size:14px;
                            margin-top:14px;
                        ">
                            Si realizaste esta solicitud, selecciona
                            el siguiente botón para crear una nueva
                            contraseña.
                        </p>

                        <button
                            type="button"
                            data-action="abrir-correo-recuperacion"
                            style="
                                width:100%;
                                margin-top:20px;
                                padding:14px 18px;
                                border:0;
                                border-radius:7px;
                                background:#16834a;
                                color:#ffffff;
                                font-weight:700;
                                font-size:12px;
                                letter-spacing:1px;
                                cursor:pointer;
                            ">

                            RESTABLECER MI CONTRASEÑA
                            <span>→</span>

                        </button>

                        <p style="
                            color:#64748b;
                            font-size:11px;
                            line-height:1.6;
                            margin:18px 0 0;
                        ">
                            Si no has solicitado esta recuperación,
                            repórtalo inmediatamente.
                        </p>

                    </div>

                </div>

                <div style="text-align:center; margin-top:20px;">

                    <button
                        type="button"
                        class="teacher-text-link"
                        data-action="volver-recuperacion">

                        ← VOLVER

                    </button>

                </div>

                <div class="teacher-login-footer">
                    BIBLIOTECA VIRTUAL · ÁREA DOCENTE
                </div>

            </div>

        </div>

    `, false);
}

/* =========================================================
   4. FORMULARIO PARA CREAR NUEVA CONTRASEÑA
========================================================= */

function mostrarFormularioNuevaContrasenaDocente() {

    cambiarVistaDocente(`

        <div class="teacher-login-layout">

            <aside class="teacher-login-aside">

                <div class="teacher-brand">

                    <img
                        src="${LOGO_DOCENTE}"
                        alt="Logotipo de la biblioteca CONALEP"
                        class="teacher-login-logo">

                    <span class="teacher-brand-name">
                        BIBLIOTECA CONALEP
                    </span>

                </div>

                <div class="teacher-login-message">

                    <span class="teacher-eyebrow teacher-eyebrow-light">
                        NUEVA CREDENCIAL
                    </span>

                    <div class="teacher-gold-line"></div>

                    <p>
                        Establece una contraseña segura para
                        proteger tu cuenta y continuar utilizando
                        los servicios de la biblioteca.
                    </p>

                </div>

                <div class="teacher-aside-bottom">
                    <span>
                        SEGURIDAD DE ACCESO DOCENTE
                    </span>
                </div>

            </aside>

            <div class="teacher-login-card">

                <div class="teacher-login-card-heading">

                    <span class="teacher-eyebrow">
                        RESTABLECIMIENTO DE CONTRASEÑA
                    </span>

                    <h3>Crear nueva contraseña</h3>

                    <p>
                        Introduce tu nueva contraseña y confírmala
                        para finalizar el proceso.
                    </p>

                </div>

                <form
                    id="teacher-reset-password-form"
                    class="teacher-login-form">

                    <label for="teacher-new-password">
                        Nueva contraseña
                    </label>

                    <div class="teacher-password-field">

                        <input
                            type="password"
                            id="teacher-new-password"
                            name="password"
                            placeholder="Introduce una nueva contraseña"
                            minlength="8"
                            autocomplete="new-password"
                            required>

                        <button
                            type="button"
                            class="teacher-password-toggle"
                            data-action="mostrar-nueva-password">
                            VER
                        </button>

                    </div>

                    <label for="teacher-confirm-password">
                        Confirmar nueva contraseña
                    </label>

                    <input
                        type="password"
                        id="teacher-confirm-password"
                        name="confirmPassword"
                        placeholder="Repite tu nueva contraseña"
                        minlength="8"
                        autocomplete="new-password"
                        required>

                    <div style="
                        font-size:12px;
                        opacity:.7;
                        line-height:1.7;
                        margin:8px 0 14px;
                    ">
                        Tu contraseña debe contener al menos
                        8 caracteres.
                    </div>

                    <p
                        id="teacher-reset-error"
                        class="teacher-login-error"
                        role="alert"
                        hidden>
                    </p>

                    <button
                        type="submit"
                        class="teacher-primary-button teacher-login-submit">

                        GUARDAR NUEVA CONTRASEÑA
                        <span>→</span>

                    </button>

                </form>

                <div class="teacher-login-footer">
                    BIBLIOTECA VIRTUAL · ÁREA DOCENTE
                </div>

            </div>

        </div>

    `, false);
}

/* =========================================================
   5. CONFIRMACIÓN DE RECUPERACIÓN EXITOSA
========================================================= */

function mostrarConfirmacionRecuperacionDocente() {

    cambiarVistaDocente(`

        <div class="teacher-login-layout">

            <aside class="teacher-login-aside">

                <div class="teacher-brand">

                    <img
                        src="${LOGO_DOCENTE}"
                        alt="Logotipo de la biblioteca CONALEP"
                        class="teacher-login-logo">

                    <span class="teacher-brand-name">
                        BIBLIOTECA CONALEP
                    </span>

                </div>

                <div class="teacher-login-message">

                    <span class="teacher-eyebrow teacher-eyebrow-light">
                        PROCESO COMPLETADO
                    </span>

                    <div class="teacher-gold-line"></div>

                    <p>
                        Tu proceso de recuperación ha finalizado.
                        Ya puedes continuar utilizando tu espacio
                        académico.
                    </p>

                </div>

                <div class="teacher-aside-bottom">
                    <span>
                        EDUCACIÓN · CONOCIMIENTO · EXCELENCIA
                    </span>
                </div>

            </aside>

            <div class="teacher-login-card">

                <div style="
                    width:76px;
                    height:76px;
                    border-radius:50%;
                    margin:0 auto 24px;
                    display:flex;
                    justify-content:center;
                    align-items:center;
                    background:rgba(55,150,105,.15);
                    border:1px solid rgba(55,150,105,.5);
                    color:#16834a;
                    font-size:38px;
                ">
                    ✓
                </div>

                <div class="teacher-login-card-heading">

                    <span class="teacher-eyebrow">
                        RECUPERACIÓN EXITOSA
                    </span>

                    <h3>¡Contraseña actualizada!</h3>

                    <p>
                        Tu nueva contraseña se ha registrado
                        correctamente en esta demostración.
                    </p>

                </div>

                <div class="teacher-demo-note">

                    <strong>
                        Todo está listo
                    </strong>

                    <span>
                        Correo de acceso: ${escaparDocente(CORREO_RECUPERACION_DOCENTE)}
                    </span>

                    <small>
                        Tu correo y nueva contraseña ya están preparados
                        en el formulario de inicio de sesión.
                    </small>

                </div>

                <button
                    type="button"
                    class="teacher-primary-button teacher-login-submit"
                    data-action="volver-login-recuperado">

                    INICIAR SESIÓN
                    <span>→</span>

                </button>

                <div class="teacher-login-footer">
                    BIBLIOTECA VIRTUAL · ÁREA DOCENTE
                </div>

            </div>

        </div>

    `, false);
}
/* =========================================================
   6. VALIDACIÓN DE FORMULARIOS
========================================================= */

function manejarFormularioDocente(evento) {

    const formulario = evento.target;

    /* -----------------------------------------
       SOLICITUD DE RECUPERACIÓN
    ----------------------------------------- */

    if (formulario.id === "teacher-recovery-form") {

        evento.preventDefault();

        const correo = document
            .getElementById("teacher-recovery-email")
            .value.trim();

        if (!correo) return;

        CORREO_RECUPERACION_DOCENTE = correo;

        mostrarCorreoRecuperacionDocente();

        return;
    }

    /* -----------------------------------------
       CREAR NUEVA CONTRASEÑA
    ----------------------------------------- */

    if (formulario.id === "teacher-reset-password-form") {

        evento.preventDefault();

        const password = document
            .getElementById("teacher-new-password")
            .value;

        const confirmPassword = document
            .getElementById("teacher-confirm-password")
            .value;

        const error = document.getElementById(
            "teacher-reset-error"
        );

        if (!error) return;

        error.hidden = false;

        if (password.length < 8) {

            error.textContent =
                "La contraseña debe contener al menos 8 caracteres.";

            return;
        }

        if (password !== confirmPassword) {

            error.textContent =
                "Las contraseñas no coinciden. Verifica ambas.";

            return;
        }

        /*
           GUARDAR LAS NUEVAS CREDENCIALES
           EN ESTA DEMOSTRACIÓN.
        */

        ACCESO_DOCENTE_DEMO.correo =
            CORREO_RECUPERACION_DOCENTE;

        ACCESO_DOCENTE_DEMO.password =
            password;

        error.hidden = true;

        mostrarConfirmacionRecuperacionDocente();

        return;
    }

    /* -----------------------------------------
       INICIO DE SESIÓN
    ----------------------------------------- */

    if (formulario.id === "teacher-login-form") {

        evento.preventDefault();

        const usuario = document
            .getElementById("teacher-username")
            .value.trim();

        const password = document
            .getElementById("teacher-password")
            .value;

        const error = document.getElementById(
            "teacher-login-error"
        );

        const usuarioValido =
            usuario === ACCESO_DOCENTE_DEMO.usuario ||
            (
                ACCESO_DOCENTE_DEMO.correo !== "" &&
                usuario.toLowerCase() ===
                ACCESO_DOCENTE_DEMO.correo.toLowerCase()
            );

        if (
            usuarioValido &&
            password === ACCESO_DOCENTE_DEMO.password
        ) {

            sessionStorage.setItem(
                "teacherDemoSession",
                "true"
            );

            mostrarCarrerasDocente();

        } else {

            error.textContent =
                "El usuario o la contraseña no son correctos. Verifica tus datos.";

            error.hidden = false;
        }

        return;
    }

    /* -----------------------------------------
       REGISTRO DE MATERIAL O PROYECTO
    ----------------------------------------- */

    if (
        formulario.id === "teacher-material-form" ||
        formulario.id === "teacher-project-form"
    ) {

        evento.preventDefault();

        registrarRecursoDocente(formulario);
    }
}

/* =========================================================
   7. REGISTRAR MATERIAL O PROYECTO
========================================================= */

function registrarRecursoDocente(formulario) {

    const esMaterial =
        formulario.id === "teacher-material-form";

    const tipoRegistro = esMaterial
        ? "material"
        : "proyecto";

    const careerId = formulario.dataset.career;

    const semesterNumber = Number(
        formulario.dataset.semester
    );

    const subjectIndex = Number(
        formulario.dataset.subject
    );

    const titulo = formulario
        .querySelector("[name='titulo']")
        .value.trim();

    const tipo = formulario
        .querySelector("[name='tipo']")
        .value;

    const unidad = formulario
        .querySelector("[name='unidad']")
        .value.trim();

    const descripcion = formulario
        .querySelector("[name='descripcion']")
        .value.trim();

    const fecha = formulario
        .querySelector("[name='fecha']")
        .value;

    const archivo = formulario
        .querySelector("[name='archivo']")
        .files[0];

    if (!archivo) {

        alert("Selecciona un archivo antes de guardar el registro.");
        return;
    }

    const extensionesPermitidas = [
        "pdf", "doc", "docx",
        "ppt", "pptx", "xls", "xlsx"
    ];

    const extension = archivo.name
        .split(".")
        .pop()
        .toLowerCase();

    if (!extensionesPermitidas.includes(extension)) {

        alert(
            "El formato del archivo no está permitido. Selecciona PDF, Word, PowerPoint o Excel."
        );

        return;
    }

    const docente = obtenerNombreDocente(
        careerId,
        semesterNumber,
        subjectIndex
    );

    const nuevoRegistro = {

        id: Date.now(),

        registro: tipoRegistro,

        carrera: careerId,

        semestre: semesterNumber,

        materia: subjectIndex,

        docente: docente,

        titulo: titulo,

        tipo: tipo,

        unidad: unidad,

        descripcion: descripcion,

        fecha: fecha,

        archivo: archivo.name,

        extension: extension.toUpperCase()

    };

    MATERIALES_DOCENTE_DEMO.push(nuevoRegistro);

    alert(
        esMaterial
            ? "¡Material registrado correctamente en la demostración!"
            : "¡Proyecto registrado correctamente en la demostración!"
    );

    mostrarRecursosDocente(
        tipoRegistro,
        careerId,
        semesterNumber,
        subjectIndex
    );
}

/* =========================================================
   8. ÁREAS DEL CONOCIMIENTO
========================================================= */

function obtenerCarrerasDocente() {

    if (typeof areasCareers === "undefined") {

        console.error(
            "No se encontró areasCareers en areas.js."
        );

        return [];
    }

    return Object.entries(areasCareers).map(([id, carrera]) => ({

        id,

        ...carrera,

        nombre: carrera.name || id

    }));
}

function mostrarCarrerasDocente() {

    const carreras = obtenerCarrerasDocente();

    cambiarVistaDocente(`

        <header class="teacher-page-heading">

            <span class="teacher-eyebrow">
                FORMACIÓN ACADÉMICA · APRENDIZAJE
            </span>

            <h2>Áreas del conocimiento</h2>

            <p>
                Selecciona una carrera para conocer sus áreas de formación,
                consultar los semestres y explorar las fichas académicas
                y materiales de apoyo disponibles.
            </p>

        </header>

        <div class="teacher-career-grid">

            ${carreras.map((carrera, index) => {

                const imagen =
                    IMAGENES_DOCENTE[carrera.id] ||
                    carrera.image ||
                    "";

                const categoria =
                    CATEGORIAS_DOCENTE[carrera.id] || "FORMACIÓN";

                const descripcion =
                    carrera.description ||
                    DESCRIPCIONES_DOCENTE[carrera.id] ||
                    "";

                return `

                    <article class="teacher-career-card">

                        <div class="teacher-career-image">

                            <img
                                src="${escaparDocente(imagen)}"
                                alt="${escaparDocente(carrera.nombre)}"
                                loading="lazy">

                            <span class="teacher-image-number">
                                0${index + 1}
                            </span>

                        </div>

                        <div class="teacher-career-content">

                            <span class="teacher-card-index">
                                ${categoria}
                            </span>

                            <h3>
                                ${escaparDocente(carrera.nombre)}
                            </h3>

                            <p>
                                ${escaparDocente(descripcion)}
                            </p>

                            <button
                                type="button"
                                class="teacher-text-link"
                                data-action="carrera"
                                data-career="${escaparDocente(carrera.id)}">

                                CONSULTAR CARRERA
                                <span>→</span>

                            </button>

                        </div>

                    </article>

                `;

            }).join("")}

        </div>

        <div class="teacher-page-bottom">

            <span>
                BIBLIOTECA CONALEP · ÁREAS DEL CONOCIMIENTO
            </span>

            <button
                type="button"
                class="teacher-logout-link"
                data-action="salir">

                CERRAR SESIÓN

            </button>

        </div>

    `);
}

/* =========================================================
   9. DETALLE DE CARRERA
========================================================= */

function obtenerCarreraDocente(careerId) {

    if (typeof areasCareers === "undefined") return null;

    return areasCareers[careerId] || null;
}

function mostrarDetalleCarreraDocente(careerId) {

    const carrera = obtenerCarreraDocente(careerId);

    if (!carrera) {
        mostrarCarrerasDocente();
        return;
    }

    const imagen =
        IMAGENES_DOCENTE[careerId] ||
        carrera.image ||
        "";

    const descripcion =
        carrera.description ||
        DESCRIPCIONES_DOCENTE[careerId] ||
        "";

    cambiarVistaDocente(`

        <div class="teacher-dashboard">

            <div class="teacher-dashboard-top">

                <span class="teacher-eyebrow">
                    FORMACIÓN ACADÉMICA · APRENDIZAJE
                </span>

                <button
                    type="button"
                    class="teacher-back-button"
                    data-action="carreras">

                    ← CAMBIAR DE CARRERA

                </button>

            </div>

            <div class="teacher-career-detail">

                <div class="teacher-career-detail-image">

                    <img
                        src="${escaparDocente(imagen)}"
                        alt="${escaparDocente(carrera.name)}">

                </div>

                <div class="teacher-career-detail-content">

                    <span class="teacher-eyebrow">
                        ÁREA DE FORMACIÓN
                    </span>

                    <h2>
                        ${escaparDocente(carrera.name)}
                    </h2>

                    <p>
                        ${escaparDocente(descripcion)}
                    </p>

                    <div class="teacher-detail-separator"></div>

                    <h3>SYLLABUS Y MATERIALES</h3>

                    <p>
                        Consulta el plan de formación, las asignaturas
                        y los recursos académicos de esta carrera.
                    </p>

                    <button
                        type="button"
                        class="teacher-primary-button teacher-detail-button"
                        data-action="syllabus"
                        data-career="${escaparDocente(careerId)}">

                        CONSULTAR PLAN DE FORMACIÓN
                        <span>→</span>

                    </button>

                </div>

            </div>

        </div>

    `);
}

/* =========================================================
   10. PLAN DE FORMACIÓN POR SEMESTRES
========================================================= */

function mostrarSemestresDocente(careerId) {

    const carrera = obtenerCarreraDocente(careerId);

    if (!carrera) {
        mostrarCarrerasDocente();
        return;
    }

    cambiarVistaDocente(`

        <div class="teacher-dashboard">

            <div class="teacher-dashboard-top">

                <div>

                    <span class="teacher-eyebrow">
                        ${escaparDocente(carrera.name)}
                    </span>

                    <h2 class="teacher-step-title">
                        Plan de formación por semestres
                    </h2>

                </div>

                <button
                    type="button"
                    class="teacher-back-button"
                    data-action="carrera"
                    data-career="${escaparDocente(careerId)}">

                    ← VOLVER A CARRERA

                </button>

            </div>

            <p class="teacher-step-description">
                Selecciona un semestre para consultar las materias,
                sus docentes y las fichas académicas disponibles.
            </p>

            <div class="teacher-semester-grid">

                ${[1, 2, 3, 4, 5, 6].map(numero => `

                    <button
                        type="button"
                        class="teacher-semester-card"
                        data-action="semestre"
                        data-career="${escaparDocente(careerId)}"
                        data-semester="${numero}">

                        <span class="teacher-card-index">
                            PLAN ACADÉMICO
                        </span>

                        <strong>
                            SEMESTRE ${numero}
                        </strong>

                        <small>
                            Consultar asignaturas →
                        </small>

                    </button>

                `).join("")}

            </div>

            <div class="teacher-notice">

                Los contenidos demostrativos deberán verificarse
                con el programa oficial correspondiente antes
                de su publicación institucional.

            </div>

        </div>

    `);
}

/* =========================================================
   11. CONSULTA DE MATERIAS
========================================================= */

function obtenerMateriasDocente(carrera, semesterNumber) {

    if (!carrera || !carrera.semesters) return [];

    const materias = carrera.semesters[semesterNumber];

    return Array.isArray(materias) ? materias : [];
}

function obtenerNombreMateriaDocente(materia) {

    if (typeof materia === "string") {
        return materia;
    }

    if (!materia || typeof materia !== "object") {
        return "Asignatura";
    }

    return materia.name ||
        materia.nombre ||
        materia.subject ||
        materia.materia ||
        "Asignatura";
}

function obtenerNombreDocente(
    careerId,
    semesterNumber,
    subjectIndex
) {

    if (typeof getTeacher === "function") {

        return getTeacher(
            careerId,
            semesterNumber,
            subjectIndex
        ) || "Docente pendiente de confirmar";
    }

    return "Docente pendiente de confirmar";
}

function mostrarMateriasDocente(careerId, semesterNumber) {

    const carrera = obtenerCarreraDocente(careerId);

    if (!carrera) {
        mostrarCarrerasDocente();
        return;
    }

    const materias = obtenerMateriasDocente(
        carrera,
        semesterNumber
    );

    cambiarVistaDocente(`

        <div class="teacher-dashboard">

            <div class="teacher-dashboard-top">

                <div>

                    <span class="teacher-eyebrow">
                        ${escaparDocente(carrera.name)}
                    </span>

                    <h2 class="teacher-step-title">
                        Semestre ${semesterNumber}
                    </h2>

                </div>

                <button
                    type="button"
                    class="teacher-back-button"
                    data-action="semestres"
                    data-career="${escaparDocente(careerId)}">

                    ← VOLVER A SEMESTRES

                </button>

            </div>

            <p class="teacher-step-description">
                Consulta las asignaturas, sus docentes y las fichas
                académicas disponibles para este semestre.
            </p>

            <div class="teacher-subject-list">

                ${materias.length ? materias.map((materia, index) => {

                    const nombre =
                        obtenerNombreMateriaDocente(materia);

                    const docente = obtenerNombreDocente(
                        careerId,
                        semesterNumber,
                        index
                    );

                    return `

                        <article class="teacher-subject-row">

                            <div class="teacher-subject-information">

                                <span class="teacher-card-index">
                                    ASIGNATURA ${String(index + 1).padStart(2, "0")}
                                </span>

                                <h3>
                                    ${escaparDocente(nombre)}
                                </h3>

                                <p>
                                    Docente:
                                    ${escaparDocente(docente)}
                                </p>

                            </div>

                            <button
                                type="button"
                                class="teacher-subject-button"
                                data-action="ficha"
                                data-career="${escaparDocente(careerId)}"
                                data-semester="${semesterNumber}"
                                data-subject="${index}">

                                CONSULTAR FICHA
                                <span>→</span>

                            </button>

                        </article>

                    `;

                }).join("") : `

                    <div class="teacher-empty">
                        No se encontraron materias para este semestre.
                    </div>

                `}

            </div>

        </div>

    `);
}
/* =========================================================
   12. FICHA ACADÉMICA
========================================================= */

function mostrarFichaDocente(
    careerId,
    semesterNumber,
    subjectIndex
) {

    const carrera = obtenerCarreraDocente(careerId);

    const materias = obtenerMateriasDocente(
        carrera,
        semesterNumber
    );

    const materia = materias[subjectIndex];

    if (materia === undefined || !carrera) {

        mostrarMateriasDocente(
            careerId,
            semesterNumber
        );

        return;
    }

    const nombre = obtenerNombreMateriaDocente(materia);

    const docente = obtenerNombreDocente(
        careerId,
        semesterNumber,
        subjectIndex
    );

    cambiarVistaDocente(`

        <div class="teacher-dashboard">

            <div class="teacher-dashboard-top">

                <div>

                    <span class="teacher-eyebrow">
                        FICHA ACADÉMICA
                    </span>

                    <h2 class="teacher-step-title">
                        ${escaparDocente(nombre)}
                    </h2>

                </div>

                <button
                    type="button"
                    class="teacher-back-button"
                    data-action="materias"
                    data-career="${escaparDocente(careerId)}"
                    data-semester="${semesterNumber}">

                    ← VOLVER A ASIGNATURAS

                </button>

            </div>

            <div class="teacher-content-panel">

                <span class="teacher-eyebrow">
                    INFORMACIÓN ACADÉMICA
                </span>

                <h3>
                    ${escaparDocente(nombre)}
                </h3>

                <div class="teacher-information-grid">

                    <div>
                        <span>CARRERA</span>
                        <strong>
                            ${escaparDocente(carrera.name)}
                        </strong>
                    </div>

                    <div>
                        <span>SEMESTRE</span>
                        <strong>${semesterNumber}</strong>
                    </div>

                    <div>
                        <span>DOCENTE</span>
                        <strong>
                            ${escaparDocente(docente)}
                        </strong>
                    </div>

                </div>

                <div class="teacher-notice">

                    La información académica detallada se mostrará
                    cuando se vinculen las fichas y documentos oficiales.

                </div>

            </div>

            <span class="teacher-step-kicker">
                RECURSOS DE LA ASIGNATURA
            </span>

            <div class="teacher-document-grid">

                <article class="teacher-document-card">

                    <span>01 · MATERIAL ACADÉMICO</span>

                    <h3>Material</h3>

                    <p>
                        Presentaciones, documentos y recursos
                        de apoyo de la asignatura.
                    </p>

                    <button
                        type="button"
                        class="teacher-primary-button"
                        data-action="material"
                        data-career="${escaparDocente(careerId)}"
                        data-semester="${semesterNumber}"
                        data-subject="${subjectIndex}">

                        CONSULTAR MATERIAL →

                    </button>

                </article>

                <article class="teacher-document-card">

                    <span>02 · TRABAJO ACADÉMICO</span>

                    <h3>Proyectos</h3>

                    <p>
                        Proyectos organizados por unidad,
                        tema y equipo de trabajo.
                    </p>

                    <button
                        type="button"
                        class="teacher-primary-button"
                        data-action="proyectos"
                        data-career="${escaparDocente(careerId)}"
                        data-semester="${semesterNumber}"
                        data-subject="${subjectIndex}">

                        CONSULTAR PROYECTOS →

                    </button>

                </article>

            </div>

        </div>

    `);
}

/* =========================================================
   13. FORMULARIO DINÁMICO DE RECURSOS
========================================================= */

function crearFormularioRecursoDocente(
    tipo,
    careerId,
    semesterNumber,
    subjectIndex
) {

    const esMaterial = tipo === "material";

    const idFormulario = esMaterial
        ? "teacher-material-form"
        : "teacher-project-form";

    const tituloFormulario = esMaterial
        ? "Agregar nuevo material"
        : "Registrar nuevo proyecto";

    const etiquetaTitulo = esMaterial
        ? "Nombre del material"
        : "Nombre del proyecto";

    const placeholderTitulo = esMaterial
        ? "Ej. Presentación del tema 1"
        : "Ej. Proyecto integrador de la unidad 1";

    const etiquetaTipo = esMaterial
        ? "Tipo de recurso"
        : "Tipo de proyecto";

    const opciones = esMaterial
        ? `
            <option value="Presentación">Presentación</option>
            <option value="Documento">Documento</option>
            <option value="Actividad">Actividad</option>
            <option value="Evidencia">Evidencia de aprendizaje</option>
            <option value="Guía de estudio">Guía de estudio</option>
            <option value="Otro">Otro</option>
        `
        : `
            <option value="Proyecto">Proyecto</option>
            <option value="Actividad">Actividad</option>
            <option value="Evidencia">Evidencia</option>
            <option value="Proyecto integrador">Proyecto integrador</option>
        `;

    return `

        <section class="teacher-upload-panel">

            <div class="teacher-upload-heading">

                <span class="teacher-eyebrow">
                    ADMINISTRACIÓN DE CONTENIDOS
                </span>

                <h3>
                    ${tituloFormulario}
                </h3>

                <p>
                    Completa los datos para registrar
                    ${esMaterial ? "un recurso académico" : "un proyecto académico"}.
                </p>

            </div>

            <form
                id="${idFormulario}"
                class="teacher-material-form"
                data-career="${escaparDocente(careerId)}"
                data-semester="${semesterNumber}"
                data-subject="${subjectIndex}">

                <div class="teacher-form-grid">

                    <div class="teacher-form-group">

                        <label for="${idFormulario}-titulo">
                            ${etiquetaTitulo}
                        </label>

                        <input
                            type="text"
                            id="${idFormulario}-titulo"
                            name="titulo"
                            placeholder="${placeholderTitulo}"
                            maxlength="120"
                            required>

                    </div>

                    <div class="teacher-form-group">

                        <label for="${idFormulario}-tipo">
                            ${etiquetaTipo}
                        </label>

                        <select
                            id="${idFormulario}-tipo"
                            name="tipo"
                            required>

                            <option value="">
                                Selecciona una opción
                            </option>

                            ${opciones}

                        </select>

                    </div>

                    <div class="teacher-form-group">

                        <label for="${idFormulario}-unidad">
                            Unidad o tema
                        </label>

                        <input
                            type="text"
                            id="${idFormulario}-unidad"
                            name="unidad"
                            placeholder="Ej. Unidad 1"
                            maxlength="100"
                            required>

                    </div>

                    <div class="teacher-form-group">

                        <label for="${idFormulario}-fecha">
                            Fecha de publicación
                        </label>

                        <input
                            type="date"
                            id="${idFormulario}-fecha"
                            name="fecha"
                            required>

                    </div>

                    <div class="teacher-form-group teacher-form-full">

                        <label for="${idFormulario}-descripcion">
                            Descripción e indicaciones para los alumnos
                        </label>

                        <textarea
                            id="${idFormulario}-descripcion"
                            name="descripcion"
                            rows="4"
                            placeholder="Escribe las instrucciones o información..."
                            maxlength="1000"
                            required></textarea>

                    </div>

                    <div class="teacher-form-group teacher-form-full">

                        <label for="${idFormulario}-archivo">
                            Archivo académico
                        </label>

                        <div class="teacher-file-upload">

                            <span class="teacher-file-icon">
                                ↑
                            </span>

                            <strong>
                                Seleccionar archivo
                            </strong>

                            <small>
                                PDF, Word, PowerPoint o Excel
                            </small>

                            <input
                                type="file"
                                id="${idFormulario}-archivo"
                                name="archivo"
                                accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx"
                                required>

                        </div>

                    </div>

                </div>

                <div class="teacher-upload-actions">

                    <button
                        type="reset"
                        class="teacher-secondary-button">

                        LIMPIAR FORMULARIO

                    </button>

                    <button
                        type="submit"
                        class="teacher-primary-button">

                        ${esMaterial ? "GUARDAR MATERIAL" : "REGISTRAR PROYECTO"}
                        <span>→</span>

                    </button>

                </div>

            </form>

            <div class="teacher-demo-disclaimer">

                <strong>
                    Modo de demostración
                </strong>

                <p>
                    Los registros se muestran temporalmente en esta página.
                    El archivo seleccionado permanece en el dispositivo
                    y no se envía a un servidor. La publicación institucional
                    y el almacenamiento permanente se habilitarán posteriormente.
                </p>

            </div>

        </section>

    `;
}

/* =========================================================
   14. TARJETAS DE RECURSOS REGISTRADOS
========================================================= */

function mostrarRegistrosDocente(materiales, esMaterial) {

    const titulo = esMaterial
        ? "Materiales registrados"
        : "Proyectos registrados";

    if (!materiales.length) {

        return `

            <div class="teacher-empty-materials">

                <span class="teacher-empty-icon">
                    +
                </span>

                <h4>
                    Todavía no hay ${esMaterial ? "materiales" : "proyectos"} registrados
                </h4>

                <p>
                    Cuando agregues ${esMaterial ? "un documento o presentación" : "un proyecto o actividad"},
                    aparecerá en esta sección.
                </p>

            </div>

        `;
    }

    return `

        <section class="teacher-published-section">

            <div class="teacher-upload-heading">

                <span class="teacher-eyebrow">
                    CONTENIDO DE LA ASIGNATURA
                </span>

                <h3>${titulo}</h3>

            </div>

            <div class="teacher-published-list">

                ${materiales.map(item => `

                    <article class="teacher-published-card">

                        <div class="teacher-published-icon">

                            <span>
                                ${escaparDocente(item.extension)}
                            </span>

                        </div>

                        <div class="teacher-published-information">

                            <span class="teacher-card-index">
                                ${escaparDocente(item.tipo)}
                            </span>

                            <h4>
                                ${escaparDocente(item.titulo)}
                            </h4>

                            <p>
                                ${escaparDocente(item.unidad)}
                            </p>

                            <p>
                                ${escaparDocente(item.descripcion)}
                            </p>

                            <small>
                                Archivo: ${escaparDocente(item.archivo)}
                            </small>

                            <small>
                                Publicado: ${escaparDocente(item.fecha)}
                            </small>

                        </div>

                        <span class="teacher-status-demo">
                            DEMOSTRACIÓN
                        </span>

                    </article>

                `).join("")}

            </div>

        </section>

    `;
}

/* =========================================================
   15. MATERIAL ACADÉMICO Y PROYECTOS
========================================================= */

function mostrarRecursosDocente(
    tipo,
    careerId,
    semesterNumber,
    subjectIndex
) {

    const carrera = obtenerCarreraDocente(careerId);

    const materias = obtenerMateriasDocente(
        carrera,
        semesterNumber
    );

    const materia = materias[subjectIndex];

    if (materia === undefined || !carrera) return;

    const nombre = obtenerNombreMateriaDocente(materia);

    const docente = obtenerNombreDocente(
        careerId,
        semesterNumber,
        subjectIndex
    );

    const esMaterial = tipo === "material";

    const registros = MATERIALES_DOCENTE_DEMO.filter(item =>

        item.registro === tipo &&
        item.carrera === careerId &&
        item.semestre === semesterNumber &&
        item.materia === subjectIndex

    );

    cambiarVistaDocente(`

        <div class="teacher-dashboard">

            <div class="teacher-dashboard-top">

                <div>

                    <span class="teacher-eyebrow">
                        ${esMaterial
                            ? "MATERIAL ACADÉMICO"
                            : "PROYECTOS ACADÉMICOS"}
                    </span>

                    <h2 class="teacher-step-title">
                        ${esMaterial
                            ? "Material de apoyo"
                            : "Proyectos"}
                    </h2>

                    <p>
                        ${escaparDocente(nombre)}
                    </p>

                </div>

                <button
                    type="button"
                    class="teacher-back-button"
                    data-action="ficha"
                    data-career="${escaparDocente(careerId)}"
                    data-semester="${semesterNumber}"
                    data-subject="${subjectIndex}">

                    ← VOLVER A FICHA

                </button>

            </div>

            <section class="teacher-welcome-panel">

                <span class="teacher-eyebrow">
                    ESPACIO DE TRABAJO DOCENTE
                </span>

                <h3>
                    Bienvenido, docente
                </h3>

                <strong>
                    ${escaparDocente(docente)}
                </strong>

                <p>
                    Desde este espacio puedes organizar,
                    registrar y administrar
                    ${esMaterial
                        ? "los recursos de aprendizaje"
                        : "los proyectos y actividades"}
                    de tu asignatura.
                </p>

            </section>

            <div class="teacher-content-panel">

                <span class="teacher-eyebrow">
                    ${esMaterial
                        ? "RECURSOS DE APRENDIZAJE"
                        : "TRABAJO POR UNIDADES"}
                </span>

                <h3>
                    ${esMaterial
                        ? "Documentos y presentaciones"
                        : "Proyectos por unidad y tema"}
                </h3>

                <p>
                    ${esMaterial
                        ? "En este espacio se organizarán las presentaciones, documentos, actividades y evidencias correspondientes a esta asignatura."
                        : "En este espacio se organizarán los proyectos, actividades y evidencias correspondientes a cada unidad y tema."}
                </p>

            </div>

            ${crearFormularioRecursoDocente(
                tipo,
                careerId,
                semesterNumber,
                subjectIndex
            )}

            ${mostrarRegistrosDocente(
                registros,
                esMaterial
            )}

        </div>

    `);
}

/* =========================================================
   16. BOTONES Y NAVEGACIÓN
========================================================= */

function manejarAccionesDocente(evento) {

    const boton = evento.target.closest("[data-action]");

    if (!boton) return;

    const accion = boton.dataset.action;

    const carrera = boton.dataset.career;

    const semestre = Number(boton.dataset.semester);

    const materia = Number(boton.dataset.subject);

    switch (accion) {

        /* -----------------------------------------
           RECUPERACIÓN DE CONTRASEÑA
        ----------------------------------------- */

        case "recuperar":

            mostrarRecuperacionDocente();

            break;

        case "volver-login":

            mostrarInicioSesionDocente();

            break;

        case "volver-login-recuperado":

            mostrarInicioSesionDocente(true);

            break;

        case "volver-recuperacion":

            mostrarRecuperacionDocente();

            break;

        case "abrir-correo-recuperacion":

            mostrarFormularioNuevaContrasenaDocente();

            break;

        /* -----------------------------------------
           MOSTRAR / OCULTAR CONTRASEÑAS
        ----------------------------------------- */

        case "mostrar-password": {

            const campo = document.getElementById(
                "teacher-password"
            );

            if (!campo) return;

            const visible = campo.type === "text";

            campo.type = visible ? "password" : "text";

            boton.textContent = visible
                ? "VER"
                : "OCULTAR";

            boton.setAttribute(
                "aria-label",
                visible
                    ? "Mostrar contraseña"
                    : "Ocultar contraseña"
            );

            break;
        }

        case "mostrar-nueva-password": {

            const campo = document.getElementById(
                "teacher-new-password"
            );

            if (!campo) return;

            const visible = campo.type === "text";

            campo.type = visible ? "password" : "text";

            boton.textContent = visible
                ? "VER"
                : "OCULTAR";

            boton.setAttribute(
                "aria-label",
                visible
                    ? "Mostrar nueva contraseña"
                    : "Ocultar nueva contraseña"
            );

            break;
        }

        /* -----------------------------------------
           CERRAR SESIÓN
        ----------------------------------------- */

        case "salir":

            sessionStorage.removeItem(
                "teacherDemoSession"
            );

            mostrarInicioSesionDocente();

            break;

        /* -----------------------------------------
           NAVEGACIÓN ACADÉMICA
        ----------------------------------------- */

        case "carreras":

            mostrarCarrerasDocente();

            break;

        case "carrera":

            mostrarDetalleCarreraDocente(carrera);

            break;

        case "syllabus":
        case "semestres":

            mostrarSemestresDocente(carrera);

            break;

        case "semestre":

            mostrarMateriasDocente(
                carrera,
                semestre
            );

            break;

        case "materias":

            mostrarMateriasDocente(
                carrera,
                semestre
            );

            break;

        case "ficha":

            mostrarFichaDocente(
                carrera,
                semestre,
                materia
            );

            break;

        case "material":

            mostrarRecursosDocente(
                "material",
                carrera,
                semestre,
                materia
            );

            break;

        case "proyectos":

            mostrarRecursosDocente(
                "proyecto",
                carrera,
                semestre,
                materia
            );

            break;
    }
}