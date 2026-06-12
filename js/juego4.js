let nivel = 1;
let nivelVerificado = false;

const contenedorEjercicios =
document.getElementById("contenedorEjercicios");

const contenedorRespuestas =
document.getElementById("contenedorRespuestas");

const mensaje =
document.getElementById("mensaje");

const btnSiguiente =
document.getElementById("btnSiguiente");

const btnReintentar =
document.getElementById("btnReintentar");

const nivelTitulo =
document.getElementById("nivelTitulo");

const audioCorrecto =
document.getElementById("correcto");

const audioError =
document.getElementById("error");

let respuestasCorrectas = [];

crearNivel();

function crearNivel(){

    nivelVerificado = false;

    mensaje.innerHTML = "";

    btnSiguiente.style.display = "none";
    btnReintentar.style.display = "none";

    contenedorEjercicios.innerHTML = "";
    contenedorRespuestas.innerHTML = "";

    respuestasCorrectas = [];

    let ejercicios = [];

    while(ejercicios.length < 6){

        let divisor;
        let resultado;

        if(nivel === 1){

            divisor =
            numeroAleatorio(2,10);

            resultado =
            numeroAleatorio(2,10);

        }
        else{

            divisor =
            numeroAleatorio(3,12);

            resultado =
            numeroAleatorio(5,15);

        }

        const dividendo =
        divisor * resultado;

        if(
            !respuestasCorrectas.includes(
                resultado
            )
        ){

            respuestasCorrectas.push(
                resultado
            );

            ejercicios.push({

                dividendo,
                divisor,
                resultado

            });

        }

    }

    crearTarjetas(ejercicios);
    crearRespuestas(respuestasCorrectas);

}

function crearTarjetas(ejercicios){

    ejercicios.forEach(e=>{

        const tarjeta =
        document.createElement("div");

        tarjeta.classList.add(
            "tarjeta"
        );

        tarjeta.innerHTML = `

            <div class="operacion">
                ${e.dividendo} ÷ ${e.divisor}
            </div>

            <div
            class="zona"
            data-correcto="${e.resultado}">
            </div>

        `;
            const operacion =
        tarjeta.querySelector(".operacion");

        operacion.style.cursor =
        "pointer";

        operacion.addEventListener(
        "click",
    function(){

        hablar(
            `${e.dividendo} dividiendo por ${e.divisor}`
        );

    }
);
        contenedorEjercicios
        .appendChild(tarjeta);

    });

    activarZonas();

}

function crearRespuestas(respuestas){

    [...respuestas]

    .sort(()=>Math.random()-0.5)

    .forEach(numero=>{

        const respuesta =
        document.createElement("div");

        respuesta.classList.add(
            "respuesta"
        );

        respuesta.draggable = true;

        respuesta.id =
        "r" + numero;

        respuesta.textContent =
        numero;

        respuesta.addEventListener(
            "dragstart",
            dragStart
        );

        contenedorRespuestas
        .appendChild(respuesta);

    });

}

function dragStart(e){

    e.dataTransfer.setData(
        "text",
        e.target.id
    );

}

function activarZonas(){

    const zonas =
    document.querySelectorAll(".zona");

    zonas.forEach(zona=>{

        zona.addEventListener(
            "dragover",
            e=>e.preventDefault()
        );

        zona.addEventListener(
            "drop",
            drop
        );

    });

}
function drop(e){

    e.preventDefault();

    const id =
    e.dataTransfer.getData("text");

    const elemento =
    document.getElementById(id);

    if(this.children.length > 0){

        const anterior =
        this.children[0];

        contenedorRespuestas
        .appendChild(anterior);

    }

    this.appendChild(elemento);

    verificarAutomaticamente();

}

function verificarAutomaticamente(){

    const zonas =
    document.querySelectorAll(".zona");

    let completas = true;

    zonas.forEach(zona=>{

        if(zona.children.length === 0){

            completas = false;

        }

    });

    if(completas){

        verificar();

    }

}

function verificar(){

    if(nivelVerificado){
        return;
    }

    nivelVerificado = true;

    const zonas =
    document.querySelectorAll(".zona");

    let correctas = 0;

    let errores = [];

    zonas.forEach((zona,index)=>{

        const respuestaAlumno =
        parseInt(
            zona.children[0].textContent
        );

        const respuestaCorrecta =
        parseInt(
            zona.dataset.correcto
        );

        if(
            respuestaAlumno ===
            respuestaCorrecta
        ){

            correctas++;

        }
        else{

            errores.push(`

                <p>

                <strong>
                Ejercicio ${index+1}
                </strong>

                <br>

                Tu respuesta:
                ${respuestaAlumno}

                <br>

                Correcta:
                ${respuestaCorrecta}

                </p>

            `);

        }

    });

    let html = `

        <h2>
        Puntaje del Nivel
        </h2>

        <p>
        ${correctas} de 6 correctas
        </p>

    `;

    if(correctas < 6){

        html +=
        "<h3>Debes corregir:</h3>";

        errores.forEach(error=>{

            html += error;

        });

        mensaje.innerHTML =
        html;

        mensaje.className =
        "error";

        audioError.play();

        btnReintentar.style.display =
        "inline-block";

        nivelVerificado = false;

        return;

    }

    mensaje.innerHTML = `

        <h2>
        🏆 ¡Excelente!
        </h2>

        <p>
        Obtuviste 6 de 6 correctas
        </p>

    `;

    mensaje.className =
    "correcto";

    audioCorrecto.play();

    confetti({

        particleCount:300,

        spread:180

    });

    if(nivel === 1){

        btnSiguiente.style.display =
        "inline-block";

    }
    else{

        let puntos =
        parseInt(
            localStorage.getItem(
                "puntaje"
            )
        ) || 0;

        puntos += 20;

        localStorage.setItem(
            "puntaje",
            puntos
        );

        setTimeout(()=>{

            window.location.href =
            "juego5.html";

        },3000);

    }

}

btnSiguiente.addEventListener(
    "click",
    ()=>{

        nivel = 2;

        nivelTitulo.innerHTML =
        "Nivel 2";

        crearNivel();

    }
);

btnReintentar.addEventListener(
    "click",
    ()=>{

        crearNivel();

    }
);

function numeroAleatorio(
    min,
    max
){

    return Math.floor(

        Math.random() *

        (max - min + 1)

    ) + min;

}

function hablar(texto){

    speechSynthesis.cancel();

    const voz =
    new SpeechSynthesisUtterance(texto);

    voz.lang = "es-CL";

    voz.rate = 0.9;

    speechSynthesis.speak(voz);

}