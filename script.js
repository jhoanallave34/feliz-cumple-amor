/* =====================================================
   FELIZ CUMPLEAÑOS - CÉSAR CRUZ ❤️
   JAVASCRIPT COMPLETO
===================================================== */


/* =====================================================
   ELEMENTOS
===================================================== */

const musica = document.getElementById("musica");
const inicio = document.querySelector(".inicio");
const sorpresa = document.getElementById("sorpresa");
const modalCarta = document.getElementById("modalCarta");
const modalTorta = document.getElementById("modalTorta");


/* =====================================================
   CONFIGURACIÓN DE MÚSICA
===================================================== */

if (musica) {

    musica.volume = 0.35;

}


/* =====================================================
   INTENTAR INICIAR MÚSICA AL ENTRAR
===================================================== */

window.addEventListener("load", function () {

    if (!musica) {
        return;
    }

    musica.volume = 0.35;

    musica.play()
        .then(function () {

            actualizarBotonMusica(true);

        })
        .catch(function () {

            /*
             El navegador puede bloquear
             el sonido automático.

             Si ocurre, se podrá activar
             con el botón de música.
            */

            actualizarBotonMusica(false);

        });

});


/* =====================================================
   ABRIR LA SORPRESA
===================================================== */

function abrirSorpresa() {

    if (inicio) {

        inicio.style.display = "none";

    }

    if (sorpresa) {

        sorpresa.classList.add("activa");

    }

    crearCorazones(20);

}


/* =====================================================
   CONTROLAR MÚSICA
===================================================== */

function controlarMusica() {

    if (!musica) {
        return;
    }


    if (musica.paused) {

        musica.play()
            .then(function () {

                actualizarBotonMusica(true);

            })
            .catch(function () {

                console.log(
                    "No se pudo reproducir la música."
                );

            });

    }

    else {

        musica.pause();

        actualizarBotonMusica(false);

    }

}


/* =====================================================
   ACTUALIZAR BOTÓN DE MÚSICA
===================================================== */

function actualizarBotonMusica(sonando) {

    const boton =
        document.querySelector(".boton-musica");


    if (!boton) {
        return;
    }


    if (sonando) {

        boton.innerHTML =
            "🔊 Música: ON";

    }

    else {

        boton.innerHTML =
            "🔇 Música: OFF";

    }

}


/* =====================================================
   ABRIR CARTA
===================================================== */

function mostrarCarta() {

    if (!modalCarta) {
        return;
    }

    modalCarta.classList.add("activo");

    crearCorazones(15);

}


/* =====================================================
   CERRAR CARTA
===================================================== */

function cerrarCarta() {

    if (!modalCarta) {
        return;
    }

    modalCarta.classList.remove("activo");

}


/* =====================================================
   ABRIR TORTA
===================================================== */

function mostrarTorta() {

    if (!modalTorta) {
        return;
    }

    modalTorta.classList.add("activo");

    crearCorazones(12);

}


/* =====================================================
   CERRAR TORTA
===================================================== */

function cerrarTorta() {

    if (!modalTorta) {
        return;
    }

    modalTorta.classList.remove("activo");

}


/* =====================================================
   FRASES DE LAS 4 FOTOS ❤️
===================================================== */

const frasesAmor = [

    "Contigo, hasta los días normales se vuelven especiales. ❤️",

    "No necesito un lugar perfecto, solo necesito estar contigo. 💕",

    "De todos mis regalos, tú eres mi favorito. 💗",

    "Si pudiera elegir otra vez, volvería a elegirte a ti. ❤️"

];


/* =====================================================
   PRESIONAR UNA FOTO
===================================================== */

function mostrarFrase(numero) {

    const frase = frasesAmor[numero];


    if (!frase) {
        return;
    }


    /* Crear ventana */

    const mensaje =
        document.createElement("div");


    mensaje.className =
        "mensaje-amor";


    mensaje.innerHTML = `

        <div class="mensaje-amor-contenido">

            <div class="corazon-mensaje">
                ❤️
            </div>

            <p>
                ${frase}
            </p>

            <button
                onclick="cerrarFrase(this)"
            >
                Cerrar ❤️
            </button>

        </div>

    `;


    document.body.appendChild(
        mensaje
    );


    crearCorazones(10);

}


/* =====================================================
   CERRAR FRASE
===================================================== */

function cerrarFrase(boton) {

    const mensaje =
        boton.closest(
            ".mensaje-amor"
        );


    if (!mensaje) {
        return;
    }


    mensaje.classList.add(
        "cerrando"
    );


    setTimeout(function () {

        mensaje.remove();

    }, 300);

}


/* =====================================================
   CELEBRAR CUMPLEAÑOS 🎂
===================================================== */

function celebrar() {

    crearCorazones(45);

    crearConfeti(100);


    const boton =
        document.querySelector(
            ".torta-contenedor .boton-principal"
        );


    if (boton) {

        boton.innerHTML =
            "❤️ ¡Feliz cumpleaños César! ❤️";


        setTimeout(function () {

            boton.innerHTML =
                "✨ Celebrar ✨";

        }, 4000);

    }

}


