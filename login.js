// Récupérer les éléments
var formulaire = document.getElementById("loginForm");
var mode = document.getElementById("gameMode");
var nomO = document.getElementById("usernameO");
var zoneO = document.getElementById("playerOGroup");
var zoneDifficulte = document.getElementById("difficultyGroup");
var difficulte = document.getElementById("difficulty");
var erreur = document.getElementById("error");

// Afficher les champs selon le mode choisi
function afficherOptions() {
    if (mode.value == "ai") {
        zoneO.style.display = "none";
        nomO.required = false;
        zoneDifficulte.style.display = "block";
    } else {
        zoneO.style.display = "block";
        nomO.required = true;
        zoneDifficulte.style.display = "none";
    }
}

mode.onchange = afficherOptions;
afficherOptions();

// Enregistrer les informations et ouvrir le jeu
formulaire.onsubmit = function(event) {
    event.preventDefault();

    var nomX = document.getElementById("usernameX").value.trim();
    var nomDeux = nomO.value.trim();

    if (nomX == "") {
        erreur.innerHTML = "Entrez le nom du joueur X.";
        return;
    }

    if (mode.value == "2p" && nomDeux == "") {
        erreur.innerHTML = "Entrez le nom du joueur O.";
        return;
    }

    localStorage.setItem("nomX", nomX);
    localStorage.setItem("nomO", mode.value == "ai" ? "PC" : nomDeux);
    localStorage.setItem("mode", mode.value);
    localStorage.setItem("difficulty", difficulte.value);

    window.location.href = "tictac.html";
};
