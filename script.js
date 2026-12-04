// Les variables du jeu
var joueur = "X";
var jeu = true;
var cases = ["", "", "", "", "", "", "", "", ""];

var scoreX = 0;
var scoreO = 0;
var scoreNul = 0;

// Récupérer les informations de la page login
var nomX = localStorage.getItem("nomX");
var nomO = localStorage.getItem("nomO");
var mode = localStorage.getItem("mode");
var difficulte = localStorage.getItem("difficulty") || "normal";

// Si les noms n'existent pas, retourner au login
if (nomX == null || mode == null) {
    window.location.href = "index.html";
}

// Afficher les noms des joueurs
document.getElementById("welcome").innerHTML = nomX + " contre " + nomO;
document.getElementById("player-x-name").innerHTML = nomX;
document.getElementById("player-o-name").innerHTML = nomO;

// Les combinaisons qui permettent de gagner
var combinaisons = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Créer les 9 cases
function creerGrille() {
    var board = document.getElementById("board");
    board.innerHTML = "";

    for (var i = 0; i < 9; i++) {
        var bouton = document.createElement("button");

        bouton.className = "cell";
        bouton.id = "cell" + i;

        bouton.onclick = function() {
            var numero = Number(this.id.replace("cell", ""));
            jouer(numero);
        };

        board.appendChild(bouton);
    }
}

// Jouer dans une case
function jouer(numero) {
    if (jeu == false || cases[numero] != "") {
        return;
    }

    // Le joueur X joue
    cases[numero] = joueur;
    document.getElementById("cell" + numero).innerHTML = joueur;

    if (joueur == "X") {
        document.getElementById("cell" + numero).classList.add("x");
    } else {
        document.getElementById("cell" + numero).classList.add("o");
    }

    // Vérifier si le joueur a gagné
    if (verifier()) {
        terminerPartie();
        return;
    }

    // Vérifier si toutes les cases sont remplies
    if (cases.indexOf("") == -1) {
        jeu = false;
        scoreNul++;
        afficherScores();
        document.getElementById("status").innerHTML = "Match nul !";
        document.getElementById("status").className = "alert alert-warning fw-bold";
        return;
    }

    // Si on joue contre le PC, le PC joue après X
    if (mode == "ai" && joueur == "X") {
        joueur = "O";
        afficherTour();
        setTimeout(jouerPC, 500);
    } else {
        changerJoueur();
        afficherTour();
    }
}

// Chercher une case qui permet de gagner ou de bloquer le joueur
function chercherCombinaison(symbole) {
    for (var i = 0; i < combinaisons.length; i++) {
        var a = combinaisons[i][0];
        var b = combinaisons[i][1];
        var c = combinaisons[i][2];

        // Deux symboles identiques et une case vide
        if (cases[a] == symbole && cases[b] == symbole && cases[c] == "") return c;
        if (cases[a] == symbole && cases[c] == symbole && cases[b] == "") return b;
        if (cases[b] == symbole && cases[c] == symbole && cases[a] == "") return a;
    }

    return -1;
}

// Choisir une case selon le niveau de difficulté
function choisirCasePC(casesLibres) {
    // Facile : choisir une case libre au hasard
    if (difficulte == "easy") {
        var hasard = Math.floor(Math.random() * casesLibres.length);
        return casesLibres[hasard];
    }

    // Normal et difficile : gagner si possible, sinon bloquer X
    var caseGagnante = chercherCombinaison("O");
    if (caseGagnante != -1) {
        return caseGagnante;
    }

    var caseBlocage = chercherCombinaison("X");
    if (caseBlocage != -1) {
        return caseBlocage;
    }

    // Difficile : privilégier le centre, puis les coins
    if (difficulte == "hard") {
        if (cases[4] == "") {
            return 4;
        }

        var coins = [0, 2, 6, 8];
        var coinsLibres = [];

        for (var i = 0; i < coins.length; i++) {
            if (cases[coins[i]] == "") {
                coinsLibres.push(coins[i]);
            }
        }

        if (coinsLibres.length > 0) {
            var choixCoin = Math.floor(Math.random() * coinsLibres.length);
            return coinsLibres[choixCoin];
        }
    }

    // Normal : choisir au hasard parmi les cases libres
    // Difficile : si le centre et les coins sont occupés, choisir une case libre
    var hasard = Math.floor(Math.random() * casesLibres.length);
    return casesLibres[hasard];
}

