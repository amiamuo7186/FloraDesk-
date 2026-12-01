import { Plants } from "../data.js";
import {
  afficher,
  validerName,
  validerPrice,
  validerQuantite,
  validerImage,
  Récuperer,
  Remplacer,
  quantity,
  Totale,
  ValeurFinaciére,
  Filtrage,
  trierNomAZ,
  trierNomZA,
  trierPrixCroissant,
  trierPrixDecroissant,
  trierStockCroissant,
  trierStockDecroissant,
} from "../ui.js";
let data = [...Plants];
let planteUpdate = {};
const btnAjout = document.getElementById("btnAjout");
const modal = document.getElementById("modalAjout");
const btnFermer = document.getElementById("btnFermer");
const btnAnnuler = document.getElementById("btnAnnuler");
const form = document.getElementById("formPlante");
const nomPlante = document.getElementById("nomPlante");
const categoriePlante = document.getElementById("categoriePlante");
const prixPlante = document.getElementById("prixPlante");
const quantityPlante = document.getElementById("quantitePlante");
const imagePlante = document.getElementById("ImagePlante");
const expositionPlante = document.getElementById("expositionPlante");
const btnadd = document.getElementById("ajouter");
const btnModification = document.getElementById("modification");
const especeStock = document.getElementById("especeStock");
const quantité = document.getElementById("Quantité");
const valeurFinaciere = document.getElementById("ValeurFinaciére");
const chercher = document.getElementById("recherche");
const filtreCategorie = document.getElementById("categorie");
const ressayer = document.getElementById("empty");
const tri = document.getElementById("tri");
afficher(data);
especeStock.textContent = `${Totale(data)}Plantes`;
quantité.textContent = `${quantity(data)}Unités`;
valeurFinaciere.textContent = `${ValeurFinaciére(data)}DH`;
console.log(data);
// ouverture et la fermature de dialogue
btnAjout.addEventListener("click", () => {
  modal.showModal();
  btnadd.hidden = false;
  btnModification.hidden = true;
  form.reset();
});
btnFermer.addEventListener("click", () => {
  modal.close();
});
btnAnnuler.addEventListener("click", () => {
  modal.close();
});
// ajout d'une plante
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const planteAjouter = {};
  if (!validerName(nomPlante.value)) {
    nomPlante.nextElementSibling.textContent =
      "ecrire un nom d'une plante valide";
  } else {
    nomPlante.nextElementSibling.textContent = "";
    planteAjouter.name = nomPlante.value;
  }
  if (!validerName(expositionPlante.value)) {
    expositionPlante.nextElementSibling.textContent =
      "ecrire une exposition exicte";
  } else {
    expositionPlante.nextElementSibling.textContent = "";
    planteAjouter.exposition = expositionPlante.value;
  }
  if (!validerQuantite(quantityPlante.value)) {
    quantityPlante.nextElementSibling.textContent =
      "ecrire une quantite superieur à 0";
  } else {
    quantityPlante.nextElementSibling.textContent = "";
    planteAjouter.quantity = quantityPlante.value;
  }
  if (!validerPrice(prixPlante.value)) {
    prixPlante.nextElementSibling.textContent = "ecrire un prix superieur à 0";
  } else {
    prixPlante.nextElementSibling.textContent = "";
    planteAjouter.price = prixPlante.value;
  }
  if (!categoriePlante.value) {
    categoriePlante.nextElementSibling.textContent =
      "choisir l'une des ces categorie";
  } else {
    categoriePlante.nextElementSibling.textContent = "";
    planteAjouter.category = categoriePlante.value;
  }
  if (!validerImage(imagePlante.value)) {
    imagePlante.nextElementSibling.textContent = "enter une image valide";
  } else {
    imagePlante.nextElementSibling.textContent = "";
    planteAjouter.image = imagePlante.value;
  }
  //    console.log(planteAjouter)
  if (
    validerName(nomPlante.value) &&
    validerName(expositionPlante.value) &&
    validerQuantite(quantityPlante.value) &&
    validerPrice(prixPlante.value) &&
    categoriePlante.value &&
    validerImage(imagePlante.value)
  ) {
    planteAjouter.id = Date.now();
    // console.log(planteAjouter)
    modal.close();
    data.push(planteAjouter);
    // console.log(data)
    // console.log(Plants)
    afficher(data);
    especeStock.textContent = `${Totale(data)}Plantes`;
    quantité.textContent = `${quantity(data)}Unités`;
    valeurFinaciere.textContent = `${ValeurFinaciére(data)}DH`;
  }
});
let idm = null;
// supression
document.addEventListener("click", function (e) {
  // la supression
  const planteDelete = e.target.closest("[data-idd]");
  if (planteDelete) {
    const idd = planteDelete.dataset.idd;
    Swal.fire({
      title: "vous etre sur ",
      text: "voulez vous suprimer cette plante",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#1bc483",
      cancelButtonColor: "rgb(181, 197, 37)",
      confirmButtonText: "Oui,suprime",
    }).then(async (result) => {
      if (result.isConfirmed) {
        data = data.filter((plante) => plante.id != idd);
        afficher(data);
        especeStock.textContent = `${Totale(data)}Plantes`;
        quantité.textContent = `${quantity(data)}Unités`;
        valeurFinaciere.textContent = `${ValeurFinaciére(data)}DH`;
        Swal.fire({
          title: "Deleted!",
          text: "Votre tache etait suprimée.",
          icon: "success",
        });
      }
    });
  }

  // la modification
  const planteModifier = e.target.closest("[data-idm]");

  if (planteModifier) {
    btnadd.hidden = true;
    btnModification.hidden = false;
    idm = planteModifier.dataset.idm;
    modal.showModal();
    const planteM = Récuperer(idm, data);
    document.querySelector('[name="nomPlante"]').value = planteM.name;
    document.querySelector('[name="categoriePlante"]').value = planteM.category;
    document.querySelector('[name="prixPlante"]').value = planteM.price;
    document.querySelector('[name="quantitePlante"]').value = planteM.quantity;
    document.querySelector('[name="ImagePlante"]').value = planteM.image;
    document.querySelector('[name="expositionPlante"]').value =
      planteM.exposition;
  }
});
btnModification.addEventListener("click", function () {
  planteUpdate = {
    name: document.querySelector('[name="nomPlante"]').value,
    category: document.querySelector('[name="categoriePlante"]').value,
    price: document.querySelector('[name="prixPlante"]').value,
    quantity: document.querySelector('[name="quantitePlante"]').value,
    image: document.querySelector('[name="ImagePlante"]').value,
    exposition: document.querySelector('[name="expositionPlante"]').value,
    id: Date.now(),
  };
  console.log(planteUpdate);
  Remplacer(idm, data, planteUpdate);
  modal.close();
  afficher(data);
  especeStock.textContent = `${Totale(data)}Plantes`;
  quantité.textContent = `${quantity(data)}Unités`;
  valeurFinaciere.textContent = `${ValeurFinaciére(data)}DH`;
});

