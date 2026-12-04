import { Cities } from "../data.js";
import { recupererMeteo } from "../api.js";
const selectVille = document.getElementById("ville");
const btnChercher = document.getElementById("voirMeteo");
const température = document.getElementById("température");
const vent = document.getElementById("vent");
const precipitation = document.getElementById("précipation");
const risquePluis = document.getElementById("risquePluis");
const loading = document.getElementById("loading");
const btnRenitialiser = document.getElementById("renitialiserMeteo");
const msgErreur = document.getElementById("erreur");
const btnRessayer = document.getElementById("btnRessayerMeteo");
const msgConseil = document.getElementById("message");
Cities.forEach((ville) => {
  const option = document.createElement("option");

  option.value = ville.id;
  option.textContent = ville.name;

  selectVille.appendChild(option);
});
async function afficherLocalStorage() {
  let villeChoisie = JSON.parse(localStorage.getItem("ville"));
  const conseilLocalStorage=localStorage.getItem("conseil")
  if (!villeChoisie) {
    return;
  }
  selectVille.value = villeChoisie.id;
  const meteoVille = await recupererMeteo(
    villeChoisie.latitude,
    villeChoisie.longitude,
  );
   msgConseil.textContent=conseilLocalStorage;
  afficherMeteo(meteoVille);
}
afficherLocalStorage();
function findVille() {
  const idVille = Number(selectVille.value);

  const villeChoisie = Cities.find((ville) => ville.id === idVille);
  return villeChoisie;
}

btnChercher.addEventListener("click", loadingMeteo);
function afficherMeteo(obj) {
  température.textContent = `${obj.current.temperature_2m} ${obj.current_units.temperature_2m}`;
  vent.textContent = `${obj.current.wind_speed_10m} ${obj.current_units.wind_speed_10m} `;
  precipitation.textContent = `${obj.current.precipitation} ${obj.current_units.precipitation}`;
  risquePluis.textContent = `${obj.current.relative_humidity_2m} ${obj.current_units.relative_humidity_2m}`;
}
function afficherLoading() {
  loading.classList.remove("hidden");
}

function cacherLoading() {
  loading.classList.add("hidden");
}
async function loadingMeteo() {
  msgErreur.hidden = true;
  const villeChoisie = findVille();
  console.log(villeChoisie);
  if (!villeChoisie) {
    return;
  }
  try {
    afficherLoading();

    const meteoVille = await recupererMeteo(
      villeChoisie.latitude,
      villeChoisie.longitude,
    );

    afficherMeteo(meteoVille);
    afficherConseil(meteoVille.current.relative_humidity_2m);
    localStorage.setItem("conseil",afficherConseil(meteoVille.current.relative_humidity_2m))
    localStorage.setItem("ville", JSON.stringify(villeChoisie));
  } catch (e) {
    msgErreur.hidden = false;

    console.log("erreur de recuperation de meteo");
  } finally {
    cacherLoading();
  }
}
btnRenitialiser.addEventListener("click", () => {
  localStorage.removeItem("ville");
  localStorage.removeItem("conseil")
  selectVille.value = "";
  afficherMeteoRenistialiser();
});
function afficherMeteoRenistialiser() {
  température.textContent = "_ _ _";
  vent.textContent = "_ _ _";
  precipitation.textContent = "_ _ _";
  risquePluis.textContent = "_ _ _";
  msgConseil.textContent="_ _ _ ";
}
btnRessayer.addEventListener("click", async () => {
  
  await loadingMeteo();
});
function afficherConseil(risquePluie) {
  if (risquePluie < 30) {
    msgConseil.textContent = `
            
            Le temps est probablement sec.
            Pensez à vérifier l'humidité du sol
            et à arroser vos plantes si nécessaire.
        `;
  } else if (risquePluie < 60) {
    msgConseil.textContent = `
          
            Une pluie est possible !
            Surveillez la météo et évitez
            d'arroser excessivement vos plantes.
        `;
  } else {
    msgConseil.textContent = `
            
            La pluie est probable !
            Évitez l'arrosage inutile et protégez
            les plantes sensibles à l'excès d'eau.
        `;
  }
 
  return msgConseil.textContent;
}
