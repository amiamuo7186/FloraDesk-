import {Plants} from "../data.js";
import{afficher, validerName,validerPrice,validerQuantite,validerImage}from "../ui.js"
const data=[...Plants]
const btnAjout=document.getElementById("btnAjout")
const modal=document.getElementById("modalAjout")
const btnFermer=document.getElementById("btnFermer")
const btnAnnuler=document.getElementById("btnAnnuler")
const form=document.getElementById("formPlante")
const nomPlante=document.getElementById("nomPlante")
const categoriePlante=document.getElementById("categoriePlante")
const prixPlante=document.getElementById("prixPlante")
const quantityPlante=document.getElementById("quantitePlante")
const imagePlante=document.getElementById("ImagePlante")
const expositionPlante=document.getElementById("expositionPlante")
afficher(data)
console.log(data)
btnAjout.addEventListener("click",()=>{
modal.showModal()
})
btnFermer.addEventListener("click",()=>{
    modal.close()
})
btnAnnuler.addEventListener("click",()=>{
    modal.close()
})
form.addEventListener("submit",(e)=>{
   e.preventDefault()
   const planteAjouter={};
   if(!validerName(nomPlante.value)){
    nomPlante.nextElementSibling.textContent="ecrire un nom d'une plante valide"
   }
   else{
    nomPlante.nextElementSibling.textContent=""
    planteAjouter.name=nomPlante.value
   }
   if(!validerName(expositionPlante.value)){
    expositionPlante.nextElementSibling.textContent="ecrire une exposition exicte"
   }
   else{
    expositionPlante.nextElementSibling.textContent=""
    planteAjouter.exposition=expositionPlante.value
   }
   if(!validerQuantite(quantityPlante.value)){
    quantityPlante.nextElementSibling.textContent="ecrire une quantite superieur à 0"
   }
   else{
    quantityPlante.nextElementSibling.textContent=""
    planteAjouter.quantity=quantityPlante.value
   }
   if(!validerPrice(prixPlante.value)){
    prixPlante.nextElementSibling.textContent="ecrire un prix superieur à 0"
   }
   else{
    prixPlante.nextElementSibling.textContent=""
    planteAjouter.price=prixPlante.value
   }
   if(!categoriePlante.value){
    categoriePlante.nextElementSibling.textContent="choisir l'une des ces categorie"
   }
   else {
    categoriePlante.nextElementSibling.textContent=""
    planteAjouter.category=categoriePlante.value
   }
   if(!validerImage(imagePlante.value)){
    imagePlante.nextElementSibling.textContent="enter une image valide"
   }
   else{
    imagePlante.nextElementSibling.textContent=""
    planteAjouter.image=imagePlante.value
   }
//    console.log(planteAjouter)
if (validerName(nomPlante.value)&& validerName(expositionPlante.value)&& validerQuantite(quantityPlante.value)&& validerPrice(prixPlante.value) && categoriePlante.value &&validerImage(imagePlante.value)){
    planteAjouter.id= Date.now()
    // console.log(planteAjouter)
    modal.close()
    data.push(planteAjouter)
    // console.log(data)
    // console.log(Plants)
    afficher(data)

}
})