// Faire jouer le PC selon le niveau choisi
function jouerPC() {
    if (jeu == false) {
        return;
    }

    var casesLibres = [];

    for (var i = 0; i < 9; i++) {
        if (cases[i] == "") {
            casesLibres.push(i);
        }
    }

    if (casesLibres.length > 0) {
        var numero = choisirCasePC(casesLibres);

        cases[numero] = "O";
        document.getElementById("cell" + numero).innerHTML = "O";
        document.getElementById("cell" + numero).classList.add("o");

        if (verifier()) {
            terminerPartie();
            return;
        }

        if (cases.indexOf("") == -1) {
            jeu = false;
            scoreNul++;
            afficherScores();
            document.getElementById("status").innerHTML = "Match nul !";
            document.getElementById("status").className = "alert alert-warning fw-bold";
            return;
        }

        joueur = "X";
        afficherTour();
    }
}

// Passer au joueur suivant
function changerJoueur() {
    if (joueur == "X") {
        joueur = "O";
    } else {
        joueur = "X";
    }
}

// Vérifier les combinaisons gagnantes
function verifier() {
    for (var i = 0; i < combinaisons.length; i++) {
        var a = combinaisons[i][0];
        var b = combinaisons[i][1];
        var c = combinaisons[i][2];

        if (cases[a] != "" && cases[a] == cases[b] && cases[b] == cases[c]) {
            var classeGagnant = cases[a] == "X" ? "winner-x" : "winner-o";

            document.getElementById("cell" + a).classList.add("winner", classeGagnant);
            document.getElementById("cell" + b).classList.add("winner", classeGagnant);
            document.getElementById("cell" + c).classList.add("winner", classeGagnant);
            return true;
        }
    }

    return false;
}

// Terminer la partie et ajouter un point
function terminerPartie() {
    jeu = false;

    if (joueur == "X") {
        scoreX++;
        document.getElementById("status").innerHTML = nomX + " a gagné !";
    } else {
        scoreO++;

        if (mode == "ai") {
            document.getElementById("status").innerHTML = "Le PC a gagné !";
        } else {
            document.getElementById("status").innerHTML = nomO + " a gagné !";
        }
    }

    document.getElementById("status").className = "alert alert-success fw-bold";
    afficherScores();
}

// Afficher à qui est le tour
function afficherTour() {
    if (joueur == "X") {
        document.getElementById("status").innerHTML = "Tour de " + nomX + " (X)";
    } else if (mode == "ai") {
        document.getElementById("status").innerHTML = "Tour du PC (O)";
    } else {
        document.getElementById("status").innerHTML = "Tour de " + nomO + " (O)";
    }

    document.getElementById("status").className = "alert alert-primary fw-bold";
}

// Afficher les scores
function afficherScores() {
    document.getElementById("score-x").innerHTML = scoreX;
    document.getElementById("score-o").innerHTML = scoreO;
    document.getElementById("score-draw").innerHTML = scoreNul;
}

// Commencer une nouvelle partie sans effacer les scores
function nouvellePartie() {
    cases = ["", "", "", "", "", "", "", "", ""];
    joueur = "X";
    jeu = true;

    creerGrille();
    afficherTour();
}

// Remettre les scores à zéro
function resetScores() {
    scoreX = 0;
    scoreO = 0;
    scoreNul = 0;

    afficherScores();
    nouvellePartie();
}

// Quitter et retourner à la page login
function logout() {
    localStorage.removeItem("nomX");
    localStorage.removeItem("nomO");
    localStorage.removeItem("mode");

    window.location.href = "index.html";
}

// Les boutons
document.getElementById("btn-restart").onclick = function() {
    nouvellePartie();
};

document.getElementById("btn-reset").onclick = function() {
    resetScores();
};

// Lancer le jeu
creerGrille();
afficherScores();
afficherTour();
