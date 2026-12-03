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
const btnRessayer = document.getElementById("btnRessayerPlante");
const btnConvertir=document.getElementById("btnConvertirCSV")
function afficherPlanteLocalStorage() {
  let dataStorage = JSON.parse(localStorage.getItem("data"));
  if (!dataStorage) {
    afficher(data);
    afficherDashbord(data);
  } else {
    afficher(dataStorage);
    afficherDashbord(dataStorage);
    data=dataStorage
  }
}
afficherPlanteLocalStorage();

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

  if (
    validerName(nomPlante.value) &&
    validerName(expositionPlante.value) &&
    validerQuantite(quantityPlante.value) &&
    validerPrice(prixPlante.value) &&
    categoriePlante.value &&
    validerImage(imagePlante.value)
  ) {
    planteAjouter.id = Date.now();
    data.push(planteAjouter);
    localStorage.setItem("data", JSON.stringify(data));
    modal.close();
    Swal.fire({
      title: "la plante est ajoutée !",
      text: "cliquer sur le boutton ",
      icon: "success",
    });
    afficher(data);
    afficherDashbord(data);
    console.log(data);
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
        localStorage.setItem("data", JSON.stringify(data));
        afficherDashbord(data);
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
    able();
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
  disable();
  planteUpdate = {
    name: document.querySelector('[name="nomPlante"]').value,
    category: document.querySelector('[name="categoriePlante"]').value,
    price: Number(document.querySelector('[name="prixPlante"]').value),
    quantity: Number(document.querySelector('[name="quantitePlante"]').value),
    image: document.querySelector('[name="ImagePlante"]').value,
    exposition: document.querySelector('[name="expositionPlante"]').value,
    id: Date.now(),
  };
  console.log(planteUpdate);
  Remplacer(idm, data, planteUpdate);
  modal.close();
  Swal.fire({
    title: "les information des plantes est modifiée !",
    text: "cliquer sur le boutton ",
    icon: "success",
  });
  localStorage.setItem("data", JSON.stringify(data));
  
  
  
  afficher(data);
  afficherDashbord(data);
});

// filtrage
// live search

chercher.addEventListener("input", filterPlants);
filtreCategorie.addEventListener("change", filterPlants);
tri.addEventListener("change", filterPlants);
function filterPlants() {
  const searchQuery = chercher.value.toLowerCase();
  const selectedCategory = filtreCategorie.value;

  let plantesChercher = data.filter(
    (plant) =>
      (plant.name.toLowerCase().includes(searchQuery)||plant.scientificName.toLowerCase().includes(searchQuery) )&&
      (selectedCategory == "all" || selectedCategory == plant.category),
  );
  if (tri.value == "all") {
    afficher(plantesChercher);
  } else if (tri.value == "name-asc") {
    afficher(trierNomAZ(plantesChercher));
  } else if (tri.value == "name-desc") {
    afficher(trierNomZA(plantesChercher));
  } else if (tri.value == "price-asc") {
    afficher(trierPrixCroissant(plantesChercher));
  } else if (tri.value == "price-desc") {
    afficher(trierPrixDecroissant(plantesChercher));
  } else if (tri.value == "quantity-asc") {
    afficher(trierStockCroissant(plantesChercher));
  } else if (tri.value == "quantity-desc") {
    afficher(trierStockDecroissant(plantesChercher));
  }
  afficher(plantesChercher);
  if (plantesChercher.length == 0) {
    ressayer.hidden = false;
  }
}

function afficherDashbord(tab) {
  especeStock.textContent = `${Totale(tab)}Plantes`;
  quantité.textContent = `${quantity(tab)}Unités`;
  valeurFinaciere.textContent = `${ValeurFinaciére(tab)}DH`;
}

btnRessayer.addEventListener("click", () => {
  afficher(data);
  initialiser();
});
function initialiser() {
  chercher.value = "";
  filtreCategorie.value = "all";
  tri.value = "all";
}

function disable() {
  document.querySelector('[name="nomPlante"]').readOnly = false;
  document.querySelector('[name="ImagePlante"]').readOnly = false;
  document.querySelector('[name="expositionPlante"]').readOnly = false;
}
function able() {
  document.querySelector('[name="nomPlante"]').readOnly = true;
  document.querySelector('[name="ImagePlante"]').readOnly = true;
  document.querySelector('[name="expositionPlante"]').readOnly = true;
}
function convertirCSV(obj){
  const csv=[]
  const values=Object.values(obj).join(",")
  csv.push(values)
  
  return csv
}
let tabCSV=[]
btnConvertir.addEventListener("click",()=>{
       data.forEach((e)=>{
 
  let objCSV=convertirCSV(e)
   tabCSV.push(objCSV)

})
console.log(tabCSV)
download(tabCSV);
console.log(download(tabCSV))
})


  
    const download = (data) => {
    const blob = new Blob([data], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'download.csv';
    a.click();
}

