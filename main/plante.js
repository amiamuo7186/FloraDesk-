import {Plants} from "../data.js";
import{afficher}from "../ui.js"
const data=[...Plants]
const btnAjout=document.getElementById("btnAjout")
const modal=document.getElementById("modalAjout")
const btnFermer=document.getElementById("btnFermer")
const btnAnnuler=document.getElementById("btnAnnuler")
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
