let avatarSeleccionado = "";

// 🔊 Función para reproducir audio correctamente
function reproducirAudio(audio) {
    if (!audio) return;

    audio.pause();
    audio.currentTime = 0;
    audio.play().catch(() => {});
}

// 🗣️ Voz en español
function hablar(texto) {
    let speech = new SpeechSynthesisUtterance(texto);
    speech.lang = "es-ES";
    window.speechSynthesis.speak(speech);
}

// Seleccionar avatar
function seleccionarAvatar(img) {
    let avatars = document.querySelectorAll('.avatars img');

    avatars.forEach(a => a.classList.remove('selected'));

    img.classList.add('selected');

    avatarSeleccionado = img.src;

    let audio = document.getElementById("audioAvatar");
    reproducirAudio(audioAvatar);
}

// Confetti 🎊 (LO DEJAMOS IGUAL COMO PEDISTE)
function lanzarConfetti() {
    let duration = 2000;
    let end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 10,
            spread: 50,
            origin: { y: 0.6 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    })();
}

// Botón ingresar
function ingresar() {
    let nombre = document.getElementById("nombre").value.trim();

    let audioError = document.getElementById("audioError");
    let audioSuccess = document.getElementById("audioSuccess");

    // ❌ Nada ingresado
    if (nombre === "" && avatarSeleccionado === "") {
        reproducirAudio(audioError);
        hablar("Debes ingresar tu nombre y seleccionar un avatar");
        return;
    }

    // ❌ Falta nombre
    if (nombre === "" && avatarSeleccionado !== "") {
        reproducirAudio(audioError);
        hablar("Por favor ingresa tu nombre");
        return;
    }

    // ❌ Falta avatar
    if (nombre !== "" && avatarSeleccionado === "") {
        reproducirAudio(audioError);
        hablar("Por favor selecciona un avatar");
        return;
    }

    // ✅ Todo correcto
    reproducirAudio(audioSuccess);

    hablar("Bienvenido a la plataforma " + nombre);

    lanzarConfetti(); // 🎊 se mantiene igual

    localStorage.setItem("nombre", nombre);
    localStorage.setItem("avatar", avatarSeleccionado);

    setTimeout(() => {
        window.location.href = "bienvenida.html";
    }, 2000);
}