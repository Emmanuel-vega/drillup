const sidebar = document.querySelector("#sidebar");
const overlay = document.querySelector("#overlay");
const openMenu = document.querySelector("#openMenu");
const closeMenu = document.querySelector("#closeMenu");
const lightMode = document.querySelector("#lightMode");
const darkMode = document.querySelector("#darkMode");
const homeView = document.querySelector("#homeView");
const exerciseGrid = document.querySelector("#exerciseGrid");
const categoryView = document.querySelector("#categoryView");
const detailView = document.querySelector("#detailView");
const contentView = document.querySelector("#contentView");
const routineGrid = document.querySelector("#routineGrid");
const categoryTitle = document.querySelector("#categoryTitle");
const categoryDescription = document.querySelector("#categoryDescription");
const firstRoutineButton = document.querySelector("#firstRoutineButton");
const backToHome = document.querySelector("#backToHome");
const backToCategory = document.querySelector("#backToCategory");
const detailCategory = document.querySelector("#detailCategory");
const detailAnimation = document.querySelector("#detailAnimation");
const detailTitle = document.querySelector("#detailTitle");
const detailDescription = document.querySelector("#detailDescription");
const detailLevel = document.querySelector("#detailLevel");
const detailTime = document.querySelector("#detailTime");
const helpPanel = document.querySelector("#helpPanel");
const helpText = document.querySelector("#helpText");
const timerButton = document.querySelector("#timerButton");
const timerDisplay = document.querySelector("#timerDisplay");
const previousExercise = document.querySelector("#previousExercise");
const nextExercise = document.querySelector("#nextExercise");
const historyContent = document.querySelector("#historyContent");
const placeholderContent = document.querySelector("#placeholderContent");
const refereeContent = document.querySelector("#refereeContent");
const contentTitle = document.querySelector("#contentTitle");
const contentDescription = document.querySelector("#contentDescription");
const previewFigure = document.querySelector("#previewFigure");
const previewGroup = document.querySelector("#previewGroup");
const previewTitle = document.querySelector("#previewTitle");
const previewText = document.querySelector("#previewText");

const sections = {
  "#historia": {
    title: "Historia del baloncesto",
    description: "Aquí irá el origen del baloncesto, su evolución, reglas importantes y momentos destacados."
  },
  "#senales": {
    title: "Señalizaciones arbitrales",
    description: "Aquí se mostrarán las señales de los árbitros con su significado y ejemplos visuales."
  },
  "#jugadas": {
    title: "Jugadas",
    description: "Aquí se explicarán jugadas ofensivas y defensivas con diagramas sencillos."
  },
  "#usuario": {
    title: "Usuario",
    description: "Aquí estará el perfil del usuario, su progreso y las rutinas guardadas."
  }
};

