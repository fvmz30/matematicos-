let respuesta = 0;

let ejercicio = 1;

const TOTAL = 5;

let buenas = 0;

let malas = 0;

let errores = [];

// 🔊 voz
function hablar(texto){

    window.speechSynthesis.cancel();

    let s = new SpeechSynthesisUtterance(texto);

    s.lang = "es-ES";
    s.rate = 0.95;

    speechSynthesis.speak(s);
}

// 🫧 burbujas
function crearBurbujas(){

    let lago = document.getElementById("lago");

    setInterval(() => {

        let b = document.createElement("div");

        b.className = "burbuja";

        let size = 10 + Math.random()*25;

        b.style.width = size + "px";
        b.style.height = size + "px";

        b.style.left = Math.random()*100 + "%";

        b.style.animationDuration = (4 + Math.random()*5) + "s";

        lago.appendChild(b);

        setTimeout(() => b.remove(), 9000);

    }, 400);
}

// 🏆 final
function mostrarFinal(){

    let container = document.querySelector(".container");

    container.innerHTML = `

        <div style="margin-top:40px;">

            <h1>🏆 RESULTADO FINAL 🏆</h1>

            <h2>Buenas: ${buenas}</h2>
            <h2>Malas: ${malas}</h2>

            <h1>${buenas} / ${TOTAL}</h1>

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

            <button
                onclick="window.location.href='actividad3.html'"
                style="
                    margin-top:20px;
                    padding:15px 30px;
                    border:none;
                    border-radius:20px;
                    background:orange;
                    color:white;
                    font-size:20px;
                    cursor:pointer;
                "
            >
                🚀 SIGUIENTE
            </button>

            <br>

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

    hablar(`Terminaste el juego. ${buenas} correctas`);
}

// 🎮 generar juego
function generar(){

    if(ejercicio > TOTAL){
        mostrarFinal();
        return;
    }

    let op = Math.random() < 0.5 ? "+" : "-";

    let n1 = Math.floor(Math.random()*10);
    let n2 = Math.floor(Math.random()*10);

    if(op === "-" && n2 > n1){
        let t = n1;
        n1 = n2;
        n2 = t;
    }

    respuesta = op === "+" ? n1 + n2 : n1 - n2;

    document.getElementById("pregunta").innerHTML = `${n1} ${op} ${n2}`;

    let lago = document.getElementById("lago");
    lago.innerHTML = "";

    let opciones = [respuesta];

    while(opciones.length < 4){
        let r = Math.floor(Math.random()*11);
        if(!opciones.includes(r)) opciones.push(r);
    }

    opciones.sort(() => Math.random() - 0.5);

    opciones.forEach(n => {

        let pez = document.createElement("div");

        pez.className = "pez";

        pez.innerText = "🐟 " + n;

        pez.style.top = Math.random()*380 + "px";

        // 🚀 MOVIMIENTO CORREGIDO (IMPORTANTE)
        let velocidad = 6 + Math.random()*5;

        pez.style.animation = `
            nadar ${velocidad}s linear infinite,
            flotar 2s ease-in-out infinite alternate
        `;

        pez.onclick = function(){

            if(n === respuesta){
                buenas++;
                hablar("Muy bien");
                pez.classList.add("correcto");
            }else{
                malas++;
                errores.push(`${n1} ${op} ${n2} = ${respuesta}`);
                hablar("Incorrecto");
                pez.classList.add("incorrecto");
            }

            ejercicio++;

            setTimeout(generar, 1200);
        };

        lago.appendChild(pez);
    });

    hablar(`Cuánto es ${n1} ${op === "+" ? "más" : "menos"} ${n2}`);
}

// 🚀 iniciar
window.onload = function(){

    hablar("Bienvenido a la pesca matemática");

    crearBurbujas();

    setTimeout(generar, 2000);
};