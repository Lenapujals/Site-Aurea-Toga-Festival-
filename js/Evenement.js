class Evenement {
  // affiche (optionnel) : chemin d'une image, ex. "images/affiche_concert.png"
  constructor(titre, jour, heure, duree, affiche) {
    this.titre = titre;
    this.jour = jour;
    this.heure = heure;
    this.duree = duree; // en minutes
    this.affiche = affiche;
  }

  heureFin() {
    const heures = Number(this.heure.slice(0, 2));
    const minutes = Number(this.heure.slice(3, 5));
    const total = heures * 60 + minutes + Number(this.duree); // on ajoute la durée, pas l'heure

    let h = Math.floor(total / 60) % 24;
    let m = total % 60;
    if (h < 10) h = "0" + h;
    if (m < 10) m = "0" + m;

    return h + ":" + m;
  }

  // Des classes plutôt que des id : un id doit être unique dans la page,
  // or il y a une carte par événement.
  carte() {
    return `
      <li class="carte">
        <h2 class="titre">${this.titre}</h2>
        <h3 class="jour">${this.jour}</h3>
        <h4 class="heure">${this.heure}</h4>
        <h5 class="duree">${this.duree}</h5>
      </li> `;
  }
}
