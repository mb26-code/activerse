
var identifiantUtilisateur = localStorage.getItem("identifiantUtilisateurActiverse");

if (identifiantUtilisateur === null) {
    console.log("Aucun utilisateur connecté.");
} else {
    console.log("Utilisateur connecté: " + identifiantUtilisateur);
}


var zoneListesTypesActivite = document.getElementById("zoneListesTypesActivite");
var confirmationTypeActiviteChoisi = document.getElementById("confirmationTypeActiviteChoisi");
var nomTypeActiviteChoisi = null;
var idTypeActiviteChoisi = null;

var champDateDebut = document.getElementById("champDateDebut");

var champDateFin = document.getElementById("champDateFin");

var listeCommunes = document.getElementById("listeCommunes");
var communeChoisie = null;


var zoneResultatRecherche = document.getElementById("zoneResultatRecherche");

var resultatRechercheContact = {}

initialisationListeTypesActiviteBasiques();
var ordreMaxSousListeTypesActivite = 0

initialisationListeCommunes();

async function initialisationListeTypesActiviteBasiques() {
    console.log("Initialisation de la liste des types d'activité basiques (d'ordre 0):");
    let listeTypesActivite_0 = document.getElementById("listeTypesActivite_0");

    console.log("   Création et ajout d'une option nulle pour le critère type d'activité...");
    let optionNulleTypeActivite = document.createElement("option");
    optionNulleTypeActivite.innerHTML = "< Aucun >";
    optionNulleTypeActivite.setAttribute("onclick","deselectionnerTypeActivite()");
    listeTypesActivite_0.appendChild(optionNulleTypeActivite);
    console.log("   Option créée et ajoutée.");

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
}

async function initialisationListeCommunes() {
    console.log("Initialisation de la liste des communes des activités:");

    console.log("   Création et ajout d'une option nulle pour le critère commune...");
    let optionNulleCommune = document.createElement("option");
    optionNulleCommune.innerHTML = "< Aucune >";
    optionNulleCommune.setAttribute("onclick","deselectionnerCommune()");
    listeCommunes.appendChild(optionNulleCommune);
    console.log("   Option créée et ajoutée.");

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
}

async function creerSousListeTypesActivite(ordreSousListeParente, idTypeActiviteParent, nomTypeActiviteParent) {
    console.log("Création d'une sous-liste de types d'activité d'ordre " + (ordreSousListeParente + 1) + " pour le type d'activité parent \'" + nomTypeActiviteParent + "\':");
    supprimerSousListesTypesActiviteOrdreSuperieur(ordreSousListeParente);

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

    confirmationTypeActiviteChoisi.innerHTML = nomTypeActivite;
}

function deselectionnerTypeActivite() {
    supprimerSousListesTypesActiviteOrdreSuperieur(0);

    idTypeActiviteChoisi = null;
    console.log("Type d'activité choisi: id=" + idTypeActiviteChoisi);

    confirmationTypeActiviteChoisi.innerHTML = "";
}

function selectionnerCommune(commune) {
    communeChoisie = commune;
    console.log("Commune choisie: '" + communeChoisie + "'");
}

function deselectionnerCommune() {
    communeChoisie = null;
    console.log("Commune choisie: '" + communeChoisie + "'");
}



