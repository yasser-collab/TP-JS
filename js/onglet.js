const onglets =document.querySelectorAll(".onglet");
const contenus = document.querySelectorAll(".contenu");
onglets.forEach(onglet=>{onglet.addEventListener("click",()=>{
onglets.forEach(o => o.classList.remove("actif"));
contenus.forEach(c=> c.classList.remove("actif"));
onglet.classList.add("actif");
const id = onglet.getAttribute("data-personnage");
document.getElementById(id).classList.add("actif");

});
});