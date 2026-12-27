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

    /* Formulario de contacto: servicio que manda cada consulta a contacto.email, sin servidor propio.
       "web3forms"  = web3forms.com. En formularioClave va la "Access Key" que mandan por mail.
       "formsubmit" = formsubmit.co. En formularioClave va el código del mail de activación.
       ""           = se muestra el mail y un enlace que abre el correo con la consulta ya escrita.
       Las dos claves son públicas: identifican la casilla sin mostrarla (ver LEEME). */
    formulario: "web3forms",
    formularioClave: "89addc56-95dc-4be5-9609-93411096c479",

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
