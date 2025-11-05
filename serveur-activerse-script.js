var express = require("express");
var fs = require('fs');
const mysql = require("mysql");

//Note: Absolument aucune intelligence artificielle n'a été utilisée pour écrire 
//le code Javascript de ce projet (front-end et back-end) et nous en sommes très fiers.
//
//Enjoy the code!


//démarrage application web
var app = express();

const portEcouteServeur = 8888;
app.listen(portEcouteServeur);

console.log("");
console.log("Serveur Activerse démarré.");
console.log("Ecoute sur le port: " + portEcouteServeur);
console.log("");

//connexion à la BDD MySQL PHPMyAdmin
const nomHostBDD = "mysql.etu.umontpellier.fr";
const nomUtilisateurBDD = "e20240000424";
const mdpBDD = "BDDmySQL";
const nomBDD = "e20240000424";

const bdd = mysql.createConnection({
    host: nomHostBDD,
    user: nomUtilisateurBDD,
    password: mdpBDD,
    database: nomBDD
});
console.log("Tentative de connexion à la BDD...");
console.log("   Host: " + nomHostBDD);
console.log("   Utilisateur: " + nomUtilisateurBDD);
console.log("   MDP: " + mdpBDD);
console.log("   Nom: " + nomBDD);

bdd.connect(erreur => {
    if (erreur) { throw erreur; }
    console.log("Connecté la BDD!");
});

//////définition des endpoints/routes/chemins de l'application web


////endpoints d'accès aux pages web de l'application
////l'utilisateur lambda utilise ça pour naviguer sur le site

app.get("/activerse/acceuil", function(request, response) {
    response.sendFile("activerse-accueil.html", {root: __dirname});
    console.log("\nUn naviguateur client accède à la page d'acceuil.");
});

app.get("/activerse/inscription", function(request, response) {
    response.sendFile("activerse-inscription.html", {root: __dirname});
    console.log("\nUn naviguateur client accède à la page d'inscription.");
});

app.get("/activerse/connexion", function(request, response) {
    response.sendFile("activerse-connexion.html", {root: __dirname});
    console.log("\nUn naviguateur client accède à la page de connexion.");
});

app.get("/activerse/recherche_activites", function(request, response) {
    response.sendFile("activerse-recherche_activites.html", {root: __dirname});
    console.log("\nUn naviguateur client accède à la page de recherche d'activités.");
});

app.get("/activerse/creation_activite", function(request, response) {
    response.sendFile("activerse-creation_activite.html", {root: __dirname});
    console.log("\nUn naviguateur client accède à la page de création d'activité.");
});

////endpoints de fonctionnement de l'application
////les naviguateurs clients utilisent ces endpoints pour interagir avec le serveur 
////qui implémente les différentes fonctionnalités de l'application.
////l'utilisateur lambda n'est pas sensé les utiliser directement, mais bon, 
////ici ils le peuvent si ils tapent la bonne URL dans leur naviguateur, ce qui 
////évidemment pose des gros problèmes de sécurité, mais étant donné que ceci est un 
////premier projet web, on ne s'en soucie pas.

//endpoint d'obtention de fichiers quelconques (scripts, images, ...)
app.get("/fichier/:nom_fichier", function(request, response) {
    response.sendFile(request.params.nom_fichier, {root: __dirname});
    console.log("\nFichier '" + request.params.nom_fichier + "' envoyé à un naviguateur client.");
});

//endpoints requêtes SQL basiques, juste pour visualiser des informations de la BDD

app.get("/utilisateurs", (request, response) => {
    console.log("\nEnvoi de la liste des utilisateurs à un naviguateur client:");

    let requeteInfosUtilisateurs = 
    "SELECT mail,prenom,nom,telephone FROM UTILISATEURS;";
    console.log("   Requête à la BDD: " + requeteInfosUtilisateurs);

    bdd.query(requeteInfosUtilisateurs, (erreur, resultatInfosUtilisateurs) => {
        if (erreur) { throw erreur; }
        console.log("   Résultat:");
        console.log(resultatInfosUtilisateurs);

        response.json(resultatInfosUtilisateurs);
    });
});

