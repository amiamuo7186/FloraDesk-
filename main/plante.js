import { Plants } from "../data.js";
import {
  afficher,
  validerName,
  validerPrice,
  validerQuantite,
  validerImage,
} from "../ui.js";
let data = [...Plants];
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
afficher(data);
console.log(data);
// ouverture et la fermature de dialogue
btnAjout.addEventListener("click", () => {
  modal.showModal();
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
  }
});

// supression
document.addEventListener("click", function (e) {
  const planteDelete = e.target.closest("[data-idd]");
  console.log(planteDelete);
  if (!planteDelete) return;
  const id = planteDelete.dataset.idd;
  Swal.fire({
  title: "vous etre sur ",
  text: "voulez vous suprimer cette plante",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#1bc483",
  cancelButtonColor: "rgb(181, 197, 37)",
  confirmButtonText: "Oui,suprime",})
  .then(async (result) => {
  if (result.isConfirmed) {
    data = data.filter((plante) => plante.id != id);
    afficher(data);
    Swal.fire({
      title: "Deleted!",
      text: "Votre tache etait suprimée.",
      icon: "success",
    });
  }
});
});

