/* ==========================================================================
   carousel.js
   Fait défiler automatiquement les "couches" (div) du panneau
   publicitaire, une par une, avec un effet de rotation (voir le CSS
   ".ad-layer" dans style.css).
   ========================================================================== */

// Le temps (en millisecondes) pendant lequel chaque couche reste affichée.
const ROTATION_DELAY = 3000;

// On garde en mémoire l'identifiant du minuteur (setInterval) pour
// pouvoir l'arrêter avec le bouton Pause.
let rotationTimer = null;
let currentIndex = 0;
let layers = [];
let isPlaying = true;

document.addEventListener("DOMContentLoaded", function () {
  // 1. On récupère toutes les couches du panneau.
  layers = Array.from(document.querySelectorAll("#adPanel .ad-layer"));
  const dotsContainer = document.getElementById("adDots");
  const playPauseButton = document.getElementById("playPauseBtn");

  if (layers.length === 0) {
    return;
  }

  // 2. On crée un petit point (dot) pour chaque couche, afin de pouvoir
  // cliquer directement dessus.
  layers.forEach(function (layer, index) {
    const dot = document.createElement("div");
    dot.className = "dot" + (index === 0 ? " active" : "");
    dot.addEventListener("click", function () {
      showLayer(index);
      restartTimer(); // on relance le minuteur pour repartir de zéro
    });
    dotsContainer.appendChild(dot);
  });

  // 3. Fonction simple : affiche UNE SEULE couche (celle à "index")
  // et cache toutes les autres.
  function showLayer(index) {
    layers.forEach(function (layer, i) {
      layer.classList.toggle("is-visible", i === index);
    });

    // On met aussi à jour les petits points en bas.
    const dots = dotsContainer.querySelectorAll(".dot");
    dots.forEach(function (dot, i) {
      dot.classList.toggle("active", i === index);
    });

    currentIndex = index;
  }

  // 4. Fonction simple : passe à la couche suivante (et revient au
  // début après la dernière).
  function showNextLayer() {
    const nextIndex = (currentIndex + 1) % layers.length;
    showLayer(nextIndex);
  }

  // 5. Démarre la rotation automatique.
  function startTimer() {
    rotationTimer = setInterval(showNextLayer, ROTATION_DELAY);
  }

  // 6. Arrête la rotation automatique.
  function stopTimer() {
    clearInterval(rotationTimer);
  }

  // 7. Relance le minuteur depuis le début (utilisé après un clic manuel).
  function restartTimer() {
    if (isPlaying) {
      stopTimer();
      startTimer();
    }
  }

  // 8. Bouton Play / Pause.
  playPauseButton.addEventListener("click", function () {
    isPlaying = !isPlaying;

    if (isPlaying) {
      startTimer();
      playPauseButton.innerHTML = '<i class="bi bi-pause-fill"></i> Pause';
    } else {
      stopTimer();
      playPauseButton.innerHTML = '<i class="bi bi-play-fill"></i> Lecture';
    }
  });

  // 9. On démarre la rotation automatique dès le chargement de la page.
  startTimer();
});
