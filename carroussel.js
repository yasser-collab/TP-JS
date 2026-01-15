const personnages = [ {
     nom : "Gon Freecss",
     image:"img/7e5c8bebda7d3f0c5a8d993a553fe8d3.jpg",
     description: " Héros principal, joyeux et courageux. Il rêve de devenir Hunter pour retrouver son père et découvrir le monde.",
    },
    {
        nom: "killua zoldyck",
        image: "img/hunter-x-hunter-10-choses-que-seuls-les-fans-du-manga-savent-sur-kirua.jpg",
        description:"issu d'une celebre famille d'assassin; killua est a la fois drole, rapide et rusé. il devient le meilleur ami de gon",
    },
    {
      nom: "kurapika",
      image:"",
      description: "dernier survivant du clan kurta, il cherche a venger son peuple en traquant la brigade fantome",
    },
    {
        nom:"Leolio ,Paradinight",
        image:"img/leolio.jpg",
        description:"Etudiant en medecine, il reve de devenir un grand docteur pour aider les plius demunis",
    }


]
let index=0;

const nom = document.getElementById("nom-personnage");
const image = document.getElementById("image-personnage");
const description = document.getElementById("description-personnage");
const btnNext = document.getElementById("next");
const btnPrev = document.getElementById("prev");


function afficherPersonnage(){
    nom.textContent = personnages[index].nom;
    image.src = personnages[index].image;
    image.alt = personnages[index].nom;
    description.textContent = personnages[index].description;

}

btnNext.addEventListener("click", function (){
    index++;
    if(index>=personnages.length){
        index =0;
    }
    afficherPersonnage();
})


btnPrev.addEventListener("click", function () {
    index--;
    if (index < 0) {
        index = personnages.length - 1;
    }
    afficherPersonnage();
})