// filtrage
// live search
let plantesChercher = null;
let planteFiltrer = null;
chercher.addEventListener("input", () => {
  plantesChercher = data.filter((e) =>
    e.name.toLowerCase().includes(chercher.value.toLowerCase()),
  );

  afficher(plantesChercher);
  if (plantesChercher.length == 0) {
    ressayer.hidden = false;
  }
});

//par categorie

filtreCategorie.addEventListener("change", () => {
  if (filtreCategorie.value == "all") {
    afficher(plantesChercher);
  } else {
    plantesChercher = Filtrage(plantesChercher, filtreCategorie.value);
    afficher(plantesChercher);
    console.log(planteFiltrer)
  }
});
 console.log(planteFiltrer)
// sort
tri.addEventListener("change", () => {
  if (tri.value == "all") {
    afficher( data );
  } else if (tri.value == "name-asc") {
    afficher(trierNomAZ( data ));
  } else if (tri.value == "name-desc") {
    afficher(trierNomZA( data ));
  } else if (tri.value == "price-asc") {
    afficher(trierPrixCroissant( data ));
  } else if (tri.value == "price-desc") {
    afficher(trierPrixDecroissant( data ));
  } else if (tri.value == "quantity-asc") {
    afficher(trierStockCroissant( data ));
  } else if (tri.value == "quantity-desc") {
    afficher(trierStockDecroissant( data ));
  }
});
