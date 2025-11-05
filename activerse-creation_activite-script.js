
var identifiantUtilisateur = localStorage.getItem("identifiantUtilisateurActiverse");

if (identifiantUtilisateur === null) {
    console.log("Aucun utilisateur connecté.");
    console.log("Redirection vers la page d'acceuil...");
    window.location.href = "/activerse/acceuil";
} else {
    console.log("Utilisateur connecté: " + identifiantUtilisateur);
}

var champNom = document.getElementById("champNom");

var zoneListesTypesActivite = document.getElementById("zoneListesTypesActivite");
var confirmationTypeActiviteChoisi = document.getElementById("confirmationTypeActiviteChoisi");
var nomTypeActiviteChoisi = null;
var idTypeActiviteChoisi = null;

var champDate = document.getElementById("champDate");

var listeCommunes = document.getElementById("listeCommunes");
var communeChoisie = null;

var champDescription = document.getElementById("champDescription");


var zoneResultatCreation = document.getElementById("zoneResultatCreation");


initialisationListeTypesActiviteBasiques();
var ordreMaxSousListeTypesActivite = 0

initialisationListeCommunes();

async function initialisationListeTypesActiviteBasiques() {
    console.log("Initialisation de la liste des types d'activité basiques (d'ordre 0):");
    let listeTypesActivite_0 = document.getElementById("listeTypesActivite_0");

    console.log("   Envoi d'une requête au serveur pour obtenir la liste de ces types:");
    const requeteServeur = "/types_activite_basiques";
    console.log("       Requête: " + requeteServeur);
    const reponseServeur = await fetch(requeteServeur);
    const listeTypesActiviteBasiques = await reponseServeur.json();
    console.log("       Résultat:");
    console.log(listeTypesActiviteBasiques);

    console.log("   Création et ajout des options pour ces types dans la liste...");
    for (let typeActiviteBasique of listeTypesActiviteBasiques) {
        let optionTypeActiviteBasique = document.createElement("option");
        //crée une balise html <option> pour ce type d'activité basique
        optionTypeActiviteBasique.innerHTML = typeActiviteBasique.nom;
        optionTypeActiviteBasique.setAttribute("onclick", 
            "creerSousListeTypesActivite(0, " + typeActiviteBasique.id + ", '" + typeActiviteBasique.nom + "');");

        listeTypesActivite_0.appendChild(optionTypeActiviteBasique);
    }
    console.log("   Options créées et ajoutées.");

    console.log("   Création et ajout d'une option de création de type d'activité basique...");
    let optionCreation = document.createElement("option");
    optionCreation.innerHTML = "Ajouter";
    optionCreation.setAttribute("onclick", "creerSectionNouveauTypeActivite(null); supprimerSousListesTypesActiviteOrdreSuperieur(0);");

    listeTypesActivite_0.appendChild(optionCreation);
    console.log("   Option créée et ajoutée.");
}

async function initialisationListeCommunes() {
    console.log("Initialisation de la liste des communes des activités:");

    console.log("   Envoi d'une requête au serveur pour obtenir la liste de ces communes:");
    const requeteServeur = "/activites/communes";
    console.log("       Requête: " + requeteServeur);
    const reponseServeur = await fetch(requeteServeur);
    const listeCommunesResultat = await reponseServeur.json();
    console.log("       Résultat:");
    console.log(listeCommunesResultat);

    console.log("   Création et ajout des options pour ces communes dans la liste...");
    for (let communeResultat of listeCommunesResultat) {
        let optionCommune = document.createElement("option");
        //crée une balise html <option> pour cette commune
        optionCommune.innerHTML = communeResultat.commune;
        optionCommune.setAttribute("onclick", 
            "selectionnerCommune('" + communeResultat.commune + "');");

        listeCommunes.appendChild(optionCommune);
    }
    console.log("   Options créées et ajoutées.");

    console.log("   Création et ajout d'une option de création de commune...");
    let optionCreation = document.createElement("option");
    optionCreation.innerHTML = "Ajouter";
    optionCreation.setAttribute("onclick", "creerSectionNouvelleCommune()");

    listeCommunes.appendChild(optionCreation);
    console.log("   Option créée et ajoutée.");
}