async function rechercher() {
    console.log("Recherche d'activités:");

    //supprimons les résultats précédents si il y en a
    while (zoneResultatRecherche.firstChild !== null) {
        zoneResultatRecherche.firstChild.remove();
    }

    let dateDebutChoisie = champDateDebut.value;
    let dateFinChoisie = champDateFin.value;
    
    if (dateDebutChoisie == "") { dateDebutChoisie = null; } 
    if (dateFinChoisie == "") { dateFinChoisie = null; } 


    console.log("   Critères:");
    console.log("       ID du type d'activité: " + idTypeActiviteChoisi);
    console.log("       Période:");
    console.log("           Date début: " + dateDebutChoisie);
    console.log("           Date fin: " + dateFinChoisie);
    console.log("       Commune: " + communeChoisie);


    console.log("   Envoi d'une requête au serveur pour obtenir une liste d'activités correspondant à ces critères:");
    const requeteServeur = 
    "/recherche_activites/" 
    + idTypeActiviteChoisi  + "/" 
    + dateDebutChoisie + "/" 
    + dateFinChoisie + "/" 
    + communeChoisie;
    console.log("       Requête: " + requeteServeur);


    const reponseServeur = await fetch(requeteServeur);
    const activites = await reponseServeur.json();
    console.log("       Résultat:");
    console.log(activites);

    resultatRechercheContact = {};

    let labelResultatRecherche = document.createElement("label");
    labelResultatRecherche.innerHTML = "Résultat:";
    zoneResultatRecherche.appendChild(labelResultatRecherche);

    let resultatRecherche;

    if (activites.length == 0) {
        console.log("   Aucune activité trouvée.");
        resultatRecherche = document.createElement("label");
        resultatRecherche.innerHTML = "Aucune activité connue ne correspond à ces critères.";
        zoneResultatRecherche.appendChild(document.createElement("br"));
        zoneResultatRecherche.appendChild(document.createElement("br"));
    } else {
        console.log("   Création d'une liste d'activités résultat...");
        resultatRecherche = document.createElement("ul");
        resultatRecherche.id = "listeResultat";

        let compteur = 0;
        for (let activite of activites) {
            compteur += 1;
            let activiteResultat = document.createElement("li");
            activiteResultat.id = "activiteResultat_" + compteur;

            let infoNomActivite = document.createElement("label");
            let infoTypeActivite = document.createElement("label");
            let infoOrganisateurActivite = document.createElement("label");
            let infoDateActivite = document.createElement("label");
            let infoCommuneActivite = document.createElement("label");
            let descriptionActivite = document.createElement("label");

            let boutonParticipationActivite = document.createElement("button");

            infoNomActivite.innerHTML = '"' + activite.nomActivite + '"';
            infoTypeActivite.innerHTML = "Type: " + activite.type;
            infoOrganisateurActivite.innerHTML = "Organisateur: " + activite.prenomOrganisateur + " " + activite.nomOrganisateur;
            infoDateActivite.innerHTML = "Date: " + activite.date_;
            infoCommuneActivite.innerHTML = "Commune: " + activite.commune;
            descriptionActivite.innerHTML = "Description: \n" + activite.description;

            resultatRechercheContact[activite.id] = [activite.organisateur, activite.telephone];

            boutonParticipationActivite.innerHTML = " Participer ";
            boutonParticipationActivite.setAttribute("onclick", "participer(" + activite.id + ", '" + activiteResultat.id + "');");

            activiteResultat.appendChild(infoNomActivite);

            activiteResultat.innerHTML += "  ";
            activiteResultat.appendChild(boutonParticipationActivite);

            activiteResultat.appendChild(document.createElement("br"));

            activiteResultat.appendChild(infoTypeActivite);

            activiteResultat.appendChild(document.createElement("br"));

            activiteResultat.appendChild(infoOrganisateurActivite);

            activiteResultat.appendChild(document.createElement("br"));

            activiteResultat.appendChild(infoDateActivite);

            activiteResultat.appendChild(document.createElement("br"));

            activiteResultat.appendChild(infoCommuneActivite);

            activiteResultat.appendChild(document.createElement("br"));

            activiteResultat.appendChild(descriptionActivite);


            resultatRecherche.appendChild(activiteResultat);
        }
        console.log("   Liste créée.");

    }
    zoneResultatRecherche.appendChild(resultatRecherche);
    console.log("   Résultat de la recherche ajouté au DOM.");
}



async function participer(idActivite, idActiviteResultat) {
    console.log("Demande de participation à l'activité d'id " + idActivite + ":");
    if (identifiantUtilisateur === null) {
        console.log("   Aucun utilisateur connecté.");

        let messageConnexionRequisePrecedent = document.getElementById("messageConnexionRequise");
        if (messageConnexionRequisePrecedent !== null) {
            messageConnexionRequisePrecedent.remove();
        }

        let messageConnexionRequise = document.createElement("p");
        messageConnexionRequise.id = "messageConnexionRequise";
        messageConnexionRequise.innerHTML = "Pour pouvoir participer à cette activité, il faut ";

        let lienConnexion = document.createElement("a");
        lienConnexion.innerHTML = "se connecter";
        lienConnexion.setAttribute("href", "javascript:void(0);");
        lienConnexion.setAttribute("onclick", "redirectionConnexion();");

        messageConnexionRequise.appendChild(lienConnexion);

        messageConnexionRequise.innerHTML += ".";
        messageConnexionRequise.style.color="red";
        
        console.log("   Affichage d'un message indiquant le besoin de se connecter.");
        document.getElementById(idActiviteResultat).appendChild(messageConnexionRequise);
    } else {
        console.log("    Utilisateur connecté: " + identifiantUtilisateur);

        let mailOrganisateur = resultatRechercheContact[idActivite][0];
        let telephoneOrganisateur = resultatRechercheContact[idActivite][1];

        console.log("   Infos contact organisateur: " + mailOrganisateur + ", " + telephoneOrganisateur);
        
        let infosContactOrganisateurPrecedent = document.getElementById("infosContactOrganisateur");
        if (infosContactOrganisateurPrecedent !== null) {
            infosContactOrganisateurPrecedent.remove();
        }
        
        let infosContactOrganisateur = document.createElement("label");
        infosContactOrganisateur. id = "infosContactOrganisateur";
        infosContactOrganisateur.innerHTML = 
        "Contacter l'organisateur:\n" 
        + mailOrganisateur + "\n  " 
        + telephoneOrganisateur;
        infosContactOrganisateur.style.color="blue";
        
        document.getElementById(idActiviteResultat).appendChild(document.createElement("br"));
        document.getElementById(idActiviteResultat).appendChild(infosContactOrganisateur);
        console.log("   Informations de contact de l'organisateur de l'activité d'id " + idActivite + " affichée sur la page.");
    }
}

function redirectionConnexion() {
    localStorage.setItem("pageRedirectionActiverse", "/activerse/recherche_activites");
    window.location.href = "/activerse/connexion";
}
