// =========================
// MOSTRAR PUNTAJE FINAL
// =========================

const puntajeFinal =
document.getElementById("puntajeFinal");

let puntos =
parseInt(
    localStorage.getItem("puntaje")
) || 0;

puntajeFinal.textContent =
puntos;


// =========================
// AUDIO DE CELEBRACIÓN
// =========================

const audioCelebracion =
document.getElementById(
    "audioCelebracion"
);

window.addEventListener(
    "load",
    ()=>{

        // Intentar reproducir audio

        audioCelebracion.play()
        .catch(()=>{

            console.log(
            "El navegador bloqueó la reproducción automática."
            );

        });

        lanzarConfeti();

    }
);


// =========================
// CONFETI PRINCIPAL
// =========================

function lanzarConfeti(){

    confetti({

        particleCount:300,

        spread:180,

        origin:{
            y:0.6
        }

    });

}


// =========================
// LLUVIA DE CONFETI
// =========================

const duracion = 10000;

const fin =
Date.now() + duracion;

const intervalo =
setInterval(()=>{

    if(Date.now() > fin){

        clearInterval(intervalo);
        return;

    }

    confetti({

        particleCount:50,

        angle:60,

        spread:55,

        origin:{
            x:0
        }

    });

    confetti({

        particleCount:50,

        angle:120,

        spread:55,

        origin:{
            x:1
        }

    });

},250);


// =========================
// MENSAJE EN CONSOLA
// =========================

console.log(
"🎉 Proyecto completado correctamente 🎉"
);


// =========================
// OPCIONAL:
// REINICIAR PUNTAJE AL SALIR
// =========================

// Si quieres que el puntaje se borre
// cuando vuelva al menú principal,
// descomenta estas líneas:

/*
document
.querySelector(".btnInicio")
.addEventListener(
    "click",
    ()=>{

        localStorage.removeItem(
            "puntaje"
        );

    }
);
*/