const liste = [];
const fiches = document.querySelectorAll('[data-nom]');

const maxcouche = 8;

function ajouterIngredient(nom) {
    if (liste.length >= maxcouche) {
        console.log("Vous avez atteint le nombre maximum d'ingrédients.");
        afficherMessageChef("Mamma mia !" + maxcouche + " couches est la limite!");
    } else {
        liste.push(nom);
        actualiserCompteur();
        afficherSandwich();
        document.querySelector("#ticket").hidden = true;
        console.log(nom + " a été ajouté à votre sandwich.");
        afficherMessageChef("Excellent choix ! Un peu de " + nom + ", et le chef est satisfait !");
    }
}
for (const fiche of fiches) {
    fiche.draggable = true;
    fiche.addEventListener("dragstart", function (a) {
        a.dataTransfer.setData("text/plain", fiche.dataset.nom);
    });

    const bouton = fiche.querySelector(".plus");
    bouton.addEventListener("click", function () { ajouterIngredient(fiche.dataset.nom); });
    const boutonRetirer = fiche.querySelector(".moins");

    boutonRetirer.addEventListener("click", function () { retirerIngredient(fiche.dataset.nom); });
}
const zone = document.querySelector("#couches");

zone.addEventListener("dragover", function (a) {
    a.preventDefault(); zone.classList.add("survol");
})
zone.addEventListener("drop", function (a) {
    const nom = a.dataTransfer.getData("text/plain");
    a.preventDefault();
    zone.classList.remove("survol");
    if (estIngredientValide(nom)) {
        ajouterIngredient(nom);

    }
})
zone.addEventListener("dragleave", function () {
    document.querySelector("#couches").classList.remove("survol");
})

function estIngredientValide(nom) {
    for (const fiche of fiches) {
        if (fiche.dataset.nom == nom) {
            return true;

        }

    }
    return false;
}

function retirerIngredient(nom) {
    const index = liste.lastIndexOf(nom);
    if (index !== -1) {
        liste.splice(index, 1);
        actualiserCompteur();
        afficherSandwich();
        document.querySelector("#ticket").hidden = true;
        console.log(nom + " a été retiré de votre sandwich.");
        afficherMessageChef("Un changement de recette ? C'est toi le chef !");
    } else {
        console.log(nom + " n'est pas dans votre sandwich.");
    }
}
function compterIngredient(nom) {
    let compteur = 0;
    for (const ingredient of liste) {
        if (ingredient == nom) {
            compteur++;
        }
    }
    return compteur;
}
function actualiserCompteur() {
    for (const fiche of fiches) {
        const compteur = compterIngredient(fiche.dataset.nom);
        const elemnt = fiche.querySelector(".quantite");
        elemnt.textContent = compteur;
    }
}
function afficherSandwich() {
    document.querySelector("#couches").replaceChildren();
    for (const ing of liste) {
        const etiquette = document.createElement("div");
        etiquette.classList.add("couche", ing);
        document.querySelector("#couches").appendChild(etiquette);

    }
    if (liste.length == 0) {
        document.querySelector("#couches").textContent = "Glisse un ingrédient ici ou clique sur +.";

    }
    document.querySelector("#couches").classList.toggle("vide", liste.length == 0);


}
function afficherTicket() {
    const recette = document.querySelector("#recette");
    const ticket = document.querySelector("#ticket");
    recette.replaceChildren();
    if (liste.length == 0) {

        ticket.hidden = true;
        afficherMessageChef("Du pain et de l'imagination, c'est bien… Mais il manque quelques ingrédients !");
    } else {
        for (const fich of fiches) {
            const quantite = compterIngredient(fich.dataset.nom);
            if (quantite > 0) {
                const el = document.createElement("li");
                el.textContent = quantite + " x " + fich.dataset.nom;
                el.dataset.nom = fich.dataset.nom;
                recette.appendChild(el);
            }
        }
        ticket.hidden = false;
        afficherMessageChef("« Magnifique ! Un véritable chef-d'œuvre culinaire ! »")
    }
}
function afficherMessageChef(message) {
    const mess = document.querySelector("#mess");
    mess.textContent = message;
}
const boutonTicket = document.querySelector("#terminaison");
boutonTicket.addEventListener("click", function () { afficherTicket() });
function recommencer() {
    liste.length = 0;
    actualiserCompteur();
    document.querySelector("#ticket").hidden = true;
    afficherSandwich();
    afficherMessageChef("Une nouvelle recette, une nouvelle aventure ! À tes fourneaux !");


}
const boutonRecommencer = document.querySelector("#recommencer");
boutonRecommencer.addEventListener("click", function () {
    recommencer();
})

afficherSandwich();
const boutonMission = document.querySelector("#missionbut");
const boutonRetour = document.querySelector("#retour");
const mission = document.querySelector("#mission");
let intervalObstacles;
boutonMission.addEventListener("click", function () {
    document.querySelector("header").hidden = true;
    document.querySelector("main").hidden = true;
    mission.hidden = false;
    intervalObstacles = setInterval(function () {
        creerObstacle()
    }, 1000);
    initialiserPartie();
});

boutonRetour.addEventListener("click", function () {
    document.querySelector("header").hidden = false;
    document.querySelector("main").hidden = false;
    mission.hidden = true;
    clearInterval(intervalObstacles);
    document.querySelectorAll(".obstacle").forEach(function (obstacle) {
        obstacle.remove();
    });
})
const joueur = document.querySelector("#joueur");
const voies = document.querySelectorAll("#tapis .voie");
let position = 0;

document.addEventListener("keydown", function (event) {
    if (mission.hidden) {
        return;
    }

    if (event.key === "ArrowRight" && position < 2) {
        position++;
        voies[position].appendChild(joueur);
    }
    if (event.key == "ArrowLeft" && position > 0) {
        position--;
        voies[position].appendChild(joueur);
    }
});

function creerObstacle() {
    const index = Math.floor(Math.random() * voies.length);

    const obstacle = document.createElement("div");
    obstacle.classList.add("obstacle");
    obstacle.textContent = "🧱";

    voies[index].appendChild(obstacle);
    setTimeout(function () {

        if (!obstacle.isConnected) {
            return;
        }
        if (!mission.hidden && index === position && vies > 0) {
            vies--;
            document.querySelector("#vies").textContent = "❤️".repeat(vies);
            if (vies == 0) {
                terminerPartie();
            }

        }
        else if (!mission.hidden && index !== position && vies > 0) {
            score++;
            document.querySelector("#score").textContent = score;
        }

        obstacle.remove();
    }, 3000);

}
let vies = 3;
let score = 0;

function terminerPartie() {
    clearInterval(intervalObstacles);

    const message = document.querySelector("#etat-jeu");
    message.textContent = "🍔 Mission terminée ! Score final : " + score;
    message.hidden = false;

    document.querySelector("#rejouer").hidden = false;
}

function initialiserPartie() {
    vies = 3;
    score = 0;
    position = 0;

    document.querySelector("#vies").textContent = "❤️".repeat(3);
    document.querySelector("#etat-jeu").textContent = "";
    document.querySelector("#etat-jeu").hidden = true;

    voies[0].appendChild(joueur);
    document.querySelectorAll(".obstacle").forEach(function (obstacle) {
        obstacle.remove()
    })
    document.querySelector("#rejouer").hidden=true;
    document.querySelector("#score").textContent = score;


}

const boutonRejouer = document.querySelector("#rejouer");
boutonRejouer.addEventListener("click",function(){
    clearInterval(intervalObstacles);
    initialiserPartie();
    intervalObstacles =setInterval(function(){
        creerObstacle();

    },1000)
});