app.get("/activites", (request, response) => {
    console.log("\nEnvoi de la liste des activités à un naviguateur client:");

    let requeteInfosActivites = 
    "SELECT * FROM ACTIVITES;";
    console.log("   Requête à la BDD: " + requeteInfosActivites);

    bdd.query(requeteInfosActivites, (erreur, resultatInfosActivites) => {
        if (erreur) { throw erreur; }
        console.log("   Résultat:");
        console.log(resultatInfosActivites);

        response.json(resultatInfosActivites);
    });
});

app.get("/types_activite", (request, response) => {
    console.log("\nEnvoi de la liste des types d'activité à un naviguateur client:");

    let requeteInfosTypesActivite = 
    "SELECT * FROM TYPES_ACTIVITE;";
    console.log("   Requête à la BDD: " + requeteInfosTypesActivite);

    bdd.query(requeteInfosTypesActivite, (erreur, resultatInfosTypesActivite) => {
        if (erreur) { throw erreur; }
        console.log("   Résultat:");
        console.log(resultatInfosTypesActivite);

        response.json(resultatInfosTypesActivite);
    });
});


//endpoints requêtes SQL spécifiques

app.get("/types_activite_basiques", (request, response) => {
    console.log("\nEnvoi de la liste des types d'activité basiques à un naviguateur client:");

    let requeteInfosTypesActiviteBasiques = 
    "SELECT * FROM TYPES_ACTIVITE WHERE idParent IS NULL;";
    console.log("   Requête à la BDD: " + requeteInfosTypesActiviteBasiques);

    bdd.query(requeteInfosTypesActiviteBasiques, (erreur, resultatInfosTypesActiviteBasiques) => {
        if (erreur) { throw erreur; }
        console.log("   Résultat:");
        console.log(resultatInfosTypesActiviteBasiques);

        response.json(resultatInfosTypesActiviteBasiques);
    });
});

app.get("/sous_types_activite/:idTypeActiviteParent", (request, response) => {
    const idTypeActiviteParent = request.params.idTypeActiviteParent;
    console.log("\nEnvoi de la liste des sous-types du type d'activité d'id " + idTypeActiviteParent + " à un naviguateur client:");
    
    let requeteInfosSousTypesActivite = 
    "SELECT * FROM TYPES_ACTIVITE WHERE idParent=" + idTypeActiviteParent + ";";
    console.log("   Requête à la BDD: " + requeteInfosSousTypesActivite);

    bdd.query(requeteInfosSousTypesActivite, (erreur, resultatInfosSousTypesActivite) => {
        if (erreur) { throw erreur; }
        console.log("   Résultat:");
        console.log(resultatInfosSousTypesActivite);

        response.json(resultatInfosSousTypesActivite);
    });
});

app.get("/activites/communes", (request, response) => {
    console.log("\nEnvoi de la liste des communes à un naviguateur client:");

    let requeteCommunes = 
    "SELECT DISTINCT commune FROM ACTIVITES;";
    console.log("   Requête à la BDD: " + requeteCommunes);

    bdd.query(requeteCommunes, (erreur, resultatCommunes) => {
        if (erreur) { throw erreur; }
        console.log("   Résultat:");
        console.log(resultatCommunes);

        response.json(resultatCommunes);
    });
});

app.get("/activite/:id", (request, response) => {
    const id = request.params.id;
    console.log("\nEnvoi des données sur l'activité d'id " + id + " à un naviguateur client:");

    let requeteInfosActivite = 
    "SELECT ACTIVITES.id, ACTIVITES.organisateur, " 
    + "ACTIVITES.nom, TYPES_ACTIVITE.nom AS type, " 
    + "ACTIVITES.commune, ACTIVITES.date_, ACTIVITES.description " 
    + "FROM (ACTIVITES JOIN TYPES_ACTIVITE ON ACTIVITES.idType=TYPES_ACTIVITE.id)" 
    + "WHERE ACTIVITES.id=" + id + ";";
    console.log("   Requête à la BDD: " + requeteInfosActivite);

    bdd.query(requeteInfosActivite, (erreur, resultatInfosActivite) => {
        if (erreur) { throw erreur; }
        console.log("   Résultat:");
        console.log(resultatInfosActivite);

        response.json(resultatInfosActivite[0]);
    });
});