async function creerSousListeTypesActivite(ordreSousListeParente, idTypeActiviteParent, nomTypeActiviteParent) {
    console.log("Création d'une sous-liste de types d'activité d'ordre " + (ordreSousListeParente + 1) + " pour le type d'activité parent \'" + nomTypeActiviteParent + "\':");
    
    supprimerSousListesTypesActiviteOrdreSuperieur(ordreSousListeParente);

    let champNomNouveauTypeActivite = document.getElementById("champNomNouveauTypeActivite");
    if (champNomNouveauTypeActivite !== null) {
        champNomNouveauTypeActivite.remove();
        document.getElementById("labelConfirmationTypeActivite").innerHTML = " Choix: ";
    }

    ////////

    console.log("   Création d'une sous-liste d'id 'listeTypesActivite_" + (ordreSousListeParente + 1) + "':");
    let sousListeTypesActivite = document.createElement("select");
    sousListeTypesActivite.id = "listeTypesActivite_" + (ordreSousListeParente + 1);

    
    console.log("       Création et ajout d'une option de confirmation du type d'activité parent...");
    let optionConfirmation = document.createElement("option");
    optionConfirmation.innerHTML = "Confirmer";
    optionConfirmation.setAttribute("onclick", 
        "selectionnerTypeActivite(" + idTypeActiviteParent + ", '" + nomTypeActiviteParent + "'); " +
        "supprimerSousListesTypesActiviteOrdreSuperieur(" + (ordreSousListeParente + 1) + ");"
        );
    
    sousListeTypesActivite.appendChild(optionConfirmation);
    console.log("       Option créée et ajoutée.");
    
    
    console.log("       Envoi d'une requête au serveur pour obtenir la liste des sous-types d'activité:");
    const requeteServeur = "/sous_types_activite/" + idTypeActiviteParent;
    console.log("           Requête: " + requeteServeur);
    const reponseServeur = await fetch(requeteServeur);
    const listeSousTypesActivite = await reponseServeur.json();
    console.log("           Résultat:");
    console.log(listeSousTypesActivite);

    if (listeSousTypesActivite.length == 0) {
        console.log("       Aucun sous-type d'activité existant.");
    } else {
        console.log("       Création et ajout des options pour ces sous-types dans la sous-liste...");
        for (let sousTypeActivite of listeSousTypesActivite) {
            let optionSousTypeActivite = document.createElement("option");
            //crée un élément html <option> pour le sous-type d'activité
            optionSousTypeActivite.innerHTML = sousTypeActivite.nom;
            optionSousTypeActivite.setAttribute("onclick", 
                "creerSousListeTypesActivite(" + (ordreSousListeParente + 1) + ", " + sousTypeActivite.id + ", '" + sousTypeActivite.nom + "');");
    
            sousListeTypesActivite.appendChild(optionSousTypeActivite);
        }
        console.log("       Options créées et ajoutées.");
    }


    console.log("       Création et ajout d'une option de création de sous-type d'activité...");
    let optionCreation = document.createElement("option");
    optionCreation.innerHTML = "Ajouter";
    optionCreation.setAttribute("onclick", "creerSectionNouveauTypeActivite(" + idTypeActiviteParent + "); supprimerSousListesTypesActiviteOrdreSuperieur(" + (ordreSousListeParente + 1) + ");");

    sousListeTypesActivite.appendChild(optionCreation);
    console.log("       Option créée et ajoutée.");


    console.log("   Ajout de cette sous-liste au DOM.");
    zoneListesTypesActivite.appendChild(sousListeTypesActivite);
    ordreMaxSousListeTypesActivite = (ordreSousListeParente + 1);

}

function supprimerSousListesTypesActiviteOrdreSuperieur(ordreSousListe) {
    if (ordreSousListe < ordreMaxSousListeTypesActivite) {
        console.log("   Suppression des sous-listes de types d'activité d'ordre supérieur à " + ordreSousListe + "...");
        for (let ordre = ordreMaxSousListeTypesActivite; ordre > ordreSousListe; ordre--) {
            document.getElementById("listeTypesActivite_" + ordre).remove();
        }
        ordreMaxSousListeTypesActivite = ordreSousListe;
        console.log("   Suppression effectuée.");
    }
}

