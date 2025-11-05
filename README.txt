
Projet de développement web réalisé dans le cadre de l'UE HAI726I - "Technologies du Web"
Etablissement: Faculté de Sciences de Montpellier
Enseignant responsable de l'UE: Pierre Pompidor (pompidor@lirmm.fr)

Binôme n°7 d'étudiants en M1 "Intégrations de Compétences" (ICo):
[	Oscar JIMENEZ FLORES e20130626;
	Mehdi BAKHTAR e22400648	]
Démonstration du projet prévue pour le: 17/12/2024 à 10h15 en salle TD36.202 (campus Triolet)

Détails sur le projet {
Nom de l'application web: "Activerse" (Activité + Universe, très inventif...)
Langage de programmation utilisé pour l'interactivité et le contenu dynamique des pages web: JavaScript
Système de Gestion de Base de Données (SGBD) utilisé: MySQL (via phpMyAdmin Etudiants)
Note:
Etant donné que cette application web utilise une base de données via phpMyAdmin Etudiants,
elle ne fonctionnera pas du tout si le serveur qui héberge l'application n'est pas une machine
faisant partie de l'écosystème informatique de la faculté de sciences de Montpellier (pour faire
simple, elle n'est que testable sur les postes fixes des salles informatiques des bâtiments de
l'université, même les ordinateurs de la BU Triolet n'ont pas les autorisations nécessaires)
}

Comme le sujet le voulait, cette petite application web multi-pages reliée à une base de données 
permet à des utilisateurs de se connecter à une compte Activerse, de créer un compte, et surtout 
de créer des activités selon leurs préférences, et d'en rechercher selon leurs critères.

L'aspect le plus difficile à implémenter a sans doute été la notion de type d'activité de différents 
niveaux et nous avons réussi à trouver une manière assez astucieuse de la faire fonctionner.

En dehors de ça, l'application est assez classique avec quand même une particularité:
Toutes les interactions ayant lieu entre les naviguateurs clients et le serveur Express se font 
via des endpoints car c'est essentiellement la manière de faire que nous avons vu en cours avec JS et 
c'était pratique lors du développement de l'application de pouvoir tester nos requêtes au serveur en les
entrant simplement dans la barre d'adresse du naviguateur.

Parlons "sécurité":
Il y a un minimum de contrôle de saisie utilisateur intégré à cette application mais nous sommes bien 
conscients que cette application est loin d'être idéalement sécurisée.
Quelqu'un d'assez habile purrait très facilement utiliser les différentes endpoints pour agir
malicieusement notamment par SQL injection, etc.
Autres failles de sécurité:
-les mots de passe sont stockés en dur dans la base de données, au lieu d'être hashés/cryptés (très dangereux)
-l'endpoint de tentative de connexion peut être utilisé de manière programmative pour deviner très rapidement 
le mot de passe d'un utilisateur par attaque brute force car le serveur renvoie directement une réponse et ne 
bloque pas plusieurs tentatives de connexions du même utilisateur séparées par un délai très court, il aurait été préférable qu'il attende 3 secondes avant de d'envoyer une réponse à 1 requête à la fois.

Bref, il y a plein de failles de sécurité que nous avons remarqué lors du développement mais nous avons préféré ne 
pas y porter attention pour se concentrer seulement sur les fonctionnalités indiquées dans le sujet.

///////////////////////
Dans ce dossier vous trouverez 2 versions de l'application:
-Une version purement fonctionelle et très très peu esthétique
-Une version finale fonctionelle embellie par l'oeuvre de CSS

Les deux fonctionnent exactement de la même manière, les scripts naviguateurs et serveurs y sont identiques.

Pour lancer l'application et interagir avec celle-ci: 
-Ouvrir un terminal dans le répertoire de la version de votre choix (là où se trouvent tous les HTML, JS, ...)
-exécuter la commande bash suivante: "node serveur-activerse-script.js"
-attendez quelques secondes que le terminal vous confirme le démarrage du serveur qui héberge l'application
-en utilisant un naviguateur web (nous avons utilisé uniquement Firefox durant le développement, mais n'importe
lequel fera l'affaire), entrer dans la barre d'adresse:
"localhost:[portEcouteServeur]/activerse/acceuil"
où [portEcouteServeur] est le numéro du port d'écoute du serveur 
(8888 si il n'a pas été manuellement changé dans le script du serveur)

Vous pouvez maintenant interagir avec l'application, il y a des boutons pour accéder aux autres pages
de l'application depuis l'acceuil.

Si vous avez besoin de retourner à l'acceuil depuis une autre page (il n'y a pas de bouton de retour...), 
utilisez les flèches du naviguateur pour revenir à la page précédente puis actualiser-la.
Il y a des pages auxquelles on ne peut que accéder si l'on est connecté, et d'autres auxquelles on ne peut 
que accéder si l'on est déconnecté.
A tout moment, ouvrez les outils de développement pour voir ce que fait votre naviguateur selon vos actions sur
la page: quasiment tout est log dans la console :) (encore une faille de sécurité ça, on sait...)

Voilà, vous savez tout!


Et bonnes fêtes évidemment!
