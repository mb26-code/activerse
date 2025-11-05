
var identifiantUtilisateur = localStorage.getItem("identifiantUtilisateurActiverse");

if (identifiantUtilisateur !== null) {
    console.log("Un utilisateur est connecté.");
    console.log("Redirection vers la page d'acceuil...");
    window.location.href = "/activerse/acceuil";
}


async function inscription() {
    console.log("Demande de connexion:");

    let champMail = document.getElementById("champMail");
    let champMDP = document.getElementById("champMDP");
    let champConfirmationMDP = document.getElementById("champConfirmationMDP");
    let champPrenom = document.getElementById("champPrenom");
    let champNom = document.getElementById("champNom");
    let champTelephone = document.getElementById("champTelephone");

    const mailSaisi = champMail.value;
    const mdpSaisi = champMDP.value;
    const confirmationMdpSaisie = champConfirmationMDP.value;
    const prenomSaisi = champPrenom.value;
    const nomSaisi = champNom.value;
    let telephoneSaisi = champTelephone.value;

    console.log("   Mail saisi: " + mailSaisi);
    console.log("   Mot de passe saisi: " + mdpSaisi);
    console.log("   Confirmation mot de passe saisi: " + confirmationMdpSaisie);
    console.log("   Prénom saisi: " + prenomSaisi);
    console.log("   Nom saisi: " + nomSaisi);
    console.log("   Téléphone saisi: " + telephoneSaisi);



    const regexCaracteresInvalides = /\//;
    const zoneResultatInscription = document.getElementById("zoneResultatInscription");

    const regexAdresseMailBasique = /^[a-zA-Z0-9_\-\.]+@[a-zA-Z0-9\-\.]+\.[a-zA-Z0-9\-]+$/;
    if (!regexAdresseMailBasique.test(mailSaisi)) {
        console.log("   Le mail saisi est invalide: '" + mailSaisi + "'");
        zoneResultatInscription.innerHTML = "L'adresse mail saisie est invalide.";
        return;
    }

    if (mdpSaisi.length == 0 || regexCaracteresInvalides.test(mdpSaisi)) {
        console.log("   Le mot de passe saisi est invalide: '" + mdpSaisi + "'");
        zoneResultatInscription.innerHTML = "Le mot de passe saisi est invalide.";
        return;
    }

    if (prenomSaisi.length == 0 || regexCaracteresInvalides.test(prenomSaisi)) {
        console.log("   Le prénom saisi est invalide: '" + prenomSaisi + "'");
        zoneResultatInscription.innerHTML = "Le prénom saisi est invalide.";
        return;
    }

    if (nomSaisi.length == 0 || regexCaracteresInvalides.test(nomSaisi)) {
        console.log("   Le nom saisi est invalide: '" + nomSaisi + "'");
        zoneResultatInscription.innerHTML = "Le nom saisi est invalide.";
        return;
    }

    if (!/^[0-9]*$/.test(telephoneSaisi)) {
        console.log("   Le numéro de téléphone saisi est invalide: '" + telephoneSaisi + "'");
        zoneResultatInscription.innerHTML = "Le numéro de téléphone saisi est invalide.";
        return;
    }
    
    if (telephoneSaisi.length == 0) {
    	telephoneSaisi = null;
    }



    if (mdpSaisi != confirmationMdpSaisie) {
        console.log("   La confirmation de mot de passe saisie est différente du mot de passe.");
        zoneResultatInscription.innerHTML = 
        "La confirmation de mot de passe saisie est différente du mot de passe saisi.";
        return;
    }


    
    console.log("   Envoi d'une requête au serveur pour confirmer l'inscription:");
    const requeteServeur = 
    "/tentative_inscription/" 
    + mailSaisi + "/" 
    + mdpSaisi + "/" 
    + prenomSaisi + "/" 
    + nomSaisi + "/" 
    + telephoneSaisi;
    console.log("       Requête: " + requeteServeur);
    const reponseServeur = await fetch(requeteServeur);
    const resultatServeur = await reponseServeur.json();
    console.log("       Résultat:");
    console.log(resultatServeur);

    
    if (resultatServeur.message == "DEJA") {
        console.log("   Cet utilisateur existe déjà.");

        zoneResultatInscription.innerHTML = "Inscription échouée: Cet utilisateur existe déjà.";
    } else {
        console.log("   Inscription réussie.");
        
        zoneResultatInscription.innerHTML = "Inscription réussie.\nBienvenue chez Activerse!";
    }
}
