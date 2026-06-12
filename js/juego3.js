let nivel = 1;
let nivelVerificado = false;

const contenedorEjercicios =
document.getElementById("contenedorEjercicios");

const contenedorRespuestas =
document.getElementById("contenedorRespuestas");

const mensaje =
document.getElementById("mensaje");

const btnVerificar =
document.getElementById("btnVerificar");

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


// ==========================
// CREAR NIVEL
// ==========================

function crearNivel(){

    nivelVerificado = false;

    contenedorEjercicios.innerHTML = "";
    contenedorRespuestas.innerHTML = "";

    mensaje.innerHTML = "";

    btnReintentar.style.display =
    "none";

    respuestasCorrectas = [];

    let ejercicios = [];

    while(ejercicios.length < 6){

        let a;
        let b;

        if(nivel === 1){

            a = numeroAleatorio(2,9);
            b = numeroAleatorio(2,9);

        }else{

            a = numeroAleatorio(5,12);
            b = numeroAleatorio(5,12);

        }

        let resultado = a * b;

        if(!respuestasCorrectas.includes(resultado)){

            respuestasCorrectas.push(resultado);

            ejercicios.push({
                a,
                b,
                resultado
            });

        }

    }

    crearTarjetas(ejercicios);
    crearRespuestas(respuestasCorrectas);

}


// ==========================
// TARJETAS
// ==========================

function crearTarjetas(ejercicios){

    ejercicios.forEach(ejercicio=>{

        const tarjeta =
        document.createElement("div");

        tarjeta.classList.add("tarjeta");

        tarjeta.innerHTML = `
            <div class="operacion">
                ${ejercicio.a} × ${ejercicio.b}
            </div>

            <div
                class="zona"
                data-correcto="${ejercicio.resultado}">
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
            `${ejercicio.a} por ${ejercicio.b}`
        );

    }
);
        contenedorEjercicios
        .appendChild(tarjeta);

    });

    activarZonas();

}


// ==========================
// RESPUESTAS
// ==========================

function crearRespuestas(respuestas){

    const mezcladas =
    [...respuestas]
    .sort(()=>Math.random()-0.5);

    mezcladas.forEach(numero=>{

        const respuesta =
        document.createElement("div");

        respuesta.classList.add("respuesta");

        respuesta.draggable = true;

        respuesta.id = "r" + numero;

        respuesta.textContent = numero;

        respuesta.addEventListener(
            "dragstart",
            dragStart
        );

        contenedorRespuestas
        .appendChild(respuesta);

    });

}


// ==========================
// DRAG
// ==========================

function dragStart(e){

    e.dataTransfer.setData(
        "text",
        e.target.id
    );

}


// ==========================
// ACTIVAR ZONAS
// ==========================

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


// ==========================
// DROP
// ==========================

function drop(e){

    e.preventDefault();

    const id =
    e.dataTransfer.getData("text");

    const elemento =
    document.getElementById(id);

    if(this.children.length > 0){

        const anterior =
        this.children[0];

        contenedorRespuestas.appendChild(
            anterior
        );

    }

    this.appendChild(elemento);

    verificarAutomaticamente();

}


// ==========================
// VERIFICAR AUTOMÁTICAMENTE
// ==========================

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
// ==========================
// VERIFICAR
// ==========================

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
                    </strong><br>

                    Tu respuesta:
                    ${respuestaAlumno}
                    <br>

                    Respuesta correcta:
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

        html += `
            <h3>
                Debes corregir estos errores:
            </h3>
        `;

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
            🚀 ¡Excelente!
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

    btnReintentar.style.display =
    "none";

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
            "juego4.html";

        },3000);

    }

}


// ==========================
// NIVEL 2
// ==========================

btnSiguiente.addEventListener(
    "click",
    ()=>{

        nivel = 2;

        nivelTitulo.textContent =
        "Nivel 2";

        mensaje.innerHTML = "";

        btnSiguiente.style.display =
        "none";

        crearNivel();

    }
);


// ==========================
// REINTENTAR
// ==========================

btnReintentar.addEventListener(
    "click",
    ()=>{

        crearNivel();

    }
);


// ==========================
// ALEATORIO
// ==========================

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