/* =====================================================
   CREAR CORAZONES FLOTANDO ❤️
===================================================== */

function crearCorazones(cantidad) {

    for (
        let i = 0;
        i < cantidad;
        i++
    ) {

        const corazon =
            document.createElement("div");


        const tipos = [

            "❤️",
            "💕",
            "💗",
            "💖",
            "💓",
            "💘"

        ];


        corazon.innerHTML =
            tipos[
                Math.floor(
                    Math.random() *
                    tipos.length
                )
            ];


        corazon.style.position =
            "fixed";


        corazon.style.left =
            Math.random() * 100 + "vw";


        corazon.style.top =
            "100vh";


        corazon.style.fontSize =
            (15 + Math.random() * 30) +
            "px";


        corazon.style.zIndex =
            "100";


        corazon.style.pointerEvents =
            "none";


        corazon.style.filter =
            "drop-shadow(0 0 8px rgba(255,40,120,.7))";


        document.body.appendChild(
            corazon
        );


        const duracion =
            2500 +
            Math.random() * 3000;


        const movimientoX =
            (Math.random() - 0.5) *
            300;


        const rotacion =
            Math.random() * 720 -
            360;


        const animacion =
            corazon.animate(

                [

                    {
                        transform:
                            "translate(0, 0) rotate(0deg) scale(1)",

                        opacity: 0
                    },

                    {

                        transform:
                            `translate(
                                ${movimientoX * 0.3}px,
                                -${window.innerHeight * 0.35}px
                            )
                            rotate(${rotacion * 0.4}deg)
                            scale(1.2)`,

                        opacity: 1

                    },

                    {

                        transform:
                            `translate(
                                ${movimientoX}px,
                                -${window.innerHeight + 150}px
                            )
                            rotate(${rotacion}deg)
                            scale(0.7)`,

                        opacity: 0

                    }

                ],

                {

                    duration:
                        duracion,

                    easing:
                        "ease-out",

                    fill:
                        "forwards"

                }

            );


        animacion.finished
            .then(function () {

                corazon.remove();

            })
            .catch(function () {

                corazon.remove();

            });

    }

}


/* =====================================================
   CREAR CONFETI 🎉
===================================================== */

function crearConfeti(cantidad) {

    const colores = [

        "#ff4f8b",
        "#ff9fc0",
        "#ffffff",
        "#ffd166",
        "#c77dff",
        "#ff6b6b"

    ];


    for (
        let i = 0;
        i < cantidad;
        i++
    ) {

        const confeti =
            document.createElement("div");


        confeti.style.position =
            "fixed";


        confeti.style.left =
            Math.random() * 100 + "vw";


        confeti.style.top =
            "-20px";


        confeti.style.width =
            (5 + Math.random() * 7) +
            "px";


        confeti.style.height =
            (9 + Math.random() * 10) +
            "px";


        confeti.style.background =
            colores[
                Math.floor(
                    Math.random() *
                    colores.length
                )
            ];


        confeti.style.zIndex =
            "100";


        confeti.style.pointerEvents =
            "none";


        confeti.style.borderRadius =
            "2px";


        document.body.appendChild(
            confeti
        );


        const duracion =
            2000 +
            Math.random() * 3500;


        const movimientoX =
            (Math.random() - 0.5) *
            500;


        const rotacion =
            Math.random() * 1080;


        const animacion =
            confeti.animate(

                [

                    {

                        transform:
                            "translateY(0) rotate(0deg)",

                        opacity: 1

                    },

                    {

                        transform:
                            `translate(
                                ${movimientoX}px,
                                ${window.innerHeight + 100}px
                            )
                            rotate(${rotacion}deg)`,

                        opacity: 0.9

                    }

                ],

                {

                    duration:
                        duracion,

                    easing:
                        "ease-in",

                    fill:
                        "forwards"

                }

            );


        animacion.finished
            .then(function () {

                confeti.remove();

            })
            .catch(function () {

                confeti.remove();

            });

    }

}


/* =====================================================
   CERRAR CARTA AL HACER CLICK AFUERA
===================================================== */

if (modalCarta) {

    modalCarta.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                modalCarta
            ) {

                cerrarCarta();

            }

        }
    );

}


/* =====================================================
   CERRAR TORTA AL HACER CLICK AFUERA
===================================================== */

if (modalTorta) {

    modalTorta.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                modalTorta
            ) {

                cerrarTorta();

            }

        }
    );

}


/* =====================================================
   CERRAR CON LA TECLA ESC
===================================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key ===
            "Escape"
        ) {

            cerrarCarta();

            cerrarTorta();


            const mensajes =
                document.querySelectorAll(
                    ".mensaje-amor"
                );


            mensajes.forEach(
                function (mensaje) {

                    mensaje.remove();

                }
            );

        }

    }
);