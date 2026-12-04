// Les images utilisées deux fois chacune
var symboles = ["🍎", "🚗", "🐱", "⚽", "⭐", "🍕", "🍎", "🚗", "🐱", "⚽", "⭐", "🍕"];
var premiereCarte = -1;
var deuxiemeCarte = -1;
var bloquer = false;
var pairesTrouvees = 0;
var cartes = [];

// Mélanger les cartes au début du jeu
function melangerCartes() {
    cartes = symboles.slice();
    for (var i = cartes.length - 1; i > 0; i--) {
        var hasard = Math.floor(Math.random() * (i + 1));
        var temporaire = cartes[i];
        cartes[i] = cartes[hasard];
        cartes[hasard] = temporaire;
    }
    premiereCarte = -1;
    deuxiemeCarte = -1;
    bloquer = false;
    pairesTrouvees = 0;
    document.getElementById("paires").innerHTML = "0";
    document.getElementById("messageMemoire").innerHTML = "Trouve les paires !";
    afficherCartes();
}

// Afficher toutes les cartes cachées
function afficherCartes() {
    var zone = document.getElementById("cartes");
    zone.innerHTML = "";
    for (var i = 0; i < cartes.length; i++) {
        var colonne = document.createElement("div");
        colonne.className = "col";
        var bouton = document.createElement("button");
        bouton.className = "memory-card w-100";
        bouton.innerHTML = "?";
        bouton.id = "carte" + i;
        bouton.onclick = function() {
            var numero = Number(this.id.replace("carte", ""));
            retournerCarte(numero);
        };
        colonne.appendChild(bouton);
        zone.appendChild(colonne);
    }
}

// Retourner une carte et vérifier si les deux sont identiques
function retournerCarte(numero) {
    if (bloquer || document.getElementById("carte" + numero).disabled) return;

    document.getElementById("carte" + numero).innerHTML = cartes[numero];
    document.getElementById("carte" + numero).disabled = true;

    if (premiereCarte == -1) {
        premiereCarte = numero;
    } else {
        deuxiemeCarte = numero;
        if (cartes[premiereCarte] == cartes[deuxiemeCarte]) {
            pairesTrouvees++;
            document.getElementById("paires").innerHTML = pairesTrouvees;
            premiereCarte = -1;
            deuxiemeCarte = -1;
            if (pairesTrouvees == 6) {
                document.getElementById("messageMemoire").innerHTML = "Bravo ! Tu as trouvé toutes les paires ! 🎉";
            }
        } else {
            bloquer = true;
            setTimeout(cacherCartes, 800);
        }
    }
}

// Cacher les deux cartes si elles sont différentes
function cacherCartes() {
    document.getElementById("carte" + premiereCarte).innerHTML = "?";
    document.getElementById("carte" + deuxiemeCarte).innerHTML = "?";
    document.getElementById("carte" + premiereCarte).disabled = false;
    document.getElementById("carte" + deuxiemeCarte).disabled = false;
    premiereCarte = -1;
    deuxiemeCarte = -1;
    bloquer = false;
}

// Lancer le jeu dès l'ouverture de la page
melangerCartes();
