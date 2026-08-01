/* ==========================================================================
   cramer.js
   Résout un système de 3 équations à 3 inconnues avec la méthode de Cramer.

      A11.X1 + A12.X2 + A13.X3 = B1
      A21.X1 + A22.X2 + A23.X3 = B2
      A31.X1 + A32.X2 + A33.X3 = B3

   Ce fichier est volontairement découpé en petites fonctions simples,
   chacune avec UNE seule responsabilité, pour rester facile à lire.
   ========================================================================== */

// -----------------------------------------------------------------------
// 1. Petite fonction utilitaire : lit un champ <input> et renvoie sa
//    valeur sous forme de nombre.
// -----------------------------------------------------------------------
function getNumberFromInput(inputId) {
  const input = document.getElementById(inputId);
  return parseFloat(input.value);
}

// -----------------------------------------------------------------------
// 2. Calcule le déterminant d'une matrice 3x3.
//    On lui donne 9 nombres (les 3 lignes) et elle renvoie un seul nombre.
//    Formule classique du déterminant 3x3 (règle de Sarrus).
// -----------------------------------------------------------------------
function determinant3x3(m11, m12, m13, m21, m22, m23, m31, m32, m33) {
  return (
    m11 * (m22 * m33 - m23 * m32) -
    m12 * (m21 * m33 - m23 * m31) +
    m13 * (m21 * m32 - m22 * m31)
  );
}

// -----------------------------------------------------------------------
// 3. Applique la méthode de Cramer.
//    "coef" = les 9 coefficients A, "b" = les 3 termes B.
//    Renvoie un objet { x1, x2, x3 } ou null si le système n'a pas
//    de solution unique (déterminant = 0).
// -----------------------------------------------------------------------
function solveWithCramer(coef, b) {
  const { a11, a12, a13, a21, a22, a23, a31, a32, a33 } = coef;
  const [b1, b2, b3] = b;

  // Déterminant principal du système.
  const mainDeterminant = determinant3x3(
    a11, a12, a13,
    a21, a22, a23,
    a31, a32, a33
  );

  // Si le déterminant vaut 0, le système n'a pas de solution unique.
  if (mainDeterminant === 0) {
    return null;
  }

  // Déterminant obtenu en remplaçant la colonne 1 par B (pour X1).
  const determinantX1 = determinant3x3(
    b1, a12, a13,
    b2, a22, a23,
    b3, a32, a33
  );

  // Déterminant obtenu en remplaçant la colonne 2 par B (pour X2).
  const determinantX2 = determinant3x3(
    a11, b1, a13,
    a21, b2, a23,
    a31, b3, a33
  );

  // Déterminant obtenu en remplaçant la colonne 3 par B (pour X3).
  const determinantX3 = determinant3x3(
    a11, a12, b1,
    a21, a22, b2,
    a31, a32, b3
  );

  return {
    x1: determinantX1 / mainDeterminant,
    x2: determinantX2 / mainDeterminant,
    x3: determinantX3 / mainDeterminant,
  };
}

// -----------------------------------------------------------------------
// 4. Lit toutes les valeurs saisies dans le formulaire.
// -----------------------------------------------------------------------
function readSystemFromForm() {
  const coef = {
    a11: getNumberFromInput("a11"),
    a12: getNumberFromInput("a12"),
    a13: getNumberFromInput("a13"),
    a21: getNumberFromInput("a21"),
    a22: getNumberFromInput("a22"),
    a23: getNumberFromInput("a23"),
    a31: getNumberFromInput("a31"),
    a32: getNumberFromInput("a32"),
    a33: getNumberFromInput("a33"),
  };

  const b = [
    getNumberFromInput("b1"),
    getNumberFromInput("b2"),
    getNumberFromInput("b3"),
  ];

  return { coef, b };
}

// -----------------------------------------------------------------------
// 5. Affiche le résultat (ou un message d'erreur) sur la page.
// -----------------------------------------------------------------------
function displayCramerResult(solution) {
  const messageBox = document.getElementById("cramerMessage");
  const x1Box = document.getElementById("resultX1");
  const x2Box = document.getElementById("resultX2");
  const x3Box = document.getElementById("resultX3");

  if (solution === null) {
    messageBox.textContent =
      "Le déterminant du système est égal à 0 : il n'y a pas de solution unique.";
    x1Box.textContent = "—";
    x2Box.textContent = "—";
    x3Box.textContent = "—";
    return;
  }

  // On arrondit à 4 décimales pour un affichage propre.
  messageBox.textContent = "";
  x1Box.textContent = solution.x1.toFixed(4);
  x2Box.textContent = solution.x2.toFixed(4);
  x3Box.textContent = solution.x3.toFixed(4);
}

// -----------------------------------------------------------------------
// 6. Point d'entrée : on relie le formulaire aux fonctions ci-dessus.
// -----------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("cramerForm");

  form.addEventListener("submit", function (event) {
    // On empêche le formulaire de recharger la page.
    event.preventDefault();

    const { coef, b } = readSystemFromForm();
    const solution = solveWithCramer(coef, b);
    displayCramerResult(solution);
  });
});