const categories = {
  dribbling: {
    title: "Dribbling",
    description: "Mejora el control del balón, la coordinación y la seguridad al avanzar o proteger la pelota.",
    animation: "dribble",
    exercises: [
      {
        name: "Driblar con la mano izquierda",
        summary: "Control básico con la mano no dominante.",
        description: "Agáchate ligeramente, separa los pies al ancho de los hombros, mantén la espalda recta y bota el balón con la mano izquierda. Mira al frente mientras controlas el rebote a la altura de la cintura.",
        help: "Este ejercicio fortalece la mano no dominante y ayuda a mantener el control del balón bajo presión.",
        level: "Nivel básico",
        time: "45 segundos"
      },
      {
        name: "Driblar con la mano derecha",
        summary: "Control básico con la mano dominante.",
        description: "Bota el balón con la mano derecha, flexiona las rodillas y mantén el cuerpo estable. Evita mirar constantemente el balón para mejorar la visión de juego.",
        help: "Sirve para ganar seguridad en desplazamientos y preparar cambios de ritmo.",
        level: "Nivel básico",
        time: "45 segundos"
      },
      {
        name: "Cambio de mano frontal",
        summary: "Pasa el balón de una mano a otra.",
        description: "Bota el balón frente al cuerpo, empújalo hacia la otra mano y acompaña el movimiento con una ligera flexión de piernas.",
        help: "Ayuda a superar defensores y cambiar de dirección sin perder el control.",
        level: "Nivel intermedio",
        time: "1 minuto"
      },
      {
        name: "Dribbling bajo",
        summary: "Bote rápido y protegido.",
        description: "Bota el balón cerca del suelo, con el cuerpo bajo y la mano encima del balón. Mantén el control sin levantar demasiado el rebote.",
        help: "Es útil para proteger el balón cuando un defensor está cerca.",
        level: "Nivel intermedio",
        time: "40 segundos"
      },
      {
        name: "Dribbling en zigzag",
        summary: "Control con cambios de dirección.",
        description: "Avanza en zigzag, cambia de mano en cada dirección y mantén la vista al frente. Controla el cuerpo antes de acelerar.",
        help: "Mejora la coordinación entre pies, manos y lectura del espacio.",
        level: "Nivel avanzado",
        time: "1 minuto"
      }
    ]
  },
  tiro: {
    title: "Tiro",
    description: "Entrena la técnica de lanzamiento, el equilibrio corporal y la precisión frente al aro.",
    animation: "shot",
    exercises: [
      {
        name: "Tiro cerca del aro",
        summary: "Lanzamiento corto con buena postura.",
        description: "Ubícate cerca del aro, flexiona las rodillas y lanza con una mano guía y una mano de impulso. Termina con la muñeca apuntando hacia el aro.",
        help: "Refuerza la mecánica del tiro antes de aumentar la distancia.",
        level: "Nivel básico",
        time: "10 repeticiones"
      },
      {
        name: "Tiro de media distancia",
        summary: "Precisión desde zona intermedia.",
        description: "Colócate a media distancia, alinea pies y hombros hacia el aro, flexiona y lanza manteniendo el equilibrio.",
        help: "Mejora la confianza para lanzar durante una jugada.",
        level: "Nivel intermedio",
        time: "12 repeticiones"
      },
      {
        name: "Tiro después de driblar",
        summary: "Lanza al detener el bote.",
        description: "Realiza dos botes, detente con control, acomoda los pies y lanza sin perder la postura.",
        help: "Simula situaciones reales de juego al crear espacio para tirar.",
        level: "Nivel intermedio",
        time: "10 repeticiones"
      },
      {
        name: "Tiro libre",
        summary: "Rutina fija desde la línea.",
        description: "Respira, coloca los pies, bota el balón de forma controlada y lanza repitiendo siempre la misma rutina.",
        help: "Desarrolla concentración y consistencia en momentos de presión.",
        level: "Nivel básico",
        time: "10 lanzamientos"
      },
      {
        name: "Tiro con salto",
        summary: "Lanzamiento con elevación.",
        description: "Flexiona, salta verticalmente y suelta el balón en el punto más alto, cuidando la caída equilibrada.",
        help: "Permite lanzar por encima de la defensa con mayor estabilidad.",
        level: "Nivel avanzado",
        time: "8 repeticiones"
      }
    ]
  },
  pases: {
    title: "Pases",
    description: "Desarrolla precisión, comunicación y velocidad para mover el balón con tus compañeros.",
    animation: "passes",
    exercises: [
      {
        name: "Pase de pecho",
        summary: "Pase directo al compañero.",
        description: "Sujeta el balón frente al pecho, extiende los brazos y dirige el pase al pecho del compañero.",
        help: "Es uno de los pases más seguros para mover el balón rápido.",
        level: "Nivel básico",
        time: "15 repeticiones"
      },
      {
        name: "Pase picado",
        summary: "Pase con rebote en el suelo.",
        description: "Envía el balón hacia el suelo para que rebote antes de llegar al compañero. Apunta a una zona intermedia entre ambos.",
        help: "Sirve para evitar manos defensivas y entregar el balón con seguridad.",
        level: "Nivel básico",
        time: "15 repeticiones"
      },
      {
        name: "Pase por encima de la cabeza",
        summary: "Pase alto y fuerte.",
        description: "Lleva el balón sobre la cabeza, extiende los brazos y dirige el pase hacia el objetivo.",
        help: "Funciona para superar defensores o iniciar salidas rápidas.",
        level: "Nivel intermedio",
        time: "12 repeticiones"
      },
      {
        name: "Pase lateral",
        summary: "Entrega rápida hacia un costado.",
        description: "Gira ligeramente el tronco y envía el balón hacia un compañero ubicado a un lado.",
        help: "Ayuda a mover la defensa y encontrar mejores espacios.",
        level: "Nivel intermedio",
        time: "12 repeticiones"
      },
      {
        name: "Pase en movimiento",
        summary: "Pase mientras avanzas.",
        description: "Corre de forma controlada, mira al compañero y realiza el pase sin detener completamente el cuerpo.",
        help: "Mejora la coordinación durante contraataques y jugadas rápidas.",
        level: "Nivel avanzado",
        time: "1 minuto"
      }
    ]
  },
  pliometria: {
    title: "Pliometría",
    description: "Aumenta la potencia de salto, la reacción y la explosividad en acciones de juego.",
    animation: "plyo",
    exercises: [
      {
        name: "Saltos al cajón",
        summary: "Potencia vertical.",
        description: "Flexiona las rodillas, impulsa el cuerpo hacia arriba y aterriza sobre el cajón con ambos pies.",
        help: "Fortalece piernas y mejora el salto para rebotes y entradas.",
        level: "Nivel intermedio",
        time: "8 repeticiones"
      },
      {
        name: "Saltos laterales",
        summary: "Reacción de lado a lado.",
        description: "Salta de un lado al otro con ambos pies, manteniendo el abdomen firme y la caída suave.",
        help: "Mejora la agilidad defensiva y los cambios de dirección.",
        level: "Nivel básico",
        time: "30 segundos"
      },
      {
        name: "Sentadilla con salto",
        summary: "Explosividad desde piernas.",
        description: "Baja en sentadilla, impulsa el cuerpo hacia arriba y aterriza con control.",
        help: "Aumenta la potencia para saltar y acelerar.",
        level: "Nivel intermedio",
        time: "10 repeticiones"
      },
      {
        name: "Skipping explosivo",
        summary: "Rodillas arriba con ritmo.",
        description: "Eleva las rodillas rápidamente, usa los brazos para acompañar el movimiento y mantén el tronco firme.",
        help: "Activa velocidad, coordinación y reacción.",
        level: "Nivel básico",
        time: "30 segundos"
      },
      {
        name: "Zancadas con salto",
        summary: "Cambio explosivo de piernas.",
        description: "Desde posición de zancada, salta y cambia la pierna delantera antes de caer.",
        help: "Mejora fuerza unilateral y estabilidad en movimientos intensos.",
        level: "Nivel avanzado",
        time: "8 repeticiones"
      }
    ]
  },
  velocidad: {
    title: "Velocidad",
    description: "Mejora la aceleración, la reacción y los desplazamientos cortos propios del baloncesto.",
    animation: "speed",
    exercises: [
      {
        name: "Sprint corto",
        summary: "Aceleración en pocos metros.",
        description: "Sal desde posición baja y corre de forma explosiva durante pocos metros, cuidando la postura.",
        help: "Ayuda a ganar ventaja en cortes, transiciones y defensas rápidas.",
        level: "Nivel básico",
        time: "6 repeticiones"
      },
      {
        name: "Desplazamiento defensivo",
        summary: "Movimiento lateral controlado.",
        description: "Flexiona rodillas, abre los brazos y desplázate lateralmente sin cruzar los pies.",
        help: "Mejora la defensa individual y la estabilidad.",
        level: "Nivel básico",
        time: "30 segundos"
      },
      {
        name: "Arranque y frenado",
        summary: "Control al acelerar y detenerse.",
        description: "Acelera unos metros y frena con pasos cortos, manteniendo el equilibrio.",
        help: "Evita pérdidas de control al cambiar de ritmo.",
        level: "Nivel intermedio",
        time: "8 repeticiones"
      },
      {
        name: "Cambio de dirección",
        summary: "Giro rápido con estabilidad.",
        description: "Corre hacia un punto, cambia de dirección y acelera hacia el siguiente objetivo.",
        help: "Sirve para atacar espacios y reaccionar ante el rival.",
        level: "Nivel intermedio",
        time: "1 minuto"
      },
      {
        name: "Reacción a señal",
        summary: "Salida al estímulo.",
        description: "Espera una señal visual o sonora y arranca en la dirección indicada.",
        help: "Entrena la respuesta rápida ante jugadas cambiantes.",
        level: "Nivel avanzado",
        time: "1 minuto"
      }
    ]
  },
  core: {
    title: "Core",
    description: "Fortalece abdomen, espalda y estabilidad para proteger el cuerpo durante el juego.",
    animation: "core",
    exercises: [
      {
        name: "Plancha frontal",
        summary: "Estabilidad general.",
        description: "Apoya antebrazos y puntas de los pies, mantén el cuerpo alineado y contrae el abdomen.",
        help: "Mejora la estabilidad para contactos, saltos y cambios de dirección.",
        level: "Nivel básico",
        time: "30 segundos"
      },
      {
        name: "Plancha lateral",
        summary: "Fuerza lateral del tronco.",
        description: "Apoya un antebrazo, eleva la cadera y mantén el cuerpo en línea recta.",
        help: "Fortalece la zona lateral del abdomen y ayuda al equilibrio.",
        level: "Nivel intermedio",
        time: "25 segundos por lado"
      },
      {
        name: "Crunch controlado",
        summary: "Contracción abdominal.",
        description: "Acuéstate boca arriba, flexiona rodillas y eleva ligeramente el tronco sin forzar el cuello.",
        help: "Desarrolla fuerza abdominal con un movimiento seguro.",
        level: "Nivel básico",
        time: "12 repeticiones"
      },
      {
        name: "Elevación de piernas",
        summary: "Control abdominal inferior.",
        description: "Acuéstate boca arriba y eleva las piernas lentamente, manteniendo la espalda estable.",
        help: "Mejora el control del tronco y la resistencia abdominal.",
        level: "Nivel intermedio",
        time: "10 repeticiones"
      },
      {
        name: "Mountain climbers",
        summary: "Core con ritmo.",
        description: "Desde posición de plancha, lleva las rodillas hacia el pecho de forma alternada.",
        help: "Combina estabilidad, coordinación y resistencia.",
        level: "Nivel avanzado",
        time: "30 segundos"
      }
    ]
  },
  movilidad: {
    title: "Movilidad",
    description: "Prepara articulaciones y músculos para moverse con mayor amplitud y menor riesgo.",
    animation: "mobility",
    exercises: [
      {
        name: "Rotación de hombros",
        summary: "Movilidad superior.",
        description: "Realiza círculos amplios con los brazos, primero hacia adelante y luego hacia atrás.",
        help: "Prepara hombros y brazos para pases, tiros y contactos.",
        level: "Nivel básico",
        time: "30 segundos"
      },
      {
        name: "Movilidad de cadera",
        summary: "Apertura y control.",
        description: "Eleva una rodilla y realiza una rotación hacia afuera, alternando ambas piernas.",
        help: "Mejora la amplitud para cambios de dirección y defensa.",
        level: "Nivel básico",
        time: "30 segundos"
      },
      {
        name: "Balanceo de piernas",
        summary: "Activación dinámica.",
        description: "Balancea una pierna hacia adelante y atrás con control, usando apoyo si lo necesitas.",
        help: "Prepara piernas para correr, saltar y frenar.",
        level: "Nivel básico",
        time: "20 segundos por pierna"
      },
      {
        name: "Rotación de tronco",
        summary: "Movilidad de columna.",
        description: "Con pies separados, gira el tronco de lado a lado sin perder la postura.",
        help: "Ayuda en pases, protección del balón y movimientos laterales.",
        level: "Nivel intermedio",
        time: "30 segundos"
      },
      {
        name: "Estocada con rotación",
        summary: "Movilidad completa.",
        description: "Haz una estocada, apoya una mano en el suelo y gira el torso hacia la pierna delantera.",
        help: "Integra cadera, tronco y hombros antes de entrenar.",
        level: "Nivel avanzado",
        time: "6 repeticiones por lado"
      }
    ]
  }
};

