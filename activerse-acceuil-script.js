
var identifiantUtilisateur = localStorage.getItem("identifiantUtilisateurActiverse");

if (identifiantUtilisateur === null) {
    console.log("Aucun utilisateur connecté.");
} else {
    console.log("Utilisateur connecté: " + identifiantUtilisateur);
}

var zoneMessageBonjour = document.getElementById("zoneMessageBonjour");

var zoneActionsUtilisateur = document.getElementById("zoneActionsUtilisateur");

majPage();


function majPage() {
    console.log("Mise à jour de la page d'acceuil...");
    identifiantUtilisateur = localStorage.getItem("identifiantUtilisateurActiverse");
    
    if (identifiantUtilisateur === null) {
        //si aucun utilisateur n'est connecté

        zoneMessageBonjour.innerHTML = "Bonjour!";

        while (zoneActionsUtilisateur.firstChild !== null) {
            zoneActionsUtilisateur.firstChild.remove();
        }

        console.log("   Création du bouton redirigeant vers la page de connexion.");
        let boutonConnexion = document.createElement("button");
        boutonConnexion.id = "boutonDeconnexion";
        boutonConnexion.innerHTML = " Se connecter ";
        boutonConnexion.setAttribute("onclick", "redirectionConnexion();");

        let separationBoutons = document.createElement("label");
        separationBoutons.innerHTML = " | ";

        console.log("   Création du bouton redirigeant vers la page d'inscription.");
        let boutonInscription = document.createElement("button");
        boutonInscription.id = "boutonInscription";
        boutonInscription.innerHTML = " S'inscrire ";
        boutonInscription.setAttribute("onclick", "redirectionInscription();");

        console.log("   Ajout de ces boutons clickables au DOM.");
        zoneActionsUtilisateur.appendChild(boutonInscription);
        zoneActionsUtilisateur.appendChild(separationBoutons);
        zoneActionsUtilisateur.appendChild(boutonConnexion);
        
    } else {
        //si un utilisateur est connecté

        zoneMessageBonjour.innerHTML = "Bonjour " + identifiantUtilisateur + "!";

        console.log("   Création du bouton redirigeant vers la page de création d'activité.");
        let boutonCreation = document.createElement("button");
        boutonCreation.id = "boutonCreation";
        boutonCreation.innerHTML = " Créer une activité ";
        boutonCreation.setAttribute("onclick", "redirectionCreation();");

        console.log("   Création du bouton de déconnexion.");
        let boutonDeconnexion = document.createElement("button");
        boutonDeconnexion.id = "boutonDeconnexion";
        boutonDeconnexion.setAttribute("onclick", "deconnexion();");
        boutonDeconnexion.innerHTML = " Se déconnecter ";

        console.log("   Ajout de ce bouton au DOM.");
        
        zoneActionsUtilisateur.appendChild(boutonCreation);
        zoneActionsUtilisateur.appendChild(document.createElement("br"));
        zoneActionsUtilisateur.appendChild(document.createElement("br"));
        zoneActionsUtilisateur.appendChild(boutonDeconnexion);
    }
    console.log("Mise à jour effectuée.");
}



function redirectionRecherche() {
    window.location.href = "/activerse/recherche_activites";
}

function redirectionCreation() {
    window.location.href = "/activerse/creation_activite";
}

function redirectionInscription() {
    window.location.href = "/activerse/inscription";
}

function redirectionConnexion() {
    window.location.href = "/activerse/connexion";
}


function deconnexion() {
    console.log("Déconnexion de " + identifiantUtilisateur + ".");

    localStorage.removeItem("identifiantUtilisateurActiverse");
    majPage();
}