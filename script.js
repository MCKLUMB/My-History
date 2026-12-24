// === 1. SUAS 4 MÚSICAS ===
const tracks = [
  {
    title: "O Nome dela é Gabrielly",
    artist: "Capítulo 1 • Onde Tudo Começou",
    duration: "2:50",
    cover: "midia/capa-album.jpg",
    src: "midia/o-nome-dela-e-gabrielly.mp3",
    story: "Foi no Instagram em 10 de janeiro de 2024 que tudo começou. Uma cantada, a sua risada e pronto."
  },
  {
    title: "Cacheada da Porra",
    artist: "Capítulo 2 • Primeiro Encontro",
    duration: "2:17",
    cover: "midia/capa-album.jpg",
    src: "midia/cacheada-da-porra.mp3",
    story: "18 de janeiro de 2024: o dia em que eu vi de perto esse sorriso e esse jeitinho que me ganharam de vez."
  },
  {
    title: "Não Tem Limite",
    artist: "Capítulo 3 • 23/01/2024",
    duration: "2:45",
    cover: "midia/capa-album.jpg",
    src: "midia/nao-tem-limite.mp3",
    story: "Desde o dia 23 de janeiro de 2024, cada momento contigo vale mais que qualquer presente."
  },
  {
    title: "É um Prazer Viver com Você",
    artist: "Capítulo 4 • Especial de Natal",
    duration: "3:09",
    cover: "midia/capa-album.jpg",
    src: "midia/e-um-prazer-viver-com-voce.mp3",
    story: "Feliz Natal, Amor! Esse site é só um pedacinho do quanto eu amo dividir a vida contigo."
  }
];

// === 2. GERA AS 32 FOTOS AUTOMATICAMENTE ===
const photos = Array.from({ length: 32 }, (_, i) => {
  const num = i + 1;
  return {
    src: `midia/foto${num}.jpg`,
    caption: "Momentos especiais"
  };
});

// === 3. SEUS 4 VÍDEOS ===
const videos = [
  {
    src: "midia/video1.mp4",
    title: "Sempre nas minhas loucuras",
    description: "Impossível não sorrir vendo esse vídeo."
  },
  {
    src: "midia/video2.mp4",
    title: "Fazendo Trend",
    description: "Mais uma lembrança boa que eu amo guardar."
  },
  {
    src: "midia/video3.mp4",
    title: "Momentos curtinhos",
    description: "Cada detalhe contigo vale a pena."
  },
  {
    src: "midia/video4.mp4",
    title: "O primeiro!",
    description: "E que venham muitos outros vídeos juntos ❤️"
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
  audio.src = encodeURI(t.src);
  audio.load();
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
  }).catch((erro) => {
    console.error("Erro ao tocar:", erro);
  });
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
  const elMsg = document.getElementById("countMsg");
  const elDate = document.getElementById("countDate");
  const elLove = document.getElementById("countLove");

  if (elMsg) elMsg.textContent = formatElapsed("2024-01-10T00:00:00");
  if (elDate) elDate.textContent = formatElapsed("2024-01-18T00:00:00");
  if (elLove) elLove.textContent = formatElapsed("2024-01-23T00:00:00");
}

// === INICIALIZA TUDO ===
renderTracks();
renderPhotos();
renderVideos();
loadTrack(0);
updateCounters();

// === TELA DE BLOQUEIO (DATA DE NAMORO) ===
const DATA_CORRETA = "23/01/2024";
const lockScreen = document.getElementById("lockScreen");
const lockCard = document.querySelector(".lock-card");
const lockIcon = document.getElementById("lockIcon");
const passDate = document.getElementById("passDate");
const lockError = document.getElementById("lockError");
const btnUnlock = document.getElementById("btnUnlock");

if (lockScreen) {
  document.body.classList.add("locked");

  // Coloca as barras "/" automaticamente enquanto ela digita no celular
  passDate.addEventListener("input", (e) => {
    let v = e.target.value.replace(/\D/g, "").slice(0, 8);
    if (v.length >= 5) {
      v = `${v.slice(0, 2)}/${v.slice(2, 4)}/${v.slice(4)}`;
    } else if (v.length >= 3) {
      v = `${v.slice(0, 2)}/${v.slice(2)}`;
    }
    e.target.value = v;
    lockError.textContent = "";
  });

  function tentarDesbloquear() {
    if (passDate.value === DATA_CORRETA) {
      lockIcon.className = "fa-solid fa-lock-open";
      lockError.textContent = "";
      document.body.classList.remove("locked");
      lockScreen.classList.add("unlocked");

      // Já tenta dar play na primeira música ao desbloquear!
      playAudio();
    } else {
      lockError.textContent = "Ops! Não é essa data... tenta de novo ❤️";
      lockCard.classList.remove("shake");
      void lockCard.offsetWidth; // reinicia a animação
      lockCard.classList.add("shake");
    }
  }

  btnUnlock.addEventListener("click", tentarDesbloquear);
  passDate.addEventListener("keypress", (e) => {
    if (e.key === "Enter") tentarDesbloquear();
  });
}
setInterval(updateCounters, 60000);