let currentCategoryKey = "dribbling";
let currentExerciseIndex = 0;
let timerInterval = null;
let timerSeconds = 0;
let activeTimerSeconds = 0;
let repetitionGoal = 0;
let currentRepetitions = 0;

let savedTheme = "dark";

try {
  savedTheme = localStorage.getItem("drillup-theme") || "dark";
} catch (error) {
  savedTheme = "dark";
}

if (savedTheme === "light") {
  document.body.classList.add("light");
}

function updateThemeButtons() {
  const isLight = document.body.classList.contains("light");
  lightMode.classList.toggle("active", isLight);
  darkMode.classList.toggle("active", !isLight);
}

function openSidebar() {
  sidebar.classList.add("open");
  sidebar.setAttribute("aria-hidden", "false");
  overlay.classList.add("show");
}

function closeSidebar() {
  sidebar.classList.remove("open");
  sidebar.setAttribute("aria-hidden", "true");
  overlay.classList.remove("show");
}

function showViews(...views) {
  [homeView, exerciseGrid, categoryView, detailView, contentView].forEach((view) => {
    view.classList.remove("active-view");
  });

  views.forEach((view) => {
    view.classList.add("active-view");
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function animationMarkup(type) {
  if (type === "passes") {
    return `
      <div class="stickman passes left-player">
        <span class="head"></span><span class="torso"></span><span class="arm arm-left"></span><span class="arm arm-right"></span><span class="leg leg-left"></span><span class="leg leg-right"></span><span class="ball"></span>
      </div>
      <div class="stickman receiver">
        <span class="head"></span><span class="torso"></span><span class="arm arm-left"></span><span class="arm arm-right"></span><span class="leg leg-left"></span><span class="leg leg-right"></span>
      </div>
    `;
  }

  const extra = type === "plyo"
    ? '<div class="box"></div>'
    : type === "speed"
      ? '<div class="speed-line"></div>'
      : type === "core"
        ? '<div class="floor-line"></div>'
        : "";

  const ball = type === "dribble" || type === "shot"
    ? '<span class="ball"></span>'
    : "";

  return `
    ${extra}
    <div class="stickman ${type}">
      <span class="head"></span><span class="torso"></span><span class="arm arm-left"></span><span class="arm arm-right"></span><span class="leg leg-left"></span><span class="leg leg-right"></span>${ball}
    </div>
  `;
}

function parseDuration(text) {
  const normalized = text.toLowerCase();
  const number = Number.parseInt(normalized, 10);

  if (Number.isNaN(number)) {
    return 0;
  }

  if (normalized.includes("minuto")) {
    return number * 60;
  }

  if (normalized.includes("segundo")) {
    return number;
  }

  return 0;
}

function parseRepetitions(text) {
  const normalized = text.toLowerCase();
  const number = Number.parseInt(normalized, 10);

  if (Number.isNaN(number) || !normalized.includes("repeticiones")) {
    return 0;
  }

  return number;
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function playBell() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;

  if (!AudioContext) {
    return;
  }

  const audioContext = new AudioContext();
  const now = audioContext.currentTime;
  const notes = [880, 1174, 1568];

  notes.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, now + index * 0.12);
    gain.gain.setValueAtTime(0.001, now + index * 0.12);
    gain.gain.exponentialRampToValueAtTime(0.32, now + index * 0.12 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.12 + 0.55);

    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(now + index * 0.12);
    oscillator.stop(now + index * 0.12 + 0.6);
  });
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function setupTimer(timeText) {
  stopTimer();
  timerSeconds = parseDuration(timeText);
  repetitionGoal = parseRepetitions(timeText);
  currentRepetitions = 0;
  activeTimerSeconds = timerSeconds;
  timerButton.disabled = false;
  timerButton.closest(".timer-control").classList.toggle("repetition-mode", !timerSeconds && !!repetitionGoal);

  if (timerSeconds) {
    timerDisplay.textContent = formatTime(timerSeconds);
    timerButton.textContent = "Iniciar";
    return;
  }

  if (repetitionGoal) {
    timerDisplay.textContent = `0/${repetitionGoal}`;
    timerButton.textContent = "Contar";
    return;
  }

  timerDisplay.textContent = "--";
  timerButton.textContent = "Sin temporizador";
  timerButton.disabled = true;
}

function startTimer() {
  if (repetitionGoal && !timerSeconds) {
    if (currentRepetitions < 0) {
      currentRepetitions = 0;
      timerDisplay.textContent = `0/${repetitionGoal}`;
      timerButton.textContent = "Contar";
      return;
    }

    currentRepetitions += 1;
    timerDisplay.textContent = `${Math.min(currentRepetitions, repetitionGoal)}/${repetitionGoal}`;

    if (currentRepetitions >= repetitionGoal) {
      timerButton.textContent = "Reiniciar";
      playBell();
      currentRepetitions = -1;
    } else if (currentRepetitions < 0) {
      currentRepetitions = 0;
      timerDisplay.textContent = `0/${repetitionGoal}`;
      timerButton.textContent = "Contar";
    }

    return;
  }

  if (!timerSeconds) {
    return;
  }

  if (timerInterval) {
    stopTimer();
    timerButton.textContent = "Reanudar";
    return;
  }

  if (activeTimerSeconds <= 0) {
    activeTimerSeconds = timerSeconds;
  }

  timerButton.textContent = "Pausar";
  timerDisplay.textContent = formatTime(activeTimerSeconds);

  timerInterval = setInterval(() => {
    activeTimerSeconds -= 1;
    timerDisplay.textContent = formatTime(activeTimerSeconds);

    if (activeTimerSeconds <= 0) {
      stopTimer();
      timerButton.textContent = "Reiniciar";
      playBell();
    }
  }, 1000);
}

function renderCategory(categoryKey) {
  currentCategoryKey = categoryKey;
  currentExerciseIndex = 0;
  const category = categories[categoryKey];

  categoryTitle.textContent = category.title;
  categoryDescription.textContent = category.description;
  routineGrid.innerHTML = "";

  category.exercises.forEach((exercise, index) => {
    const card = document.createElement("article");
    card.className = `routine-card ${index === 0 ? "active" : ""}`;
    card.innerHTML = `
      <div class="animation-stage ${category.animation === "passes" ? "double-stage" : ""}">
        ${animationMarkup(category.animation)}
      </div>
      <h3>${exercise.name}</h3>
      <p>${exercise.summary}</p>
    `;
    card.addEventListener("click", () => renderDetail(index));
    routineGrid.appendChild(card);
  });

  showViews(categoryView);
}

function renderDetail(index) {
  const category = categories[currentCategoryKey];
  const exercise = category.exercises[index];
  currentExerciseIndex = index;

  detailCategory.textContent = category.title;
  detailTitle.textContent = exercise.name;
  detailDescription.textContent = exercise.description;
  detailLevel.textContent = "Nivel intermedio";
  detailTime.textContent = exercise.time;
  helpText.textContent = exercise.help;
  setupTimer(exercise.time);
  detailAnimation.className = `animation-stage large-stage ${category.animation === "passes" ? "double-stage" : ""}`;
  detailAnimation.innerHTML = animationMarkup(category.animation);

  previousExercise.disabled = index === 0;
  nextExercise.disabled = index === category.exercises.length - 1;
  previousExercise.textContent = index === 0 ? "Primer ejercicio" : "← Anterior";
  nextExercise.textContent = index === category.exercises.length - 1 ? "Último ejercicio" : "Siguiente →";

  showViews(detailView);
}

function showHome() {
  showViews(homeView, exerciseGrid);
}

function showContent(hash) {
  const section = sections[hash];

  if (!section) {
    showHome();
    return;
  }

  const isHistory = hash === "#historia";
  const isReferee = hash === "#senales";

  historyContent.hidden = !isHistory;
  refereeContent.hidden = !isReferee;
  placeholderContent.hidden = isHistory || isReferee;

  if (!isHistory && !isReferee) {
    contentTitle.textContent = section.title;
    contentDescription.textContent = section.description;
  }

  showViews(contentView);
}

openMenu.addEventListener("click", openSidebar);
closeMenu.addEventListener("click", closeSidebar);
overlay.addEventListener("click", closeSidebar);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSidebar();
  }
});

function setTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  updateThemeButtons();

  try {
    localStorage.setItem("drillup-theme", theme);
  } catch (error) {
    // El cambio visual sigue funcionando aunque el navegador no guarde la preferencia.
  }
}

updateThemeButtons();

lightMode.addEventListener("click", () => setTheme("light"));
darkMode.addEventListener("click", () => setTheme("dark"));

document.querySelectorAll(".nav-list a").forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    event.preventDefault();

    if (href === "#ejercicios") {
      showHome();
      window.location.hash = "ejercicios";
    } else {
      showContent(href);
      window.location.hash = href.replace("#", "");
    }

    closeSidebar();
  });
});

document.querySelectorAll(".exercise-card").forEach((card) => {
  card.addEventListener("click", () => {
    renderCategory(card.dataset.category);
  });
});

document.querySelectorAll(".signal-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".signal-card").forEach((item) => {
      item.classList.remove("active");
    });

    card.classList.add("active");
    previewGroup.textContent = card.dataset.group;
    previewTitle.textContent = card.dataset.title;
    previewText.textContent = card.dataset.description;
    previewFigure.className = `signal-figure ${card.dataset.figure}`;
  });
});

backToHome.addEventListener("click", showHome);
backToCategory.addEventListener("click", () => renderCategory(currentCategoryKey));
firstRoutineButton.addEventListener("click", () => renderDetail(0));
timerButton.addEventListener("click", startTimer);

previousExercise.addEventListener("click", () => {
  if (currentExerciseIndex > 0) {
    renderDetail(currentExerciseIndex - 1);
  }
});

nextExercise.addEventListener("click", () => {
  const exercises = categories[currentCategoryKey].exercises;
  if (currentExerciseIndex < exercises.length - 1) {
    renderDetail(currentExerciseIndex + 1);
  }
});

if (window.location.hash && window.location.hash !== "#ejercicios") {
  showContent(window.location.hash);
}
