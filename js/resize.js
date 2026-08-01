/* ==========================================================================
   resize.js
   Permet de changer la largeur et la hauteur de l'image en direct
   grâce à deux curseurs (sliders).
   ========================================================================== */

// Taille par défaut, utilisée par le bouton "Taille par défaut".
const DEFAULT_WIDTH = 320;
const DEFAULT_HEIGHT = 220;

document.addEventListener("DOMContentLoaded", function () {
  // 1. On récupère tous les éléments dont on a besoin une seule fois.
  const image = document.getElementById("resizableImage");
  const widthSlider = document.getElementById("widthSlider");
  const heightSlider = document.getElementById("heightSlider");
  const widthValueLabel = document.getElementById("widthValue");
  const heightValueLabel = document.getElementById("heightValue");
  const resetButton = document.getElementById("resetSizeBtn");

  // 2. Fonction simple : applique la largeur choisie à l'image.
  function applyWidth(value) {
    image.style.width = value + "px";
    widthValueLabel.textContent = value + "px";
  }

  // 3. Fonction simple : applique la hauteur choisie à l'image.
  function applyHeight(value) {
    image.style.height = value + "px";
    heightValueLabel.textContent = value + "px";
  }

  // 4. On écoute les mouvements des curseurs.
  //    L'évènement "input" se déclenche pendant que l'utilisateur glisse
  //    le curseur (donc en temps réel).
  widthSlider.addEventListener("input", function () {
    applyWidth(widthSlider.value);
  });

  heightSlider.addEventListener("input", function () {
    applyHeight(heightSlider.value);
  });

  // 5. Bouton pour revenir à la taille par défaut.
  resetButton.addEventListener("click", function () {
    widthSlider.value = DEFAULT_WIDTH;
    heightSlider.value = DEFAULT_HEIGHT;
    applyWidth(DEFAULT_WIDTH);
    applyHeight(DEFAULT_HEIGHT);
  });

  // 6. On applique la taille de départ dès le chargement de la page.
  applyWidth(widthSlider.value);
  applyHeight(heightSlider.value);
});
