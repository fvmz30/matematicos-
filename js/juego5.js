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

    mensaje.innerHTML = "";

    if(btnReintentar){
        btnReintentar.style.display =
        "none";
    }

    contenedorEjercicios.innerHTML = "";
    contenedorRespuestas.innerHTML = "";

    respuestasCorrectas = [];

    let ejercicios = [];

    while(ejercicios.length < 6){

        let resultado;

        if(nivel === 1){

            resultado =
            numeroAleatorio(5,20);

        }else{

            resultado =
            numeroAleatorio(10,30);

        }

        // evita respuestas repetidas

        if(
            respuestasCorrectas.includes(
                resultado
            )
        ){
            continue;
        }

        respuestasCorrectas.push(
            resultado
        );

        ejercicios.push(
            crearProblema(resultado)
        );

    }

    crearTarjetas(ejercicios);
    crearRespuestas(respuestasCorrectas);

}


// ==========================
// CREAR PROBLEMAS
// ==========================

function crearProblema(resultado){

    const tipo =
    numeroAleatorio(1,4);

    let texto = "";

    switch(tipo){

        // SUMA

        case 1:

            let a =
            numeroAleatorio(
                1,
                resultado - 1
            );

            let b =
            resultado - a;

            texto =
            `Pedro tenía ${a} lápices y recibió ${b} más. ¿Cuántos tiene ahora?`;

            break;

        // RESTA

        case 2:

            let quitar =
            numeroAleatorio(1,10);

            let total =
            resultado + quitar;

            texto =
            `Ana tenía ${total} dulces y regaló ${quitar}. ¿Cuántos le quedan?`;

            break;

        // MULTIPLICACIÓN

        case 3:

            let factores = [];

            for(
                let i = 2;
                i <= 10;
                i++
            ){

                if(
                    resultado % i === 0
                ){

                    factores.push(i);

                }

            }

            if(
                factores.length > 0
            ){

                let factor =

                factores[
                    numeroAleatorio(
                        0,
                        factores.length - 1
                    )
                ];

                let otro =
                resultado / factor;

                texto =
                `Hay ${factor} cajas con ${otro} lápices cada una. ¿Cuántos lápices hay en total?`;

            }
            else{

                texto =
                `En una granja hay ${resultado} animales. ¿Cuántos animales hay?`;

            }

            break;

        // DIVISIÓN FÁCIL

        case 4:

            let divisor =
            numeroAleatorio(2,5);

            texto =
            `Si ${resultado * divisor} alumnos se dividen en ${divisor} grupos iguales, ¿cuántos alumnos hay por grupo?`;

            break;

    }

    return{

        texto,
        resultado

    };

}


// ==========================
// TARJETAS
// ==========================

function crearTarjetas(ejercicios){

    ejercicios.forEach(e=>{

        const tarjeta =
        document.createElement("div");

        tarjeta.classList.add("tarjeta");

        tarjeta.innerHTML = `
            <div class="problema">
                ${e.texto}
            </div>

            <div
                class="zona"
                data-correcto="${e.resultado}">
            </div>
        `;
        const problema =
        tarjeta.querySelector(".problema");

        problema.style.cursor =
        "pointer";

        problema.addEventListener(
    "click",
    function(){

        hablar(e.texto);

    }
);
        

        contenedorEjercicios.appendChild(
            tarjeta
        );

    });

    activarZonas();

}


// ==========================
// RESPUESTAS
// ==========================

function crearRespuestas(respuestas){

    [...respuestas]
    .sort(()=>Math.random()-0.5)
    .forEach(numero=>{

        const respuesta =
        document.createElement("div");

        respuesta.classList.add("respuesta");

        respuesta.draggable = true;

        respuesta.id =
        "r" + numero;

        respuesta.textContent =
        numero;

        respuesta.addEventListener(
            "dragstart",
            dragStart
        );

        contenedorRespuestas.appendChild(
            respuesta
        );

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

    document
    .querySelectorAll(".zona")
    .forEach(zona=>{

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

    // Permite cambiar respuesta
    if(this.children.length > 0){

        const anterior =
        this.children[0];

        contenedorRespuestas
        .appendChild(anterior);

    }

    this.appendChild(elemento);

    verificarAutomaticamente();

}


// ==========================
// VERIFICAR AUTOMÁTICO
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
                    Caso ${index + 1}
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
            Resultado del Nivel
        </h2>

        <p>
            ${correctas} de 6 correctas
        </p>
    `;

    if(correctas < 6){

        html += `
            <h3>
                Debes corregir estos casos:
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

        if(btnReintentar){

            btnReintentar.style.display =
            "inline-block";

        }

        nivelVerificado = false;

        return;

    }

    mensaje.innerHTML = `
        <h2>
            🕵️ ¡Caso resuelto!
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

    if(btnReintentar){

        btnReintentar.style.display =
        "none";

    }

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
            "juego6.html";

        },3000);

    }

}


// ==========================
// BOTÓN VERIFICAR
// ==========================

if(btnVerificar){

    btnVerificar.addEventListener(
        "click",
        verificar
    );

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

        mensaje.innerHTML = "";

        btnSiguiente.style.display =
        "none";

        crearNivel();

    }
);


// ==========================
// REINTENTAR
// ==========================

if(btnReintentar){

    btnReintentar.addEventListener(
        "click",
        ()=>{

            crearNivel();

        }
    );

}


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