function selectionnerTypeActivite(idTypeActivite, nomTypeActivite) {
    idTypeActiviteChoisi = idTypeActivite;
    console.log("Type d'activité choisi: id=" + idTypeActiviteChoisi + ", nom='" + nomTypeActivite + "'");

    let champNomNouveauTypeActivite = document.getElementById("champNomNouveauTypeActivite");
    if (champNomNouveauTypeActivite !== null) {
        champNomNouveauTypeActivite.remove();
        document.getElementById("labelConfirmationTypeActivite").innerHTML = " Choix: ";
    }

    confirmationTypeActiviteChoisi.innerHTML = nomTypeActivite;
}

function selectionnerCommune(commune) {
    communeChoisie = commune;
    console.log("Commune choisie: '" + commune + "'");

    let champNouvelleCommune = document.getElementById("champNouvelleCommune");
    if (champNouvelleCommune !== null) {
        champNouvelleCommune.remove();
        document.getElementById("labelNouvelleCommune").remove();
    }
}


function creerSectionNouveauTypeActivite(idTypeActiviteParent) {
    idTypeActiviteChoisi = idTypeActiviteParent;
    console.log("Type d'activité inexistant.");
    console.log("Type d'activité parent choisi: " + idTypeActiviteChoisi);

    confirmationTypeActiviteChoisi.innerHTML = "";

    let labelConfirmationTypeActivite = document.getElementById("labelConfirmationTypeActivite");
    labelConfirmationTypeActivite.innerHTML = " Type d'activité à ajouter: ";

    let champNomNouveauTypeActivitePrecedent = document.getElementById("champNomNouveauTypeActivite");
    if (champNomNouveauTypeActivitePrecedent !== null) {
        champNomNouveauTypeActivitePrecedent.remove();
    }

    let champNomNouveauTypeActivite = document.createElement("input");
    champNomNouveauTypeActivite.id = "champNomNouveauTypeActivite";
    champNomNouveauTypeActivite.type = "text";
    champNomNouveauTypeActivite.size = "30";
    champNomNouveauTypeActivite.placeholder = "Nom type d'activité";

    let zoneConfirmationChoixTypeActivite = document.getElementById("zoneConfirmationChoixTypeActivite");
    zoneConfirmationChoixTypeActivite.appendChild(champNomNouveauTypeActivite);
}

function creerSectionNouvelleCommune() {
    communeChoisie = null;
    console.log("Commune: " + communeChoisie);

    confirmationTypeActiviteChoisi.innerHTML = "";

    let labelNouvelleCommunePrecedent = document.getElementById("labelNouvelleCommune");
    if (labelNouvelleCommunePrecedent !== null) {
        labelNouvelleCommunePrecedent.remove();
    }

    let labelNouvelleCommune = document.createElement("label");
    labelNouvelleCommune.id = "labelNouvelleCommune";
    labelNouvelleCommune.innerHTML = " : ";

    let champNouvelleCommunePrecedent = document.getElementById("champNouvelleCommune");
    if (champNouvelleCommunePrecedent !== null) {
        champNouvelleCommunePrecedent.remove();
    }

    let champNouvelleCommune = document.createElement("input");
    champNouvelleCommune.id = "champNouvelleCommune";
    champNouvelleCommune.type = "text";
    champNouvelleCommune.size = "30";
    champNouvelleCommune.placeholder = "Nom commune";

    let zoneChoixCommune = document.getElementById("zoneChoixCommune");
    zoneChoixCommune.appendChild(labelNouvelleCommune);
    zoneChoixCommune.appendChild(champNouvelleCommune);
}

