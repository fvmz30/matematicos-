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

    btnSiguiente.style.display =
    "none";

    btnReintentar.style.display =
    "none";

    contenedorEjercicios.innerHTML =
    "";

    contenedorRespuestas.innerHTML =
    "";

    respuestasCorrectas = [];

    let ejercicios = [];

    while(ejercicios.length < 6){

        const ejercicio =
        crearEjercicioMixto();

        if(
        !respuestasCorrectas.includes(
        ejercicio.resultado
        )){

            respuestasCorrectas.push(
            ejercicio.resultado
            );

            ejercicios.push(
            ejercicio
            );

        }

    }

    crearTarjetas(
    ejercicios);

    crearRespuestas(
    respuestasCorrectas);

}

function crearEjercicioMixto(){

    const tipo =
    numeroAleatorio(1,5);

    let texto = "";
    let resultado = 0;

    switch(tipo){

        case 1:

            let a =
            numeroAleatorio(10,50);

            let b =
            numeroAleatorio(10,40);

            resultado =
            a + b;

            texto =
            `${a} + ${b}`;

        break;

        case 2:

            let c =
            numeroAleatorio(40,90);

            let d =
            numeroAleatorio(5,30);

            resultado =
            c - d;

            texto =
            `${c} - ${d}`;

        break;

        case 3:

            let e =
            numeroAleatorio(2,9);

            let f =
            numeroAleatorio(2,9);

            resultado =
            e * f;

            texto =
            `${e} × ${f}`;

        break;

        case 4:

            let divisor =
            numeroAleatorio(2,9);

            resultado =
            numeroAleatorio(2,9);

            let dividendo =
            divisor * resultado;

            texto =
            `${dividendo} ÷ ${divisor}`;

        break;

        case 5:

            let inicio =
            numeroAleatorio(10,25);

            let suma =
            numeroAleatorio(5,20);

            resultado =
            inicio + suma;

            texto =
            `Martina tenía ${inicio} dulces y recibió ${suma} más. ¿Cuántos tiene ahora?`;

        break;

    }

    return{
        texto,
        resultado
    };

}

function crearTarjetas(ejercicios){

    ejercicios.forEach(e=>{

    
    
        const tarjeta =
        document.createElement("div");

        tarjeta.classList.add(
        "tarjeta");

        tarjeta.innerHTML = `

        <div class="operacion">
            ${e.texto}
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

        hablar(e.texto);

    }
);
        contenedorEjercicios
        
        .appendChild(
        tarjeta);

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
        "respuesta");

        respuesta.draggable =
        true;

        respuesta.id =
        "r"+numero;

        respuesta.textContent =
        numero;

        respuesta.addEventListener(
        "dragstart",
        dragStart);

        contenedorRespuestas
        .appendChild(
        respuesta);

    });

}

function dragStart(e){

    e.dataTransfer.setData(
    "text",
    e.target.id);

}

function activarZonas(){

    document
    .querySelectorAll(".zona")
    .forEach(zona=>{

        zona.addEventListener(
        "dragover",
        e=>e.preventDefault());

        zona.addEventListener(
        "drop",
        drop);

    });

}

function drop(e){

    e.preventDefault();

    const id =
    e.dataTransfer.getData(
    "text");

    const elemento =
    document.getElementById(
    id);

    if(this.children.length > 0){

        const anterior =
        this.children[0];

        contenedorRespuestas
        .appendChild(
        anterior);

    }

    this.appendChild(
    elemento);

    verificarAutomaticamente();

}

function verificarAutomaticamente(){

    const zonas =
    document.querySelectorAll(
    ".zona");

    let completas = true;

    zonas.forEach(zona=>{

        if(
        zona.children.length === 0
        ){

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
                    Ejercicio ${index + 1}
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
            Resultado
        </h2>

        <p>
            ${correctas} de 6 correctas
        </p>
    `;

    if(correctas < 6){

        html += `
            <h3>
                Debes corregir:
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
            🏆 ¡Excelente!
        </h2>

        <p>
            ${correctas} de 6 correctas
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

    // NIVEL 1 → PASAR AUTOMÁTICAMENTE AL NIVEL 2

    if(nivel === 1){

        setTimeout(()=>{

            nivel = 2;

            nivelTitulo.innerHTML =
            "Nivel 2";

            crearNivel();

        },2000);

    }

    // NIVEL 2 → FINAL DEL JUEGO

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
    "final4.html";

},3000);

    }

}


// ==========================
// SIGUIENTE NIVEL
// ==========================

btnSiguiente.addEventListener(

"click",

()=>{

    nivel = 2;

    nivelTitulo.innerHTML =
    "Nivel 2";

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

        (max-min+1)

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