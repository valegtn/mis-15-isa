// ===== CONFIGURACIÓN RÁPIDA =====
document.addEventListener('DOMContentLoaded', function() {
  
  window.CONF = {
  nombre: "Isa",
  whatsapp: "5493412000000",
  fechaISO: "2025-08-30T20:30:00-03:00",
  lugarNombre: "La Rural Pergamino",
  lugarMaps: "https://maps.app.goo.gl/T4S9dAr5zBqGZz2u8", // <-- Es buena idea poner el link real de Google Maps aquí
  hashtag: "#isafest",
  dresscode: "Formal & elegante",
  // Splash / música
  enableGate: true,
  audio: "audio/love-again.mp3",
  // imágenes
  imgHero: "img/hero.jpg",
  logo: "img/logo.png",
  carr1: ["img/c1.jpg", "img/c2.jpg", "img/c3.jpg"],
  carr2: ["img/c4.jpg", "img/c5.jpg", "img/c6.jpg"],
  imgFinal: "img/Final.jpg",
  // regalos
  regalos: {
    titular: "Isabela Cubino",
    banco: "Prex",
    cuenta: "23262140",
    cvu: "0000013000032232621403",
    alias: "50393105.PREX"
  }
};

// ===== SCRIPT PRINCIPAL =====

const $ = s => document.querySelector(s);
const C = window.CONF;

// Música (se conecta al gate)
const audioEl = $("#bgm");
const muteBtn = $("#muteBtn");

if (audioEl && C.audio) {
  audioEl.src = C.audio;
  audioEl.volume = 0.85;
}

// Gate / Pantalla de inicio
if (C.enableGate) {
  const gate = $("#gate");
  const gateBtn = $("#gateBtn");
  if (gate && gateBtn) {
    $("#gateNombre").textContent = C.nombre || "Isa";
    gate.style.backgroundImage = `linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.6)), url('${C.imgHero}')`;
    gate.style.backgroundSize = "cover";
    gate.style.backgroundPosition = "center";
    gate.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    // --- CORREGIDO: Evento de clic para ingresar ---
    gateBtn.addEventListener("click", () => {
      gate.classList.add("hidden");
      document.body.style.overflow = "";
      // --- AÑADIDO: ¡Aquí le damos play a la música! ---
      if (audioEl) {
        audioEl.play();
        // Hacemos visible el botón de mute solo después de iniciar
        if (muteBtn) muteBtn.style.display = 'block';
      }
    });
  }
}

// Medios y textos base
// MEJORA: Usamos la función '$' para consistencia
$("#heroImg").src = C.imgHero;
if (C.logo) $("#logoImg").src = C.logo;
$("#finalImg").src = C.imgFinal;
$("#footerNombre").textContent = C.nombre || "Isa";
$("#nombreSpan").textContent = C.nombre || "Isa";
$("#hashtagTxt").textContent = C.hashtag || "#isafest";
$("#dressTxt").textContent = C.dresscode || "";
$("#lugarNombre").textContent = C.lugarNombre;
$("#mapsLink").href = C.lugarMaps;
$("#mapBtn").href = C.lugarMaps;

// ¿Cuándo?
const d = new Date(C.fechaISO);
const fechaLarga = d.toLocaleDateString("es-AR", { weekday: "long", year: "numeric", month: "long", day: "numeric" }).toUpperCase();
const hora = d.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false });
$("#cuandoTxt").textContent = `${fechaLarga} · ${hora} HS`;


// --- ELIMINADO: Se borró el bloque de 'icons' que causaba un error de sintaxis ---


// Contador
function tick() {
  const t = new Date(C.fechaISO).getTime() - Date.now();
  const dd = Math.max(0, Math.floor(t / 86400000));
  const hh = Math.max(0, Math.floor((t % 86400000) / 3600000));
  const mm = Math.max(0, Math.floor((t % 3600000) / 60000));
  const ss = Math.max(0, Math.floor((t % 60000) / 1000));
  $("#dd").textContent = dd;
  $("#hh").textContent = hh;
  $("#mm").textContent = mm;
  $("#ss").textContent = ss;
}
tick();
setInterval(tick, 1000);

// Carruseles
function mountCarousel(trackId, imgs) {
  const track = $(`#${trackId}`); // MEJORA: Usamos '$'
  if (!track || !imgs || imgs.length === 0) return;
  track.innerHTML = imgs.map(src => `<img src="${src}" alt="slide">`).join("");
  let idx = 0;
  const total = imgs.length;
  if (total <= 1) return; // No iniciar carrusel si hay 1 o 0 imágenes
  setInterval(() => {
    idx = (idx + 1) % total;
    track.style.transform = `translateX(-${idx * 100}%)`;
  }, 3000);
}
mountCarousel("carousel1", C.carr1);
mountCarousel("carousel2", C.carr2);

// Mostrar datos de regalos
$("#r_titular").textContent = C.regalos.titular;
$("#r_banco").textContent = C.regalos.banco;
$("#r_cuenta").textContent = C.regalos.cuenta;
$("#r_cvu").textContent = C.regalos.cvu;
$("#r_alias").textContent = C.regalos.alias;

// RSVP dinámico
const guestFields = $("#guestFields");
function renderGuests(n) {
  guestFields.innerHTML = "";
  for (let i = 1; i <= n; i++) {
    const div = document.createElement("div");
    div.className = "guest";
    div.innerHTML = `
      <input required name="nombre${i}" placeholder="Nombre ${i}">
      <input required name="apellido${i}" placeholder="Apellido ${i}">
      <select name="diet${i}">
        <option value="No">Alimentación especial: No</option>
        <option value="Vegetariana">Vegetariana</option>
        <option value="Vegana">Vegana</option>
        <option value="Celíaca">Celíaca</option>
        <option value="Otra">Otra</option>
      </select>`;
    guestFields.appendChild(div);
  }
}
renderGuests(1);
document.querySelectorAll('input[name="cant"]').forEach(r => {
  r.addEventListener("change", e => renderGuests(parseInt(e.target.value, 10)));
});

// Enviar WhatsApp con detalle por invitado
$("#rsvpForm").addEventListener("submit", e => {
  e.preventDefault();
  const cant = parseInt($('input[name="cant"]:checked').value, 10);
  const fd = new FormData(e.target);
  const musica = (fd.get("musica") || "").trim();
  let partes = [];
  for (let i = 1; i <= cant; i++) {
    const nom = fd.get("nombre" + i);
    const ape = fd.get("apellido" + i);
    const diet = fd.get("diet" + i);
    partes.push(`Invitado ${i}: ${nom} ${ape} (Alimentación: ${diet})`);
  }
  let texto = `¡Hola! Te confirmo asistencia para ${cant} persona(s):\n\n` + partes.join("\n");
  if (musica) texto += `\n\nSugerencia musical: ${musica}`;
  const url = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank");
});

// Botón mute
if (muteBtn && audioEl) {
  muteBtn.addEventListener("click", () => {
    audioEl.muted = !audioEl.muted;
    muteBtn.textContent = audioEl.muted ? "🔇" : "🔊";
  });
}

});