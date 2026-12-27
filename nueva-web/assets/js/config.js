/* ============================================================
   SEIKER — DATOS DE LA EMPRESA
   Teléfono, email, dirección y redes se cambian acá y se
   actualizan en todo el sitio (encabezado, pie y contacto).
   ⚠ Lo marcado REVISAR falta o hay que confirmarlo.
   ============================================================ */
(function () {
  "use strict";

  window.SEIKER_CONFIG = {
    marca: "Seiker",
    razonSocial: "Seiker Argentina S.A.",
    pais: "Argentina",

    contacto: {
      /* Vacío = no se muestra. Estaban los datos de ejemplo "Av. Rural 1200, Rosario, Santa Fe"
         y "+54 341 000-0000": se ocultaron hasta tener los reales. */
      direccion: "",                                     // REVISAR: falta la dirección real
      telefono: "",                                      // REVISAR: falta el teléfono real
      email: "info@seikeragro.com",                     // casilla de consultas: le llegan los formularios. REVISAR: confirmar dominio oficial
      horario: "Lunes a viernes, de 8:00 a 18:00 h",
      whatsapp: ""                                       // REVISAR: falta el número. Ej. "5493410000000" (sin + ni espacios)
    },

    /* Formulario de contacto: "formsubmit" envía cada consulta directo a contacto.email
       a través de FormSubmit (formsubmit.co), sin servidor propio ni cuenta.
       La primera vez llega a esa casilla un mail de FormSubmit con el botón
       "Activate Form": hay que abrirlo una sola vez. Vacío ("") = el formulario
       muestra el mail y un enlace que abre el correo del visitante con la consulta ya escrita. */
    formulario: "formsubmit",
    /* Código que FormSubmit mandó en el mail de activación para no mostrar el mail
       en el código de la página (frena el spam). Vacío = se usa contacto.email. */
    formularioClave: "8c3643286cf116931a93379e3529ba81",

    /* Dejar la URL vacía oculta el ícono. REVISAR: faltan las cuentas reales. */
    redes: {
      instagram: "https://www.instagram.com/seiker_ar/",
      facebook: "",
      linkedin: "",
      youtube: ""
    },

    /* Cifras de la franja oscura: [número, unidad, texto]. El "+" va solo si es "más de". */
    cifras: [
      // Hoy son 12 en la web: 6 fertilizantes, 5 de nutrición y 1 coadyuvante
      ["+10", "productos", "entre fertilizantes, nutrición y coadyuvantes"],
      // REVISAR: el horario es de lunes a viernes 8 a 18 h; propuesta: "24 h hábiles" (no aplicado)
      ["24", "h", "de respuesta técnica"],
      ["5", "años", "de garantía en caudalímetros"]
    ]
  };
})();
