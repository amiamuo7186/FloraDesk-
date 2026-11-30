const containerPlants = document.getElementById("containerPlants");
const number=document.getElementById("planteCount")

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
                    data-idD="${e.id}"
                    class="delete-btn bg-red-500 text-white px-4 py-2 rounded-lg mt-5  hover:bg-red-800"">
                    Supprimer
                </button>
                 <button
                    data-idM="${e.id}"
                    class="text-white px-4 py-2 rounded-lg mt-5 bg-green-700   hover:bg-green-800">
                    Modifier
                </button>

    `;
    containerPlants.appendChild(carte)
  });
}
