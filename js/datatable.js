/* ==========================================================================
   datatable.js
   1) Construit le tableau de produits (le "Montant" est calculé
      automatiquement : Montant = Quantité x Prix).
   2) Calcule les totaux (pied du tableau) et les statistiques de prix
      (moyenne, minimum, maximum).
   3) Affiche le tableau avec le plugin DataTables (en français).
   4) Affiche un graphique (Chart.js) avec les statistiques de prix.
   ========================================================================== */

// -----------------------------------------------------------------------
// 1. Les données de départ : liste des produits (comme dans l'énoncé).
//    On ne stocke QUE quantite et prix : le montant sera calculé.
// -----------------------------------------------------------------------
const products = [
  { designation: "Riz", quantite: 10, prix: 4000 },
  { designation: "Manioc", quantite: 20, prix: 3000 },
  { designation: "Sucre", quantite: 50, prix: 1000 },
  { designation: "Patate", quantite: 40, prix: 500 },
];

// -----------------------------------------------------------------------
// 2. Petite fonction utilitaire : calcule le montant d'un produit.
//    Montant = Quantité * Prix
// -----------------------------------------------------------------------
function computeMontant(product) {
  return product.quantite * product.prix;
}

// -----------------------------------------------------------------------
// 3. Petite fonction utilitaire : formate un nombre en "Ariary"
//    avec un séparateur de milliers, ex: 40000 -> "40 000 Ar"
// -----------------------------------------------------------------------
function formatAriary(number) {
  return number.toLocaleString("fr-FR") + " Ar";
}

// -----------------------------------------------------------------------
// 4. Construit les lignes du tableau HTML à partir du tableau "products".
// -----------------------------------------------------------------------
function buildTableRows() {
  const tableBody = document.querySelector("#productsTable tbody");

  products.forEach(function (product) {
    const montant = computeMontant(product);

    const row = document.createElement("tr");
    row.innerHTML =
      "<td>" + product.designation + "</td>" +
      "<td>" + product.quantite + "</td>" +
      "<td>" + formatAriary(product.prix) + "</td>" +
      "<td>" + formatAriary(montant) + "</td>";

    tableBody.appendChild(row);
  });
}

// -----------------------------------------------------------------------
// 5. Calcule la quantité totale et le montant total de tous les produits.
// -----------------------------------------------------------------------
function computeTotals() {
  let totalQuantite = 0;
  let totalMontant = 0;

  products.forEach(function (product) {
    totalQuantite += product.quantite;
    totalMontant += computeMontant(product);
  });

  return { totalQuantite, totalMontant };
}

// -----------------------------------------------------------------------
// 6. Calcule le prix moyen, le prix minimal et le prix maximal.
// -----------------------------------------------------------------------
function computePriceStats() {
  const prices = products.map(function (product) {
    return product.prix;
  });

  const sum = prices.reduce(function (total, price) {
    return total + price;
  }, 0);

  const average = sum / prices.length;
  const minimum = Math.min(...prices);
  const maximum = Math.max(...prices);

  return { average, minimum, maximum };
}

// -----------------------------------------------------------------------
// 7. Affiche les totaux dans le pied du tableau.
// -----------------------------------------------------------------------
function displayTotals() {
  const { totalQuantite, totalMontant } = computeTotals();

  document.getElementById("footTotalQuantite").textContent = totalQuantite;
  document.getElementById("footTotalMontant").textContent = formatAriary(totalMontant);
}

// -----------------------------------------------------------------------
// 8. Affiche les statistiques de prix dans les 3 petites cartes.
// -----------------------------------------------------------------------
function displayPriceStats() {
  const { average, minimum, maximum } = computePriceStats();

  document.getElementById("statAvgPrice").textContent = formatAriary(Math.round(average));
  document.getElementById("statMinPrice").textContent = formatAriary(minimum);
  document.getElementById("statMaxPrice").textContent = formatAriary(maximum);

  return { average, minimum, maximum };
}

// -----------------------------------------------------------------------
// 9. Dessine le graphique (bar chart) avec Chart.js.
// -----------------------------------------------------------------------
function drawPriceChart(stats) {
  const canvas = document.getElementById("priceChart");

  new Chart(canvas, {
    type: "bar",
    data: {
      labels: ["Prix moyen", "Prix minimal", "Prix maximal"],
      datasets: [
        {
          label: "Prix (Ar)",
          data: [
            Math.round(stats.average),
            stats.minimum,
            stats.maximum,
          ],
          backgroundColor: ["#1d1d1f", "#6e6e73", "#a1a1a6"],
          borderRadius: 8,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
      },
      scales: {
        y: { beginAtZero: true },
      },
    },
  });
}

// -----------------------------------------------------------------------
// 10. Initialise le plugin DataTables, configuré en français.
// -----------------------------------------------------------------------
function initDataTable() {
  $("#productsTable").DataTable({
    // Traduction française des textes du plugin (recherche, pagination...)
    language: {
      search: "Rechercher :",
      lengthMenu: "Afficher _MENU_ lignes",
      info: "Affichage de _START_ à _END_ sur _TOTAL_ produits",
      infoEmpty: "Aucun produit disponible",
      zeroRecords: "Aucun produit trouvé",
      paginate: {
        first: "Premier",
        last: "Dernier",
        next: "Suivant",
        previous: "Précédent",
      },
    },
    paging: false,
    info: false,
  });
}

// -----------------------------------------------------------------------
// 11. Point d'entrée : on exécute toutes les étapes dans le bon ordre
//     une fois que la page est chargée.
// -----------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", function () {
  buildTableRows();      // on remplit le tableau
  displayTotals();       // on affiche les totaux
  const stats = displayPriceStats(); // on affiche les statistiques
  drawPriceChart(stats); // on dessine le graphique
  initDataTable();       // on active le plugin DataTables
});
