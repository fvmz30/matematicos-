let ejercicios = [];
let indice = 0;
let totalEjercicios = 10;

// 🔊 voz (IMPORTANTE: cancela la anterior)
function hablar(texto){

    window.speechSynthesis.cancel(); // 🛑 corta voz anterior

    let speech = new SpeechSynthesisUtterance(texto);

    speech.lang = "es-ES";

    speech.rate = 0.95;
    speech.pitch = 1.1;

    window.speechSynthesis.speak(speech);
}

// 🎲 crear ejercicios
function crearEjercicios(){

    ejercicios = [];

    for(let i = 0; i < totalEjercicios; i++){

        let operacion = Math.random() < 0.5 ? "+" : "-";

        let num1, num2;

        if(operacion === "+"){
            num1 = Math.floor(Math.random() * 11);
            num2 = Math.floor(Math.random() * (11 - num1));
        } else {
            num1 = Math.floor(Math.random() * 11);
            num2 = Math.floor(Math.random() * (num1 + 1));
        }

        ejercicios.push({
            a: num1,
            b: num2,
            op: operacion
        });

    }

}

// 📚 mostrar ejercicio
function mostrarEjercicio(){

    let ejercicio = ejercicios[indice];

    document.getElementById("contador").innerText =
        `Ejercicio ${indice + 1} de ${totalEjercicios}`;

    document.getElementById("operacion").innerText =
        `${ejercicio.a} ${ejercicio.op} ${ejercicio.b}`;

    // ⭐ SIGNO
    let signo = document.getElementById("signo");

    let palabra = ejercicio.op === "+" ? "más" : "menos";

    signo.innerText = ejercicio.op;
    signo.style.cursor = "pointer";

    signo.onclick = function(){
        hablar(palabra);
    };

    let resultado =
        ejercicio.op === "+"
        ? ejercicio.a + ejercicio.b
        : ejercicio.a - ejercicio.b;

    let textoResultado =
        `${ejercicio.a} ${palabra} ${ejercicio.b} es igual a ${resultado}`;

    // 🍎 GRUPO 1
    let grupo1 = document.getElementById("grupo1");
    grupo1.innerHTML = "";

    if(ejercicio.a === 0){

        let vacio = document.createElement("div");

        vacio.style.width = "80px";
        vacio.style.height = "80px";
        vacio.style.cursor = "pointer";

        vacio.onclick = function(){

            hablar("0");

            vacio.innerHTML = `
                <span style="
                    font-size: 80px;
                    font-weight: bold;
                    color: red;
                    text-shadow: 3px 3px 5px yellow;
                ">
                    0
                </span>
            `;

            setTimeout(() => {
                vacio.innerHTML = "";
            }, 1200);

        };

        grupo1.appendChild(vacio);

    } else {

        for(let i = 0; i < ejercicio.a; i++){

            let manzana = document.createElement("span");

            manzana.innerHTML = "🍎";

            manzana.style.cursor = "pointer";
            manzana.style.margin = "5px";
            manzana.style.fontSize = "50px";
            manzana.style.display = "inline-block";

            manzana.onclick = function(){

                let numero = i + 1;

                hablar("manzana " + numero);

                manzana.innerHTML = `
                    <span style="
                        font-size: 60px;
                        font-weight: bold;
                        color: red;
                        text-shadow: 3px 3px 5px yellow;
                        display: inline-block;
                    ">
                        ${numero}
                    </span>
                `;

                setTimeout(() => {
                    manzana.innerHTML = "🍎";
                }, 1200);

            };

            grupo1.appendChild(manzana);

        }
    }

    // 🍎 GRUPO 2
    let grupo2 = document.getElementById("grupo2");
    grupo2.innerHTML = "";

    if(ejercicio.b === 0){

        let vacio = document.createElement("div");

        vacio.style.width = "80px";
        vacio.style.height = "80px";
        vacio.style.cursor = "pointer";

        vacio.onclick = function(){

            hablar("0");

            vacio.innerHTML = `
                <span style="
                    font-size: 80px;
                    font-weight: bold;
                    color: blue;
                    text-shadow: 3px 3px 5px cyan;
                ">
                    0
                </span>
            `;

            setTimeout(() => {
                vacio.innerHTML = "";
            }, 1200);

        };

        grupo2.appendChild(vacio);

    } else {

        for(let i = 0; i < ejercicio.b; i++){

            let manzana = document.createElement("span");

            manzana.innerHTML = "🍎";

            manzana.style.cursor = "pointer";
            manzana.style.margin = "5px";
            manzana.style.fontSize = "50px";
            manzana.style.display = "inline-block";

            manzana.onclick = function(){

                let numero = i + 1;

                hablar("manzana " + numero);

                manzana.innerHTML = `
                    <span style="
                        font-size: 60px;
                        font-weight: bold;
                        color: blue;
                        text-shadow: 3px 3px 5px cyan;
                        display: inline-block;
                    ">
                        ${numero}
                    </span>
                `;

                setTimeout(() => {
                    manzana.innerHTML = "🍎";
                }, 1200);

            };

            grupo2.appendChild(manzana);

        }
    }

    // resultado
    let resultadoDiv = document.getElementById("resultado");

    resultadoDiv.innerHTML = `= ${resultado}`;

    resultadoDiv.onclick = function(){
        hablar(textoResultado);
    };

    hablar(textoResultado);
}

// ➡ siguiente
function siguiente(){

    indice++;

    if(indice >= totalEjercicios){

        document.getElementById("operacion").innerText =
            "🎉 ¡Muy bien! 🎉";

        document.getElementById("grupo1").innerHTML =
            "⭐ ⭐ ⭐";

        document.getElementById("grupo2").innerHTML =
            "🏆 🏆 🏆";

        document.getElementById("signo").innerHTML =
            "🎮";

        document.getElementById("resultado").innerHTML =
            "¿Ahora vamos a jugar?";

        document.getElementById("contador").innerText =
            "Terminaste el aprendizaje";

        let boton = document.getElementById("btnSiguiente");

        boton.innerText = "IR AL JUEGO 🎮";

        boton.onclick = function(){
            window.location.href = "actividad2.html";
        };

        hablar("Excelente trabajo. Ahora vamos a jugar");

        return;
    }

    mostrarEjercicio();
}

// ⬅ anterior
function anterior(){
    if(indice > 0){
        indice--;
        mostrarEjercicio();
    }
}

// 🚀 iniciar
crearEjercicios();
mostrarEjercicio();