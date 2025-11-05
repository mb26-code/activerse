
var identifiantUtilisateur = localStorage.getItem("identifiantUtilisateurActiverse");

if (identifiantUtilisateur !== null) {
    console.log("Un utilisateur est connecté.");
    console.log("Redirection vers la page d'acceuil...");
    window.location.href = "/activerse/acceuil";
}


var pageRedirection = localStorage.getItem("pageRedirectionActiverse");
if (pageRedirection === null) {
    pageRedirection = "/activerse/acceuil";
} else {
    localStorage.removeItem("pageRedirectionActiverse");
}


async function connexion() {
    console.log("Demande de connexion:");

    let champMail = document.getElementById("champMail");
    let champMDP = document.getElementById("champMDP");

    const mailSaisi = champMail.value;
    const mdpSaisi = champMDP.value;

    console.log("   Mail saisi: '" + mailSaisi + "'");
    console.log("   Mot de passe saisi: '" + mdpSaisi + "'");



    let zoneMsgRefus = document.getElementById("zoneMsgRefus");

    const regexCaracteresInvalides = /\//;
    const regexAdresseMailBasique = /^[a-zA-Z0-9_\-\.]+@[a-zA-Z0-9\-\.]+\.[a-zA-Z0-9\-]+$/;

    if (!regexAdresseMailBasique.test(mailSaisi)) {
        console.log("   Le mail saisi est invalide: '" + mailSaisi + "'");
        zoneMsgRefus.innerHTML = "L'adresse mail saisie est invalide.";
        return;
    }

    if (mdpSaisi.length == 0 || regexCaracteresInvalides.test(mdpSaisi)) {
        console.log("   Le mot de passe saisi est invalide: '" + mdpSaisi + "'");
        zoneMsgRefus.innerHTML = "Le mot de passe saisi est invalide.";
        return;
    }

    

    console.log("   Envoi d'une requête au serveur pour confirmer la connexion:");
    const requeteServeur = '/tentative_connexion/' + mailSaisi + '/' + mdpSaisi;

    console.log("       Requête: " + requeteServeur);
    const reponseServeur = await fetch(requeteServeur);
    const resultatServeur = await reponseServeur.json();
    console.log("       Résultat:");
    console.log(resultatServeur);


    if (resultatServeur.length > 0) {
        console.log("   Connexion accordée.");
        localStorage.setItem("identifiantUtilisateurActiverse", mailSaisi);
        window.location.href = pageRedirection;
    } else {
        console.log("   Connexion refusée.");
        zoneMsgRefus.innerHTML = "Connexion refusée: Identifiant ou mot de passe saisis incorrects.";
    }
}