// ===== CONFIGURACIÓN RÁPIDA =====
window.CONF = {
  nombre: "Isa",
  whatsapp: "5493412000000",
  fechaISO: "2025-08-30T20:30:00-03:00",
  lugarNombre: "La Rural Pergamino",
  lugarMaps: "https://maps.app.goo.gl/Kq9VPMWYU6c5TrD57",
  hashtag: "#isafest",
  dresscode: "Formal & elegante",
  // Splash / música
  enableGate: true,
  audio: "audio/love-again.mp3",
  // imágenes
  imgHero: "img/hero.jpg",
  logo: "img/logo.png",
  carr1: ["img/c1.jpg","img/c2.jpg","img/c3.jpg"],
  carr2: ["img/c4.jpg","img/c5.jpg","img/c6.jpg"],
  imgFinal: "img/Final.jpg",
  // íconos personalizados (dejar vacío para usar SVGs)
  icons: { 
    diamond: "icons/diamond.gif", 
    gift: "icons/gift.gif", 
    camera: "icons/camera.gif"
  },
  // regalos
  regalos: {
    titular: "Isabela Cubino",
    banco: "Prex",
    cuenta: "23262140",
    cvu: "0000013000032232621403",
    alias: "50393105.PREX"
  }
};

const $ = s => document.querySelector(s);
const C = window.CONF;

// Música (se conecta al gate)
const audioEl = document.getElementById("bgm");
if (audioEl && C.audio) { 
  audioEl.src = C.audio; 
  audioEl.volume = 0.85; 
}

// Gate / Pantalla de inicio (usa la imagen del hero de fondo)
if (C.enableGate) {
  const gate = document.getElementById("gate");
  const gateNombre = document.getElementById("gateNombre");
  const gateBtn = document.getElementById("gateBtn");
  if (gate && gateBtn) {
    gateNombre.textContent = C.nombre || "Isa";
    gate.style.backgroundImage = `linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.6)), url('${C.imgHero}')`;
    gate.style.backgroundSize = "cover";
    gate.style.backgroundPosition = "center";
    gate.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    gateBtn.addEventListener("click", () => {
      gate.classList.add("hidden");
      document.body.style.overflow = "";
    });
  }
}

// Medios y textos base
document.getElementById("heroImg").src = C.imgHero;
const logoEl = document.getElementById("logoImg");
if (C.logo) logoEl.src = C.logo;
document.getElementById("finalImg").src = C.imgFinal;
document.getElementById("footerNombre").textContent = C.nombre || "Isa";
document.getElementById("nombreSpan").textContent = C.nombre || "Isa";
document.getElementById("hashtagTxt").textContent = C.hashtag || "#isafest";
document.getElementById("dressTxt").textContent = C.dresscode || "";
document.getElementById("lugarNombre").textContent = C.lugarNombre;
document.getElementById("mapsLink").href = C.lugarMaps;
document.getElementById("mapBtn").href = C.lugarMaps;

// ¿Cuándo?
const d = new Date(C.fechaISO);
const fechaLarga = d.toLocaleDateString("es-AR",{weekday:"long",year:"numeric",month:"long",day:"numeric"}).toUpperCase();
const hora = d.toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit",hour12:false});
document.getElementById("cuandoTxt").textContent = `${fechaLarga} · ${hora} HS`;

// íconos personalizados (dejar vacío para usar SVGs)
 icons: { diamond: "icons/diamond.gif", gift: "icons/gift.gif", camera: "" },

// Contador
function tick(){
  const t = new Date(C.fechaISO).getTime() - Date.now();
  const dd = Math.max(0, Math.floor(t/86400000));
  const hh = Math.max(0, Math.floor((t%86400000)/3600000));
  const mm = Math.max(0, Math.floor((t%3600000)/60000));
  const ss = Math.max(0, Math.floor((t%60000)/1000));
  document.getElementById("dd").textContent = dd;
  document.getElementById("hh").textContent = hh;
  document.getElementById("mm").textContent = mm;
  document.getElementById("ss").textContent = ss;
}
tick(); setInterval(tick, 1000);

// Carruseles (1 slide visible, auto swipe)
function mountCarousel(trackId, imgs){
  const track = document.getElementById(trackId);
  if(!track) return;
  track.innerHTML = imgs.map(src => `<img src="${src}" alt="slide">`).join("");
  let idx = 0; const total = imgs.length;
  setInterval(()=>{
    idx = (idx + 1) % total;
    track.style.transform = `translateX(-${idx*100}%)`;
  }, 3000);
}
mountCarousel("carousel1", C.carr1);
mountCarousel("carousel2", C.carr2);

// Mostrar datos de regalos
document.getElementById("r_titular").textContent = C.regalos.titular;
document.getElementById("r_banco").textContent   = C.regalos.banco;
document.getElementById("r_cuenta").textContent  = C.regalos.cuenta;
document.getElementById("r_cvu").textContent     = C.regalos.cvu;
document.getElementById("r_alias").textContent   = C.regalos.alias;

// RSVP dinámico
const guestFields = document.getElementById("guestFields");
function renderGuests(n){
  guestFields.innerHTML = "";
  for(let i=1;i<=n;i++){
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
document.getElementById("rsvpForm").addEventListener("submit", e => {
  e.preventDefault();
  const cant = parseInt(document.querySelector('input[name="cant"]:checked').value, 10);
  const fd = new FormData(e.target);
  const musica = (fd.get("musica") || "").trim();
  let partes = [];
  for(let i=1;i<=cant;i++){
    const nom = fd.get("nombre"+i);
    const ape = fd.get("apellido"+i);
    const diet = fd.get("diet"+i);
    partes.push(`Invitado ${i}: ${nom} ${ape} - Alimentación: ${diet}`);
  }
  let texto = `Hola! Confirmo ${cant} persona(s).\n` + partes.join("\n");
  if(musica) texto += `\nRecomendación musical: ${musica}`;
  const url = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank");
});

// Botón mute
const muteBtn = document.getElementById("muteBtn");
if (muteBtn && audioEl) {
  muteBtn.addEventListener("click", () => {
    audioEl.muted = !audioEl.muted;
    muteBtn.textContent = audioEl.muted ? "🔇" : "🔊";
  });
}