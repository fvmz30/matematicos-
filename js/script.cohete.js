let respuesta = 0;

let ejercicio = 1;

const TOTAL = 5;

let buenas = 0;

let errores = [];

// 🔊 voz
function hablar(texto){

    window.speechSynthesis.cancel();

    let s = new SpeechSynthesisUtterance(texto);

    s.lang = "es-ES";
    s.rate = 0.95;

    speechSynthesis.speak(s);
}

// 🎮 generar ejercicio
function generar(){

    if(ejercicio > TOTAL){
        mostrarFinal();
        return;
    }

    let n1 = Math.floor(Math.random()*11);
    let n2 = Math.floor(Math.random()*11);

    let op = Math.random() < 0.5 ? "+" : "-";

    if(op === "-" && n2 > n1){
        let t = n1;
        n1 = n2;
        n2 = t;
    }

    respuesta = op === "+" ? n1 + n2 : n1 - n2;

    document.getElementById("pregunta").innerHTML =
        `${n1} ${op} ${n2}`;

    let cont = document.getElementById("opciones");
    cont.innerHTML = "";

    let opciones = [respuesta];

    while(opciones.length < 4){
        let r = Math.floor(Math.random()*11);
        if(!opciones.includes(r)) opciones.push(r);
    }

    opciones.sort(() => Math.random() - 0.5);

    opciones.forEach(n => {

        let div = document.createElement("div");

        div.className = "opcion";
        div.innerText = n;

        div.draggable = true;

        div.addEventListener("dragstart", e => {
            e.dataTransfer.setData("numero", n);
            div.style.opacity = "0.5";
        });

        div.addEventListener("dragend", () => {
            div.style.opacity = "1";
        });

        div.onclick = function(){
            hablar(n.toString());
        };

        cont.appendChild(div);
    });

    hablar(`Cuánto es ${n1} ${op === "+" ? "más" : "menos"} ${n2}`);
}

// 🚀 COHETE
let cohete = document.getElementById("cohete");

cohete.addEventListener("dragover", e => {
    e.preventDefault();
    cohete.style.transform = "translateX(-50%) scale(1.1)";
});

cohete.addEventListener("dragleave", () => {
    cohete.style.transform = "translateX(-50%) scale(1)";
});

cohete.addEventListener("drop", e => {

    e.preventDefault();

    cohete.style.transform = "translateX(-50%) scale(1)";

    let numero = parseInt(e.dataTransfer.getData("numero"));

    if(numero === respuesta){

        buenas++;

        hablar("Muy bien. Despegando");

        cohete.classList.add("subir");

        setTimeout(() => {
            cohete.classList.remove("subir");
            ejercicio++;
            generar();
        }, 3000);

    } else {

        errores.push(
            document.getElementById("pregunta").innerText +
            " = " + respuesta
        );

        hablar(`Incorrecto. La respuesta era ${respuesta}`);

        cohete.style.filter = "drop-shadow(0 0 20px red)";

        setTimeout(() => {
            cohete.style.filter =
                "drop-shadow(0 0 20px orange) drop-shadow(0 0 40px red)";
            ejercicio++;
            generar();
        }, 1200);
    }
});

// 🏆 final
function mostrarFinal(){

    let container = document.querySelector(".container");

    container.innerHTML = `

        <div class="pantalla-final">

            <h1>🚀 ¡MISIÓN COMPLETADA! 🚀</h1>

            <h2>${buenas} / ${TOTAL}</h2>

            <div style="margin-top:20px;">
                <h2>❌ Errores</h2>

                ${
                    errores.length > 0
                    ? errores.map(e => `
                        <div style="
                            margin:10px;
                            padding:10px;
                            background:rgba(255,255,255,0.2);
                            border-radius:10px;
                        ">${e}</div>
                    `).join("")
                    : "<p>🎉 Sin errores</p>"
                }
            </div>

            <button class="boton-final"
                onclick="window.location.href='final.html'"
            >
                🎉 TERMINAR
            </button>

            <button
                onclick="window.location.reload()"
                style="
                    margin-top:15px;
                    padding:15px 30px;
                    border:none;
                    border-radius:20px;
                    background:#00bcd4;
                    color:white;
                    font-size:20px;
                    cursor:pointer;
                "
            >
                🔄 INTÉNTALO DE NUEVO
            </button>

        </div>
    `;

    hablar(`Terminaste el juego. ${buenas} respuestas correctas`);
}

// 🚀 INICIO (CORREGIDO - VOZ FUNCIONAL)
document.addEventListener("click", function iniciarCohete(){

    hablar("Bienvenido al cohete matemático. Arrastra la respuesta correcta a la nave");

    setTimeout(() => {
        generar();
    }, 1500);

}, { once: true });