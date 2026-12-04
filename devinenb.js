// Le PC choisit un nombre au hasard entre 1 et 100
var nombreSecret = Math.floor(Math.random() * 100) + 1;
var essais = 10;

// Vérifier la proposition du joueur
function verifierNombre() {
    var proposition = Number(document.getElementById("proposition").value);
    var message = document.getElementById("message");

    if (proposition < 1 || proposition > 100 || proposition == 0) {
        message.innerHTML = "Entre un nombre entre 1 et 100.";
        return;
    }

    if (essais > 0) {
        essais--;
        document.getElementById("essais").innerHTML = essais;

        if (proposition == nombreSecret) {
            message.innerHTML = "Bravo ! Tu as trouvé le nombre ! 🎉";
            essais = 0;
        } else if (proposition < nombreSecret) {
            message.innerHTML = "Le nombre secret est plus grand.";
        } else {
            message.innerHTML = "Le nombre secret est plus petit.";
        }

        if (essais == 0 && proposition != nombreSecret) {
            message.innerHTML = "Perdu ! Le nombre était " + nombreSecret + ".";
        }
    } else {
        message.innerHTML = "La partie est terminée. Clique sur Nouvelle partie.";
    }
    document.getElementById("proposition").value = "";
}

// Commencer avec un nouveau nombre
function nouvellePartie() {
    nombreSecret = Math.floor(Math.random() * 100) + 1;
    essais = 10;
    document.getElementById("essais").innerHTML = essais;
    document.getElementById("message").innerHTML = "Nouvelle partie ! Tu as 10 essais.";
    document.getElementById("proposition").value = "";
}
