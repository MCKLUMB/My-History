// === EDITE AQUI SUAS MÚSICAS, FOTOS E VÍDEOS ===
const tracks = [
  {
    title: "Onde Tudo Começou",
    artist: "Capítulo 1 • Instagram",
    duration: "2:45",
    cover: "midia/capa-album.jpg",
    src: "midia/musica1.mp3",
    story: "Foi no Instagram que tudo começou. Uma cantada, a sua risada e pronto: eu já sabia que você era diferente."
  },
  {
    title: "Nossa Música (Especial de Natal)",
    artist: "Capítulo 2 • Feita pra você",
    duration: "3:12",
    cover: "midia/foto1.jpg",
    src: "midia/musica2.mp3",
    story: "Desde o dia 23 de janeiro de 2024, cada momento contigo vale mais que qualquer presente. Feliz Natal, meu amor!"
  }
];

const photos = [
  { src: "midia/foto1.jpg", caption: "Um dos meus dias favoritos contigo" },
  { src: "midia/foto2.jpg", caption: "O sorriso que me ganhou logo de cara" }
];

const videos = [
  {
    src: "midia/video1.mp4",
    title: "Nosso momento",
    description: "Impossível não sorrir vendo esse vídeo."
  }
];

// === LÓGICA DO APP ===
const audio = document.getElementById("audioPlayer");
const trackListEl = document.getElementById("trackList");
const photoGridEl = document.getElementById("photoGrid");
const videoListEl = document.getElementById("videoList");

const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");
const playerThumb = document.getElementById("playerThumb");
const storyText = document.getElementById("storyText");
const progressBar = document.getElementById("progressBar");

const mainPlayIcon = document.getElementById("mainPlayIcon");
const miniPlayIcon = document.getElementById("miniPlayIcon");

let currentTrack = 0;
let isPlaying = false;

// Renderiza Músicas
function renderTracks() {
  trackListEl.innerHTML = tracks.map((t, i) => `
    <li class="track-item ${i === currentTrack && isPlaying ? 'playing' : ''}" data-index="${i}">
      <img src="${t.cover}" alt="${t.title}" onerror="this.src='https://via.placeholder.com/48/181818/1DB954?text=♪'" />
      <div class="track-item-info">
        <div class="track-item-title">${t.title}</div>
        <div class="track-item-sub">${t.artist}</div>
      </div>
      <span class="track-duration">${t.duration}</span>
    </li>
  `).join("");

  document.querySelectorAll(".track-item").forEach(item => {
    item.addEventListener("click", () => {
      const idx = Number(item.dataset.index);
      loadTrack(idx);
      playAudio();
    });
  });
}

// Renderiza Fotos
function renderPhotos() {
  photoGridEl.innerHTML = photos.map((p, i) => `
    <div class="photo-card" data-index="${i}">
      <img src="${p.src}" alt="${p.caption}" loading="lazy" />
      <p>${p.caption}</p>
    </div>
  `).join("");

  const modal = document.getElementById("photoModal");
  const modalImg = document.getElementById("modalImg");
  const modalCaption = document.getElementById("modalCaption");

  document.querySelectorAll(".photo-card").forEach(card => {
    card.addEventListener("click", () => {
      const p = photos[Number(card.dataset.index)];
      modalImg.src = p.src;
      modalCaption.textContent = p.caption;
      modal.classList.add("open");
    });
  });

  document.getElementById("modalClose").addEventListener("click", () => {
    modal.classList.remove("open");
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}

// Renderiza Vídeos
function renderVideos() {
  videoListEl.innerHTML = videos.map(v => `
    <div class="video-card">
      <video controls playsinline preload="metadata">
        <source src="${v.src}" type="video/mp4" />
      </video>
      <h3>${v.title}</h3>
      <p>${v.description}</p>
    </div>
  `).join("");
}

function loadTrack(idx) {
  currentTrack = idx;
  const t = tracks[idx];
  audio.src = t.src;
  playerTitle.textContent = t.title;
  playerArtist.textContent = t.artist;
  playerThumb.src = t.cover;
  storyText.textContent = t.story;
  renderTracks();
}

function playAudio() {
  audio.play().then(() => {
    isPlaying = true;
    mainPlayIcon.className = "fa-solid fa-pause";
    miniPlayIcon.className = "fa-solid fa-pause";
    renderTracks();
  }).catch(() => {});
}

function pauseAudio() {
  audio.pause();
  isPlaying = false;
  mainPlayIcon.className = "fa-solid fa-play";
  miniPlayIcon.className = "fa-solid fa-play";
  renderTracks();
}

function togglePlay() {
  if (!audio.src) loadTrack(0);
  isPlaying ? pauseAudio() : playAudio();
}

document.getElementById("btnPlayMain").addEventListener("click", togglePlay);
document.getElementById("btnPlayPause").addEventListener("click", togglePlay);

document.getElementById("btnNext").addEventListener("click", () => {
  loadTrack((currentTrack + 1) % tracks.length);
  playAudio();
});

document.getElementById("btnPrev").addEventListener("click", () => {
  loadTrack((currentTrack - 1 + tracks.length) % tracks.length);
  playAudio();
});

audio.addEventListener("ended", () => {
  loadTrack((currentTrack + 1) % tracks.length);
  playAudio();
});

audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progressBar.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
  }
});

// Botão Curtir
document.getElementById("btnLike").addEventListener("click", (e) => {
  e.currentTarget.classList.toggle("liked");
});

// Troca de Abas
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// Inicializa
renderTracks();
renderPhotos();
renderVideos();
loadTrack(0);

// === CONTADORES DE DIAS ===
function formatElapsed(startDateStr) {
  const start = new Date(startDateStr);
  const now = new Date();
  const diffMs = now - start;

  if (diffMs < 0) return "Em breve";

  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  return `${totalDays} dias`;
}

function updateCounters() {
  document.getElementById("countMsg").textContent = formatElapsed("2024-01-10T00:00:00");
  document.getElementById("countDate").textContent = formatElapsed("2024-01-18T00:00:00");
  document.getElementById("countLove").textContent = formatElapsed("2024-01-23T00:00:00");
}

updateCounters();
setInterval(updateCounters, 60000); // atualiza a cada minuto