async function creer() {
    console.log("Création d'activité:");

    while (zoneResultatCreation.firstChild !== null) {
        zoneResultatCreation.firstChild.remove();
    }

    const nomActivite = champNom.value;
    
    //typeActiviteChoisi existe, il est défini de manière dynamique par plusieurs fonctions
    //plus haut dans le code
    //sa valeur est:
    //   soit l'id du type d'activité choisi
    //   soit l'id du type d'activité parent pour lequel il faut créer un nouveau sous-type
    
    let nomTypeActiviteACreer = null;
    let champNomNouveauTypeActivite = document.getElementById("champNomNouveauTypeActivite");
    if (champNomNouveauTypeActivite !== null) {
        nomTypeActiviteACreer = champNomNouveauTypeActivite.value;
    }

    const dateActivite = champDate.value;

    let communeActivite;
    let champNouvelleCommune = document.getElementById("champNouvelleCommune");
    if (champNouvelleCommune !== null) {
        communeActivite = champNouvelleCommune.value;
    } else {
        communeActivite = communeChoisie;
    }

    let descriptionActivite = champDescription.value;


    console.log("   Infos:");

    console.log("       Nom: '" + nomActivite + "'");

    if (nomTypeActiviteACreer !== null) {
        console.log("       Nom du nouveau type d'activité: '" + nomTypeActiviteACreer + "'");
        console.log("       ID du type d'activité parent: " + idTypeActiviteChoisi);
    } else {
        console.log("       ID du type d'activité: " + idTypeActiviteChoisi);
    }

    console.log("       Date: " + dateActivite);
    console.log("       Commune: '" + communeActivite + "'");
    console.log("       Description: '" + descriptionActivite + "'");



    const regexCaracteresInvalides = /\//;
    let messageSaisieInvalide = document.createElement("label");
    messageSaisieInvalide.id = "messageSaisieInvalide";

    if (nomActivite.length == 0 || regexCaracteresInvalides.test(nomActivite)) {
        console.log("   Le nom saisi pour l'activité est invalide: '" + nomActivite + "'");
        messageSaisieInvalide.innerHTML = "Le nom saisi pour l'activité est invalide.";
        zoneResultatCreation.appendChild(messageSaisieInvalide);
        return;
    }

    if (champNomNouveauTypeActivite === null) {
        if (idTypeActiviteChoisi === null) {
            console.log("   Aucun type d'activité n'a été choisi.");
            messageSaisieInvalide.innerHTML = "Aucun type d'activité n'a été selectionné.";
            zoneResultatCreation.appendChild(messageSaisieInvalide);
            return;
        }
    } else {
        if (nomTypeActiviteACreer.length == 0 || 
            regexCaracteresInvalides.test(nomTypeActiviteACreer) ||
            nomTypeActiviteACreer == "null") {
            console.log("   Le nom de type d'activité saisi est invalide: '" + nomTypeActiviteACreer + "'");
            messageSaisieInvalide.innerHTML = "Le nom saisi pour le type d'activité à ajouter est invalide.";
            zoneResultatCreation.appendChild(messageSaisieInvalide);
            return;
        }
    }

    if (dateActivite.length == 0) {
        console.log("   Aucune date n'a été choisie.");
        messageSaisieInvalide.innerHTML = "Aucune date n'a été selectionnée.";
        zoneResultatCreation.appendChild(messageSaisieInvalide);
        return;
    }

    if (communeActivite == null) {
        console.log("   Aucune commune n'a été choisie.");
        messageSaisieInvalide.innerHTML = "Aucune commune n'a été selectionnée.";
        zoneResultatCreation.appendChild(messageSaisieInvalide);
        return;
    } else {
        if (communeActivite.length == 0 || regexCaracteresInvalides.test(communeActivite)) {
            console.log("   Le nom de commune saisi est invalide: '" + communeActivite + "'");
            messageSaisieInvalide.innerHTML = "Le nom saisi pour la commune à ajouter est invalide.";
            zoneResultatCreation.appendChild(messageSaisieInvalide);
            return;
        }
    }
    

    if(regexCaracteresInvalides.test(descriptionActivite)) {
        console.log("   La description d'activité saisie est invalide: '" + descriptionActivite + "'");
        messageSaisieInvalide.innerHTML = 
        "La description saisie possède un caractère invalide parmi: '" 
        + regexCaracteresInvalides 
        + "'";
        zoneResultatCreation.appendChild(messageSaisieInvalide);
        return;
    }

    if (descriptionActivite.length == 0 || /^[ \n\r]+$/.test(descriptionActivite)) {
        descriptionActivite = "*Aucune description*";
    }



    console.log("   Envoi d'une requête au serveur pour créer cette activité:");
    const requeteServeur = 
    "/creation_activite/"  
    + nomActivite + "/" 
    + idTypeActiviteChoisi  + "/" 
    + nomTypeActiviteACreer + "/"
    + identifiantUtilisateur + "/" 
    + dateActivite + "/" 
    + communeActivite + "/" 
    + descriptionActivite;
    console.log("       Requête: " + requeteServeur);


    const reponseServeur = await fetch(requeteServeur);
    const resultatCreation = await reponseServeur.json();
    console.log("       Résultat:");
    console.log(resultatCreation);

    if (resultatCreation.message == "NICKEL") {
        const idActiviteCreee = resultatCreation.idActiviteCreee;
        console.log("   Création d'activité réussie. Son id est " + idActiviteCreee + ".");

        let messageSuccesCreation = document.createElement("label");
        messageSuccesCreation.innerHTML = "Activité créée!\nRésumé de votre création:";

        zoneResultatCreation.appendChild(messageSuccesCreation);


        zoneResultatCreation.appendChild(document.createElement("br"));
        zoneResultatCreation.appendChild(document.createElement("br"));


        console.log("   Envoi d'une requête au serveur pour obtenir les données sur l'activité créée:");
        const requeteServeur = 
        "/activite/" 
        + idActiviteCreee;
        console.log("       Requête: " + requeteServeur);


        const reponseServeur = await fetch(requeteServeur);
        const activite = await reponseServeur.json();
        console.log("       Résultat:");
        console.log(activite);

        let infosActiviteCreee = document.createElement("div");
        infosActiviteCreee.id = "infosActiviteCreee";

        let infoIdActivite = document.createElement("label");
        let infoNomActivite = document.createElement("label");
        let infoTypeActivite = document.createElement("label");
        let infoOrganisateurActivite = document.createElement("label");
        let infoDateActivite = document.createElement("label");
        let infoCommuneActivite = document.createElement("label");
        let descriptionActivite = document.createElement("label");

        infoIdActivite.innerHTML = "ID: " + activite.id;
        infoNomActivite.innerHTML = 'Nom: "' + activite.nom + '"';
        infoTypeActivite.innerHTML = "Type: " + activite.type;
        infoOrganisateurActivite.innerHTML = "Organisateur: " + activite.organisateur;
        infoDateActivite.innerHTML = "Date: " + activite.date_;
        infoCommuneActivite.innerHTML = "Commune: " + activite.commune;
        descriptionActivite.innerHTML = "Description: \n" + activite.description;

        infosActiviteCreee.appendChild(infoIdActivite);

        infosActiviteCreee.appendChild(document.createElement("br"));

        infosActiviteCreee.appendChild(infoNomActivite);

        infosActiviteCreee.appendChild(document.createElement("br"));

        infosActiviteCreee.appendChild(infoTypeActivite);

        infosActiviteCreee.appendChild(document.createElement("br"));

        infosActiviteCreee.appendChild(infoOrganisateurActivite);

        infosActiviteCreee.appendChild(document.createElement("br"));

        infosActiviteCreee.appendChild(infoDateActivite);

        infosActiviteCreee.appendChild(document.createElement("br"));

        infosActiviteCreee.appendChild(infoCommuneActivite);

        infosActiviteCreee.appendChild(document.createElement("br"));

        infosActiviteCreee.appendChild(descriptionActivite);

        zoneResultatCreation.appendChild(infosActiviteCreee);

        console.log("   Données sur l'activité créée affichées dans le DOM.");

    } else {
        console.log("   Création d'activité échouée. Raison: " + idActiviteCreee.erreur);

        let messageEchecCreation = document.createElement("label");
        messageEchecCreation.innerHTML = "Echec de création de l'activité...";

        zoneResultatCreation.appendChild(messageEchecCreation);
    }
}
