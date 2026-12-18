const liste = document.querySelector("#programme");
const Recherche = document.querySelector("#Recherche");

function afficher(evenements) {
  liste.innerHTML = evenements.map((ev) => ev.carte()).join("");
}

afficher(programme);

const Tout = document.querySelector(".Tout");
Tout.addEventListener("click", () => {
  afficher(programme);
});

const Mardi = document.querySelector(".Mardi");
Mardi.addEventListener("click", () => {
  afficher(programme.filter((ev) => ev.jour === "Mardi"));
});

const Mercredi = document.querySelector(".Mercredi");
Mercredi.addEventListener("click", () => {
  afficher(programme.filter((ev) => ev.jour === "Mercredi"));
});

const Jeudi = document.querySelector(".Jeudi");
Jeudi.addEventListener("click", () => {
  afficher(programme.filter((ev) => ev.jour === "Jeudi"));
});

// Recherche : trouve les titres qui CONTIENNENT le mot tapé,
// sans tenir compte des majuscules ("conc" trouve "Concert").
Recherche.addEventListener("input", () => {
  const mot = Recherche.value.trim().toLowerCase();
  afficher(programme.filter((ev) => ev.titre.toLowerCase().includes(mot)));
});
