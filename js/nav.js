/* ==========================================================================
   nav.js
   Ce script est chargé sur TOUTES les pages.
   Il gère uniquement l'ouverture/fermeture du menu latéral (sidebar)
   quand on est sur un petit écran (mobile/tablette).
   ========================================================================== */

// On attend que la page soit complètement chargée avant de toucher au DOM.
document.addEventListener("DOMContentLoaded", function () {
  // 1. On récupère les éléments dont on a besoin.
  const toggleButton = document.getElementById("sidebarToggle");
  const sidebar = document.getElementById("appSidebar");

  // Si un de ces éléments n'existe pas sur la page, on arrête le script.
  if (!toggleButton || !sidebar) {
    return;
  }

  // 2. Fonction simple : ouvre ou ferme le menu en ajoutant/enlevant
  // la classe CSS "is-open" (voir style.css).
  function toggleSidebar() {
    sidebar.classList.toggle("is-open");
  }

  // 3. On écoute le clic sur le bouton "hamburger".
  toggleButton.addEventListener("click", toggleSidebar);

  // 4. Petit confort : si on clique en dehors du menu (sur le contenu),
  // on referme le menu automatiquement (utile sur mobile).
  document.addEventListener("click", function (event) {
    const clickedInsideSidebar = sidebar.contains(event.target);
    const clickedToggleButton = toggleButton.contains(event.target);

    if (!clickedInsideSidebar && !clickedToggleButton) {
      sidebar.classList.remove("is-open");
    }
  });
});
