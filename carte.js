var nombreDeCarte = 52;
var nomDuJeux = "poker";
var jeu = ["poker", "huitamericain"];
var jeuTermine = false;
var jeupastermine = true;
var nombreDeJoueurs = 4;
var nombreDeJoueursMax = 6;
var score = 0;
var scoreMax = 100;
var carteEnMain = ["as de coeur", "roi de carreau", "dame de trefle"];
var carteSurLaTable = ["10 de coeur", "9 de carreau", "8 de trefle"];
var joueurActuel = "joueur1";
var tour = 1;
var estCeQueLeJoueurPeutJouer = true;
var estCeQueLeJoueurAGagne = false;
var carte1 = {
    nom: "trefle",
    couleur: "noir",
    type: "roi de trefle",
    valeur: "k"
};
var carte2 = {
    nom: "coeur",
    couleur: "rouge",
    type: "roi de coeur",
    valeur: "k"
};
var partie = {
    nomDuJeu: "poker",
    nombreDeCarte: 52,
    nombreDeJoueurs: 4,
    nombreDeJoueursMax: 6,
    scoreMax: 100,
    joueurs: [],
    estCeQueLeJeuTermine: false,
    dateDeDebut: new Date(),
    dateDeFin: new Date(),
    quiAGagne: null,
    variablecomposite: new Date()
};
function AfficheNomDuJeu(jeu) {
    console.log("le nom du jeu est;" + jeu);
}
function jouerTour(joueur) {
    console.log(joueur + " joue son tour");
    tour++;
}
function verifierGagnant(score) {
    if (score >= scoreMax) {
        return true;
    }
    else {
        return false;
    }
}
function afficherScore(score) {
    console.log("le score actuel est:" + score);
}
function melangerCartes(cartes) {
    for (var i = cartes.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = cartes[i];
        cartes[i] = cartes[j];
        cartes[j] = temp;
    }
    return cartes;
}
function affficherUnMessage(message) {
    console.log(message);
}
function saisirNombreCarte() {
    var valeursaisie = prompt('Entrez le nombre de cartes :');
    var nombrerecuper = parseInt(valeursaisie || '0', 10);
    return nombrerecuper;
}
function NomDeCarteEnmain() {
    var valeursaisie = prompt('Entrez le nom de carte en main :');
    return valeursaisie || 'Aucune carte en main';
}
affficherUnMessage("jeu de cartes");
var nombreCarteSaisi = saisirNombreCarte();
affficherUnMessage("le nombre de cartes est: " + nombreCarteSaisi);
var nomCarteEnmain = NomDeCarteEnmain();
affficherUnMessage("le nom de carte en main est: " + nomCarteEnmain);
var robotJoueurcarte = /** @class */ (function () {
    function robotJoueurcarte(nom, couleur, type, valeur) {
        this.nom = "";
        this.couleur = "";
        this.type = "";
        this.valeur = "";
        this.score = 0;
        this.nom = nom;
        this.couleur = couleur;
        this.type = type;
        this.valeur = valeur;
    }
    robotJoueurcarte.prototype.afficherCarte = function () {
        console.log("Carte: ".concat(this.nom, ", Couleur: ").concat(this.couleur, ", Type: ").concat(this.type, ", Valeur: ").concat(this.valeur));
    };
    robotJoueurcarte.prototype.agagnerPartie = function () {
        console.log("Le joueur avec la carte ".concat(this.nom, " a gagn\u00E9 la partie!"));
    };
    robotJoueurcarte.prototype.aperdrePartie = function () {
        console.log("Le joueur avec la carte ".concat(this.nom, " a perdu la partie!"));
    };
    robotJoueurcarte.prototype.afichertypedejeu = function () {
        console.log("Le type de jeu est: ".concat(nomDuJeu));
    };
    robotJoueurcarte.prototype.afficherScore = function (score) {
        console.log("Le score actuel est: ".concat(score));
    };
    return robotJoueurcarte;
}());
var robotOlswade = new robotJoueurcarte("Olswade", "coeur", "roi", "k");
robotOlswade.afficherCarte();
robotOlswade.agagnerPartie();
robotOlswade.afichertypedejeu();
robotOlswade.afficherScore(10);
