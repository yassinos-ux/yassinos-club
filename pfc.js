// Score du joueur et du PC
var scoreJoueur = 0;
var scorePC = 0;

// Comparer les deux choix
function jouer(choixJoueur) {
    var choix = ["pierre", "feuille", "ciseaux"];
    var choixPC = choix[Math.floor(Math.random() * 3)];
    var message = "";

    if (choixJoueur == choixPC) {
        message = "Match nul !";
    } else if ((choixJoueur == "pierre" && choixPC == "ciseaux") ||
               (choixJoueur == "feuille" && choixPC == "pierre") ||
               (choixJoueur == "ciseaux" && choixPC == "feuille")) {
        message = "Bravo, tu as gagné !";
        scoreJoueur++;
    } else {
        message = "Le PC a gagné !";
        scorePC++;
    }

    document.getElementById("resultat").innerHTML = message;
    document.getElementById("details").innerHTML = "Toi : " + choixJoueur + " | PC : " + choixPC;
    document.getElementById("score").innerHTML = scoreJoueur + " - " + scorePC;
}

// Remettre les scores à zéro
function recommencer() {
    scoreJoueur = 0;
    scorePC = 0;
    document.getElementById("score").innerHTML = "0 - 0";
    document.getElementById("resultat").innerHTML = "Nouvelle partie !";
    document.getElementById("details").innerHTML = "Toi : - | PC : -";
}
