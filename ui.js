const containerPlants = document.getElementById("containerPlants");
const number=document.getElementById("planteCount")
const regexNom= /^[A-Za-zÀ-ÿ]+(?:[ '-][A-Za-zÀ-ÿ]+)*$/;
const regexPrix =/^(?!0+(?:[.,]0{1,2})?$)\d+(?:[.,]\d{1,2})?$/;
const regexQuantite = /^[1-9]\d*$/;
const regexImage =  /^https:\/\/images\.unsplash\.com\/photo-[\w-]+\?[\w=&%-]+$/;

// fonction d'affichage 
export function afficher(tab) {           
  number.textContent = tab.length;
  containerPlants.innerHTML = "";
   tab.forEach((e) => {
  
    const carte = document.createElement("article");
    carte.className = "bg-white rounded-2xl shadow-sm ";
    carte.innerHTML = `
    <img src ="${e.image}"
    alt ="${e.name}"
    class="w-full h-48 object-cover"
    div class="p-5">
    <h3 class="text-xl font-bold">${e.name}</h3>
         <p class="text-gray-500 mt-2">
                    ${e.category}
                </p>
                 <div class="flex justify-between mt-4 text-sm">
                    <span>${e.quantity}</span>
                    <span>${e.price} DH</span>
                </div>
                 <button
                    data-idd="${e.id}"
                    class="delete-btn bg-red-500 text-white px-4 py-2 rounded-lg mt-5  hover:bg-red-800"">
                    Supprimer
                </button>
                 <button
                    data-idm="${e.id}"
                    class="text-white px-4 py-2 rounded-lg mt-5 bg-green-700   hover:bg-green-800">
                    Modifier
                </button>
                

    `;
   
    containerPlants.appendChild(carte)
      if (e.quantity<=5){
           carte.classList.add("border-2", "border-red-500");
           carte.append(badge)

    }
  
  });
}
// les fonctions de validations avec rejex 
export function validerName(str){
    return  regexNom.test(str.trim());
}
export function validerPrice(str){
    return  regexPrix.test(str.trim());
}
export function validerQuantite(str){
  return regexQuantite.test(str.trim());
}
export function validerImage(str){
  return regexImage.test(str.trim())
}
// Recuperer object d'aprés l'id
export function Récuperer(id,tab){
  return tab.find((e)=>e.id==id)
}
export function Remplacer(id,tab,obj){
  let element=Récuperer(id,tab)
  let index=tab.indexOf(element)
  if (index !== -1) {
  tab.splice(index, 1, obj);
}
}
export function quantity(tab){
  let count=0
tab.forEach((e)=>{
  count=count+e.quantity
})
console.log(count)
return count
}
export function Totale(tab){
  return tab.length
}
export function ValeurFinaciére(tab){
  let countp=0
  tab.forEach((r)=>{
    countp=countp+(r.price*r.quantity)
  })
  console.log(countp)
 return countp 
}
export function Filtrage(tab,valeur){
 let tab2=tab.filter((e)=>e.category==valeur)
 return tab2
}
// les fonctions de sort 
export function trierNomAZ(tab) {
  
    return tab.sort((a, b) =>
        a.name.localeCompare(b.name)
    );
}
export function trierNomZA(tab) {
    return tab.sort((a, b) =>
        b.name.localeCompare(a.name)
    );
}
export function trierPrixCroissant(tab) {
    return tab.sort((a, b) =>
        a.price - b.price
    );
}
export function trierPrixDecroissant(tab) {
    return tab.sort((a, b) =>
        b.price - a.price
    );
}
export function trierStockCroissant(tab) {
    return tab.sort((a, b) =>
        a.quantity - b.quantity
    );
}
export function trierStockDecroissant(tab) {
    return tab.sort((a, b) =>
        b.quantity - a.quantity
    );
} 
export function affichageStockLimite(tab){
  let tabFilter=tab.filter((e)=>e.quantity<=5)
  return tabFilter
}