const liste = document.querySelector("#programme");
liste.innerHTML = programme.map((ev) => ev.carte()).join("");

const Tout = document.querySelector(".Tout")
Tout.addEventListener("click", () => {
    console.log("Tout voir")
    afficher(programme);
});

const Vendredi = document.querySelector(".Mardi");
Vendredi.addEventListener("click", () => {
    console.log("Mardi");
    afficher(programme.filter((ev) => ev.jour === "Mardi"));
});

const Samedi = document.querySelector(".Mercredi");
Samedi.addEventListener("click", () => {
    console.log("Mercredi");
    afficher(programme.filter((ev) => ev.jour === "Mercredi"));
});

const Dimanche = document.querySelector(".Jeudi");
Dimanche.addEventListener("click", () => {
    console.log("Jeudi");
    afficher(programme.filter((ev) => ev.jour === "Jeudi"));
});

function afficher(liste) {
    const zone = document.querySelector("#programme");
    const Recherche = document.querySelector("#Recherche");
    zone.innerHTML = liste.map((ev) => ev.carte()).join("");
}

programme.filter((ev) => ev.jour === ".Mardi");
programme.filter((ev) => ev.jour === ".Mercredi");
programme.filter((ev) => ev.jour === ".Jeudi");
programme.filter((ev) => ev.jour === ".Tout");

Recherche.addEventListener("input", () => {
  console.log(Recherche.value);
  afficher(programme.filter((ev) => ev.titre === Recherche.value));
});