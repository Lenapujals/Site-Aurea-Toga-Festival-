class Evenement {
  constructor(titre, jour, heure, duree) {
    this.titre = titre;
    this.jour = jour;
    this.heure = heure;
    this.duree = duree;
  }
  

  heureFin() {
    const heures = Number(this.heure.slice(0, 2));
    const minutes = Number(this.heure.slice(3, 5));
    const total = heures * 60 + minutes + this.heure;

    let h = Math.floor(total / 60) % 24;
    let m = total % 60;
    if (h < 10) h = "0" + h;
    if (m < 10) m = "0" + m;

    return h + ":" + m;
  }

  carte() {
    return `
      <li class="carte">
        <h2 id="Titre">${this.titre}</h2>
        <h3 id="Jour">${this.jour}</h3>
        <h4 id="Heure">${this.heure}</h4>
        <h5 id="Duree">${this.duree}</h5>
      </li> `;
  }
}