app.get('/tentative_connexion/:mail/:mdp', function(request, response) {
    console.log("\nDemande de connexion d'utilisateur d'un naviguateur client:");
    const mail = request.params.mail.toLowerCase();
    const mdp = request.params.mdp;
    console.log("   Mail: " + mail);
    console.log("   MDP: " + mdp);

    let requeteConnexion = 
    "SELECT 1 FROM UTILISATEURS WHERE mail='" 
    + mail.replace(/'/, "\\'") 
    + "' AND mdp='" 
    + mdp.replace(/'/, "\\'") 
    + "';";
    console.log("   Requête à la BDD: " + requeteConnexion);

    bdd.query(requeteConnexion, (erreur, resultatConnexion) => {
        if (erreur) { throw erreur; }
        console.log("   Résultat:");
        console.log(resultatConnexion);

        response.json(resultatConnexion);
    });
});


////endpoints très très techniques, il se passe beaucoup de choses là...

//endpoint de recherche d'activités
app.get("/recherche_activites/:idType/:dateDebut/:dateFin/:commune", function(request, response) {
    console.log("\nRecherche d'activités d'un naviguateur client:");
    const idType = request.params.idType;
    const dateDebut = request.params.dateDebut;
    const dateFin = request.params.dateFin;
    const commune = request.params.commune.toUpperCase();

    console.log("   Critères:");
    console.log("       ID du type d'activité: " + idType);
    console.log("       Date de début: " + dateDebut);
    console.log("       Date de fin: " + dateFin);
    console.log("       Commune: " + commune);

    let requeteRecherche = 
    "SELECT ACTIVITES.id, ACTIVITES.organisateur, UTILISATEURS.telephone, " 
    + "ACTIVITES.nom AS nomActivite, TYPES_ACTIVITE.nom AS type, UTILISATEURS.prenom AS prenomOrganisateur, " 
    + "UTILISATEURS.nom AS nomOrganisateur, ACTIVITES.commune, ACTIVITES.date_, ACTIVITES.description " 
    + "FROM (ACTIVITES JOIN TYPES_ACTIVITE ON ACTIVITES.idType=TYPES_ACTIVITE.id) " 
    + " JOIN UTILISATEURS ON UTILISATEURS.mail=ACTIVITES.organisateur";

    let conditionType = null;
    let conditionDateDebut = null;
    let conditionDateFin = null;
    let conditionCommune = null;
    let nombreConditionsRequete = 0;

    if (idType != "null") {
        conditionType = "idType = " + idType;
        nombreConditionsRequete += 1;
    }
    
    if (dateDebut != "null") {
        conditionDateDebut = "date_ >= '" + dateDebut + "'";
        nombreConditionsRequete += 1;
    }
    if (dateFin != "null") {
        conditionDateFin = "date_ <= '" + dateFin + "'";
        nombreConditionsRequete += 1;
    }

    if (commune != "NULL") {
        conditionCommune = "commune = '" + commune.replace(/'/, "\\'") + "'";
        nombreConditionsRequete += 1;
    }

    let conditions = [conditionType, conditionDateDebut, conditionDateFin, conditionCommune];
    //ici nombreConditionsRequete est égale au nombre de condtions non-nulles dans cette liste
    if (nombreConditionsRequete > 0) {
        requeteRecherche += " WHERE"
        for (let condition of conditions) {
            if (condition !== null) {
                requeteRecherche += " " + condition;
                nombreConditionsRequete -= 1;
                if (nombreConditionsRequete > 0) {
                    requeteRecherche += " AND";
                }
            }
        }
    }

    requeteRecherche += ";";
    console.log("   Requête à la BDD: " + requeteRecherche);

    bdd.query(requeteRecherche, (erreur, resultatRecherche) => {
        if (erreur) { throw erreur; }
        console.log("   Résultat:");
        console.log(resultatRecherche);

        response.json(resultatRecherche);
    });
});

//Lorsque j'ai commencé à implémenter la création d'activité, j'ai fait face à un
//ENORME problème:
//La création d'activité, dans le cas où il faut créer un nouveau type d'activité 
//pour celle-ci, requiert de faire plusieurs requetes à la BDD dans un même endpoint, l'une 
//après l'autre(une requete pour ajouter le type, puis, une fois qu'il est ajouté, une deuxième
//pour ajouter l'activité qui est de ce type), or, étant donné que la méthode 'query(...)' 
//du module mysql est TRES lente à renvoyer un resultat ET que l'exécution du code 
//(Javascript étant un langage asynchrone) n'attendait pas que cette méthode ai renvoyé un 
//résultat pour passer aux instructions qui suivent l'appel à cette méthode, alors il y avait 
//des erreurs qui se produisaient.
//J'ai essayé plien de choses pour tenter de régler ce problème:
//"comment attendre que la BDD renvoit un résultat avant de passer aux lignes suivantes?"
//
//Pendant quelques heures, j'ai maudit les créateurs du module 'mysql' qui auraient pu faire 
//en sorte que le résultat soit bien renvoyé avant que Javascript ne poursuive l'exécution...
//J'ai essayé de mettre le mot clé 'await' devant l'appel à 'query(...)': ça ne changeait rien.
//J'ai trouvé moultes solutions sur StackOverflow qui étaient sensées fonctionner mais qui soit 
//ne changeaient rien, soit aggravaient les choses avec plus d'erreurs soit utilisaient des 
//modules ou bibiothèques supplémentaires.
//Et puis, après des heures de recherche en tapant une bonne combinaison de mots clés dans la 
//barre de recherche Firefox, j'ai trouvé comment faire grâce à une réponse StackOverflow 
//de l'utilisateur "jinseok.oh"* et j'ai pu mettre au point cette fonction très utile qui utilise 
//la notion de 'Promise' permettant de s'assurer du renvoi d'un résultat avec le mot clé 
//'await' devant l'appel à cette fonction.
//*(https://stackoverflow.com/questions/70105372/wait-for-mysql-to-finish-queries-in-a-for-loop-before-finishing-a-function-in-no)
//Magnifique.
function resultatPromisBDD(requete, decalageLog, annonceLog){
    console.log(decalageLog + annonceLog);
    console.log(decalageLog + "   Requête à la BDD: " + requete);

    const resultatPromis = new Promise((resolve, reject) => {
        bdd.query(requete, function(erreur, resultat) {
            if (erreur) { reject(erreur); }

            const resultatJSON = JSON.parse(JSON.stringify(resultat));
            console.log(decalageLog + "   Résultat:");
            console.log(resultatJSON);
            resolve(resultatJSON);
        });
    });
    return resultatPromis;
}
//Merci

//endpoint de création d'activité
app.get('/creation_activite/:nom/:idType/:nomTypeACreer/:organisateur/:date/:commune/:description', async function(request, response) {
    console.log("\nCréation d'activité d'un naviguateur client:");
    
    const nom = request.params.nom;
    let idType = request.params.idType;
    const nomTypeACreer = request.params.nomTypeACreer.toUpperCase();
    const organisateur = request.params.organisateur.toLowerCase();
    const date = request.params.date;
    const commune = request.params.commune.toUpperCase();
    const description = request.params.description;
    

    if (nomTypeACreer != "NULL") {
        let idTypeParent = idType;
        console.log("   Création d'un nouveau sous-type d'activité pour le type d'activité d'id " + idTypeParent + ":");

        let requeteMaxIdTypeActivite = 
        "SELECT max(id) AS maxId FROM TYPES_ACTIVITE;";
        let resultatMaxIdTypeActivite = 
        await resultatPromisBDD(requeteMaxIdTypeActivite, "       ", 
            "Envoi d'une requête à la BDD pour obtenir l'ID de type d'activité maximum:");
        let idTypeACreer = resultatMaxIdTypeActivite[0].maxId + 1;

        let requeteAjoutTypeActivite = 
        "INSERT INTO TYPES_ACTIVITE VALUES (" 
        + idTypeACreer + ", " 
        + "'" + nomTypeACreer.replace(/'/, "\\'") + "', " 
        + idTypeParent + ");";

        let resultatAjoutTypeActivite = await resultatPromisBDD(requeteAjoutTypeActivite, "       ", 
            "Envoi d'une requête à la BDD pour ajouter le type d'activité concerné:");
        
        //a priori, il a été créé, il n'y a donc rien à vérifier

        console.log("   Type d'activité '" + nomTypeACreer + "' d'id " + idTypeACreer + " créé.");
        idType = idTypeACreer;
    }

    console.log("");

    let requeteMaxIdActivite = 
    "SELECT max(id) AS maxId FROM ACTIVITES;";
    let resultatMaxIdActivite = await resultatPromisBDD(requeteMaxIdActivite, "   ", 
        "Envoi d'une requête à la BDD pour obtenir l'ID d'activité maximum:");
    let id = resultatMaxIdActivite[0].maxId + 1;

    console.log("   Informations de l'activité à créer:");
    console.log("       ID: " + id);
    console.log("       Nom: '" + nom + "'");
    console.log("       ID du type d'activité: " + idType);
    console.log("       Organisateur: '" + organisateur + "'");
    console.log("       Date: '" + date + "'");
    console.log("       Commune: '" + commune + "'");
    console.log("       Description: '" + description + "'");
     
    let requeteAjoutActivite = 
    "INSERT INTO ACTIVITES VALUES (" 
    + id + ", '" 
    + nom.replace(/'/, "\\'") + "', " 
    + idType + ", '" 
    + organisateur.replace(/'/, "\\'") + "', '" 
    + date + "', '" 
    + commune.replace(/'/, "\\'") + "', '" 
    + description.replace(/'/, "\\'")  + "'";

    requeteAjoutActivite += ");";
    console.log("   Requête à la BDD: " + requeteAjoutActivite);

    bdd.query(requeteAjoutActivite, (erreur, resultatAjoutActivite) => {
        if (erreur) { 
            console.log("   Résultat: Insertion échouée... :(");
            console.log("       " + erreur);

            console.log("   Envoi d'une réponse négative au naviguateur.");
            response.json({ "message" : "OUPS", "erreur" : "" + erreur });
            throw erreur; 
        } else {
            console.log("   Résultat: Insertion réussie!");
            console.log(resultatAjoutActivite);

            console.log("   Envoi d'une réponse positive au naviguateur.");
            response.json({ "message" : "NICKEL", "idActiviteCreee" : id });
        }
    });
});

app.get('/tentative_inscription/:mail/:mdp/:prenom/:nom/:telephone', async function(request, response) {
    console.log("\nDemande d'inscription d'utilisateur d'un naviguateur client:");
    const mail = request.params.mail.toLowerCase();
    const mdp = request.params.mdp;
    const prenom = request.params.prenom.toUpperCase();
    const nom = request.params.nom.toUpperCase();
    const telephone = request.params.telephone;

    let telephoneRenseigne = true;
    if (telephone == "null") {
        telephoneRenseigne = false;
    };
    
    console.log("   Mail: " + mail);
    console.log("   MDP: " + mdp);
    console.log("   Prénom: " + prenom);
    console.log("   Nom: " + nom);
    console.log("   Téléphone: " + telephone);

    let requeteExistenceUtilisateur = 
    "SELECT 1 FROM UTILISATEURS WHERE mail='" + mail.replace(/'/, "\\'") + "';";

    const resultatExistenceUtilisateur = await resultatPromisBDD(requeteExistenceUtilisateur, "   ", 
        "Envoi d'une requête à la BDD pour savoir si il existe déjà un tel utilisateur:");

    if (resultatExistenceUtilisateur.length > 0) {
        console.log("   Un tel utilisateur existe déjà.");

        console.log("   Envoi d'une réponse négative au naviguateur.");
        response.json({ "message" : "DEJA" });
    } else {
        console.log("   Un tel utilisateur n'existe pas encore.");

        let requeteAjoutUtilisateur =
        "INSERT INTO UTILISATEURS VALUES ('" 
        + mail.replace(/'/, "\\'") + "', '" 
        + mdp.replace(/'/, "\\'") + "', '" 
        + prenom.replace(/'/, "\\'") + "', '" 
        + nom.replace(/'/, "\\'") + "', ";

        let delimiteurTelephoneRequete = "";
        if (telephoneRenseigne) {
            delimiteurTelephoneRequete = "'";
        }

        requeteAjoutUtilisateur +=
        delimiteurTelephoneRequete 
        + telephone.replace(/'/, "\\'") 
        + delimiteurTelephoneRequete;

        requeteAjoutUtilisateur += ");";

        let resultatAjoutUtilisateur = await resultatPromisBDD(requeteAjoutUtilisateur, "   ",
            "Ajout de l'utilisateur concerné:");

        console.log("   Envoi d'une réponse positive au naviguateur.");
        response.json({ "message" : "OK" });
    }
});
