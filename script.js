// RELOJ
function updateClock() {
  const now = new Date();
  document.getElementById("clock").innerText =
    now.toLocaleTimeString();
}
setInterval(updateClock, 1000);

// FRASES MOTIVACIONALES
const quotes = [
  "El éxito es la suma de pequeños esfuerzos.",
  "Nunca pares de aprender.",
  "El futuro depende de lo que hagas hoy.",
  "Cree en ti mismo."
];
document.getElementById("quote").innerText =
  quotes[Math.floor(Math.random() * quotes.length)];

// CLIMA (API OpenWeatherMap)
async function updateWeather() {
  const apiKey = 'f0364d2a4e99337487a5b2dd56f5f6f7';
  const city = 'Buenos Aires,AR';
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&lang=es&units=metric`;

  const weatherText = document.getElementById('weather-text');
  const weatherEmoji = document.getElementById('weather-emoji');

  try {
    const res = await fetch(url);
    const data = await res.json();
    const desc = data.weather[0].description.toLowerCase();
    const hour = new Date().getHours();

    let emoji = "🌡️";
    if (desc.includes('nube')) emoji = "☁️";
    else if (desc.includes('lluvia') || desc.includes('tormenta')) emoji = "⛈️";
    else if (hour >= 20 || hour < 6) emoji = "🌙";
    else if (desc.includes('sol') || desc.includes('despejado')) emoji = "☀️";

    weatherEmoji.textContent = emoji;
    weatherText.textContent = `${data.weather[0].description}, ${Math.round(data.main.temp)}°C`;
  } catch (e) {
    weatherText.textContent = "No se pudo cargar el clima";
    weatherEmoji.textContent = "☁️"; // Emoji por defecto si hay error
  }
}
updateWeather();
setInterval(updateWeather, 600000); // Actualiza cada 10 minutos
// LISTA DE TAREAS
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    li.innerText = t;
    li.onclick = () => removeTask(i);
    list.appendChild(li);
  });
}
function addTask() {
  const input = document.getElementById("taskInput");
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  if (input.value.trim()) {
    tasks.push(input.value);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    input.value = "";
    loadTasks();
  }
}
function removeTask(i) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(i, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}
loadTasks();

// NOTAS
function loadNotes() {
  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  const container = document.getElementById("noteContainer");
  container.innerHTML = "";
  notes.forEach(n => {
    const div = document.createElement("div");
    div.className = "note";
    div.innerText = n;
    container.appendChild(div);
  });
}
function saveNote() {
  const input = document.getElementById("noteInput");
  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  if (input.value.trim()) {
    notes.push(input.value);
    localStorage.setItem("notes", JSON.stringify(notes));
    input.value = "";
    loadNotes();
  }
}
loadNotes();

// ---------- Cambio de "estaciones" (4 modos con fondos distintos) ----------
const themeToggle = document.getElementById('themeToggle');
const bgVideo = document.getElementById('bgVideo');
const bgSource = bgVideo ? bgVideo.querySelector('source') : null;

// Videos únicos por estación
const fondos = {
  primavera: 'https://cdn.pixabay.com/video/2019/06/19/24540-343454476_large.mp4', // 🌸 primavera
  verano: 'https://cdn.pixabay.com/video/2022/08/30/129631-744710048_large.mp4',   // ☀️ verano
  otono: 'https://cdn.pixabay.com/video/2021/10/12/91854-633384717_large.mp4',     // 🍂 otoño
  invierno: 'https://cdn.pixabay.com/video/2022/01/08/103801-664525219_large.mp4'  // ❄️ invierno
};

// Orden de estaciones
const estaciones = ['primavera', 'verano', 'otono', 'invierno'];
// Emoji / texto para el botón
const etiquetas = {
  primavera: '🌸 Primavera',
  verano: '☀️ Verano',
  otono: '🍂 Otoño',
  invierno: '❄️ Invierno'
};

// Recuperar estación guardada
let estacionActual = localStorage.getItem('season') || 'primavera';
let indice = estaciones.indexOf(estacionActual);
if (indice === -1) indice = 0;

function applySeason(season) {
  // limpiar clases previas
  document.body.classList.remove('primavera', 'verano', 'otono', 'invierno', 'light-mode');

  // aplicar clase
  document.body.classList.add(season);

  // compatibilidad con light-mode: solo primavera y otoño
  if (season === 'primavera' || season === 'otono') {
    document.body.classList.add('light-mode');
  }

  // actualizar botón
  if (themeToggle) themeToggle.textContent = etiquetas[season] || season;

  // cambiar video de fondo
  if (bgSource) {
    bgSource.src = fondos[season];
    bgVideo.load();
    try { bgVideo.play(); } catch (e) {}
  }

  // guardar selección
  localStorage.setItem('season', season);
}

// avanzar estación
function nextSeason() {
  indice = (indice + 1) % estaciones.length;
  estacionActual = estaciones[indice];
  applySeason(estacionActual);
}

// inicializar
applySeason(estaciones[indice]);

if (themeToggle) {
  themeToggle.addEventListener('click', nextSeason);
}


const btnAccion = document.getElementById('btnAccion');
const sideMenu = document.getElementById('sideMenu');

// Abrir/cerrar menú al hacer clic en el botón
btnAccion.addEventListener('click', () => {
  sideMenu.classList.toggle('open');
});

// Cerrar menú al hacer clic fuera del menú (opcional)
document.addEventListener('click', (e) => {
  if (
    sideMenu.classList.contains('open') &&
    !sideMenu.contains(e.target) &&
    e.target !== btnAccion
  ) {
    sideMenu.classList.remove('open');
  }
});

// 📅 Calendario interactivo
const monthYear = document.getElementById("monthYear");
const calendarBody = document.getElementById("calendarBody");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");

let currentDate = new Date();
let events = JSON.parse(localStorage.getItem("calendarEvents")) || {};

function renderCalendar(date) {
  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const startDay = firstDay.getDay() === 0 ? 7 : firstDay.getDay(); // Lunes=1, Domingo=7
  const daysInMonth = lastDay.getDate();

  monthYear.textContent = date.toLocaleString("es-ES", { month: "long", year: "numeric" });

  calendarBody.innerHTML = "";
  let row = document.createElement("tr");

  // Espacios antes del primer día
  for (let i = 1; i < startDay; i++) {
    row.appendChild(document.createElement("td"));
  }

  // Días del mes
  for (let day = 1; day <= daysInMonth; day++) {
    const cell = document.createElement("td");
    cell.textContent = day;

    let cellDate = `${year}-${month + 1}-${day}`;

    // Día actual
    if (
      day === new Date().getDate() &&
      month === new Date().getMonth() &&
      year === new Date().getFullYear()
    ) {
      cell.classList.add("today");
    }

    // Eventos guardados
    if (events[cellDate]) {
      cell.classList.add("event");
      cell.title = events[cellDate];
    }

    // Click para añadir evento
    cell.addEventListener("click", () => {
      const eventText = prompt("Agregar evento para " + cellDate, events[cellDate] || "");
      if (eventText) {
        events[cellDate] = eventText;
        localStorage.setItem("calendarEvents", JSON.stringify(events));
        renderCalendar(currentDate);
      }
    });

    row.appendChild(cell);

    // Cambiar de fila al domingo
    if ((startDay - 1 + day) % 7 === 0) {
      calendarBody.appendChild(row);
      row = document.createElement("tr");
    }
  }

  // Añadir última fila
  if (row.children.length > 0) {
    calendarBody.appendChild(row);
  }
}

// Botones
prevMonthBtn.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar(currentDate);
});

nextMonthBtn.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar(currentDate);
});

// Inicializar
renderCalendar(currentDate);


// ✅ Seguimiento de Hábitos
const habitInput = document.getElementById("habitInput");
const addHabitBtn = document.getElementById("addHabitBtn");
const habitList = document.getElementById("habitList");

let habits = JSON.parse(localStorage.getItem("habits")) || {};

function renderHabits() {
  habitList.innerHTML = "";

  Object.keys(habits).forEach(habitName => {
    const habitDiv = document.createElement("div");
    habitDiv.classList.add("habit");

    const title = document.createElement("h3");
    title.textContent = habitName;
    habitDiv.appendChild(title);

    const daysDiv = document.createElement("div");
    daysDiv.classList.add("habit-days");

    const days = ["L", "M", "X", "J", "V", "S", "D"];

    days.forEach((day, i) => {
      const dayDiv = document.createElement("div");
      dayDiv.textContent = day;

      if (habits[habitName][i]) {
        dayDiv.classList.add("done");
      }

      dayDiv.addEventListener("click", () => {
        habits[habitName][i] = !habits[habitName][i];
        localStorage.setItem("habits", JSON.stringify(habits));
        renderHabits();
      });

      daysDiv.appendChild(dayDiv);
    });

    habitDiv.appendChild(daysDiv);
    habitList.appendChild(habitDiv);
  });
}

addHabitBtn.addEventListener("click", () => {
  const habitName = habitInput.value.trim();
  if (habitName && !habits[habitName]) {
    habits[habitName] = [false, false, false, false, false, false, false];
    localStorage.setItem("habits", JSON.stringify(habits));
    habitInput.value = "";
    renderHabits();
  }
});

renderHabits();


// 🎵 Reproductor de música estilo Spotify
const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const trackTitle = document.getElementById("track-title");
const playPauseBtn = document.getElementById("playPauseBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const playlistItems = document.querySelectorAll("#playlist li");

let currentTrack = 0;
let isPlaying = false;

function loadTrack(index) {
  playlistItems.forEach(item => item.classList.remove("active"));
  const selected = playlistItems[index];
  selected.classList.add("active");

  const src = selected.getAttribute("data-src");
  const coverSrc = selected.getAttribute("data-cover");

  trackTitle.textContent = selected.textContent;
  cover.src = coverSrc;

  if (src.includes("youtube")) {
    audio.style.display = "none";
    audio.pause();
    document.querySelector(".player-controls").innerHTML = `
      <h3 id="track-title">${selected.textContent}</h3>
      <iframe width="100%" height="200" src="${src}" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
    `;
  } else {
    audio.style.display = "block";
    document.querySelector(".player-controls").innerHTML = `
      <h3 id="track-title">${selected.textContent}</h3>
      <audio id="audio" controls autoplay>
        <source src="${src}" type="audio/mp3">
      </audio>
      <div class="buttons">
        <button id="prevBtn">⏮️</button>
        <button id="playPauseBtn">${isPlaying ? "⏸️" : "▶️"}</button>
        <button id="nextBtn">⏭️</button>
      </div>
    `;
  }
}

function playTrack() {
  audio.play();
  isPlaying = true;
  playPauseBtn.textContent = "⏸️";
}

function pauseTrack() {
  audio.pause();
  isPlaying = false;
  playPauseBtn.textContent = "▶️";
}

playlistItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    currentTrack = index;
    loadTrack(currentTrack);
  });
});

prevBtn.addEventListener("click", () => {
  currentTrack = (currentTrack - 1 + playlistItems.length) % playlistItems.length;
  loadTrack(currentTrack);
});

nextBtn.addEventListener("click", () => {
  currentTrack = (currentTrack + 1) % playlistItems.length;
  loadTrack(currentTrack);
});

playPauseBtn.addEventListener("click", () => {
  if (isPlaying) {
    pauseTrack();
  } else {
    playTrack();
  }
});

// Inicializar primer tema
loadTrack(currentTrack);
"/chat"
