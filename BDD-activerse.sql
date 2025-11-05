USE e20240000424;

DROP TABLE IF EXISTS ACTIVITES;
DROP TABLE IF EXISTS TYPES_ACTIVITE;
DROP TABLE IF EXISTS UTILISATEURS;

--Note: Afin de normaliser un minimum les valeurs stockées dans la BDD, notre application web y ajoutera:
--des adresses mail en minuscules.
--des prénoms, noms de famille, noms de villes et types d'activité en majuscules.

CREATE TABLE UTILISATEURS(
  mail varchar(50) PRIMARY KEY,
  mdp varchar(50) NOT NULL,
  prenom varchar(30) NOT NULL,
  nom varchar(30) NOT NULL,
  telephone varchar(15)
);


INSERT INTO UTILISATEURS VALUES
('julien.grangaud@gmail.com', 'chat+0', 'JULIEN', 'GRANGAUD', '33624875961'),
('margot.grangaud@gmail.com', 'poisson=5', 'MARGOT', 'GRANGAUD', '33615479625'),
('richard.grangaud@gmail.com', 'requin12', 'RICHARD', 'GRANGAUD', '33665989914'),
('elizabeth.grangaud@gmail.com', 'mot_de_passe100', 'ELIZABETH', 'GRANGAUD', '33624571658'),
('julie.norbert@wanadoo.fr', 'tartiflette75', 'JULIE', 'NORBERT', '33748756214'),
('olivier.girard@wanadoo.fr', 'aquarium#W0W', 'OLIVIER', 'GIRARD', '33749271568'),
('ana.montagnier@gmail.com', 'xxEPIC_PASSWORDxx', 'ANA', 'MONTAGNIER', '33758479651'),
('cecile.delapluie@orange.fr', 'em!leZ0la', 'CECILE', 'DELAPLUIE', '33757486922');




CREATE TABLE TYPES_ACTIVITE(
    id int PRIMARY KEY,
    nom varchar(42) NOT NULL,
    idParent int
);
ALTER TABLE TYPES_ACTIVITE ADD CONSTRAINT idParent_fk FOREIGN KEY (idParent) REFERENCES TYPES_ACTIVITE(id);


INSERT INTO TYPES_ACTIVITE VALUES (0,'SPORT', null);
  INSERT INTO TYPES_ACTIVITE VALUES (1,'RANDONNEE', 0);
  INSERT INTO TYPES_ACTIVITE VALUES (2,'YOGA', 0);
  INSERT INTO TYPES_ACTIVITE VALUES (3,'DANSE', 0);
  INSERT INTO TYPES_ACTIVITE VALUES (4,'ESCALADE', 0);
  INSERT INTO TYPES_ACTIVITE VALUES (5,'FOOTBALL', 0);
  INSERT INTO TYPES_ACTIVITE VALUES (6,'BASKETBALL', 0);

INSERT INTO TYPES_ACTIVITE VALUES (7,'ART', null);
  INSERT INTO TYPES_ACTIVITE VALUES (8,'DESSIN', 7);
  INSERT INTO TYPES_ACTIVITE VALUES (9,'LITTERATURE', 7);
  INSERT INTO TYPES_ACTIVITE VALUES (10,'CINEMA', 7);
  INSERT INTO TYPES_ACTIVITE VALUES (11,'MUSIQUE', 7);
    INSERT INTO TYPES_ACTIVITE VALUES (12,'CHANT', 11);
    INSERT INTO TYPES_ACTIVITE VALUES (13,'GUITARE', 11);
    INSERT INTO TYPES_ACTIVITE VALUES (14,'FLUTE', 11);
    INSERT INTO TYPES_ACTIVITE VALUES (15,'CONTREBASSE', 11);

INSERT INTO TYPES_ACTIVITE VALUES (16,'JEUX', null);
  INSERT INTO TYPES_ACTIVITE VALUES (17,'ESCAPE GAME', 16);
  INSERT INTO TYPES_ACTIVITE VALUES (18,'JEUX DE SOCIETE', 16);
    INSERT INTO TYPES_ACTIVITE VALUES (19,'JEUX DE CARTES', 18);
      INSERT INTO TYPES_ACTIVITE VALUES (20,'POKER', 19);
      INSERT INTO TYPES_ACTIVITE VALUES (21,'BELOTTE', 19);
      INSERT INTO TYPES_ACTIVITE VALUES (22,'UNO', 19);
    INSERT INTO TYPES_ACTIVITE VALUES (23,'TRIVIA', 18);
  INSERT INTO TYPES_ACTIVITE VALUES (24,'JEUX VIDEO', 16);
    INSERT INTO TYPES_ACTIVITE VALUES (25,'COD', 24);
    INSERT INTO TYPES_ACTIVITE VALUES (26,'PACMAN', 24);
    INSERT INTO TYPES_ACTIVITE VALUES (27,'RESIDENT EVIL', 24);
    INSERT INTO TYPES_ACTIVITE VALUES (28,'MARIOKART', 24);




CREATE TABLE ACTIVITES(
  id int PRIMARY KEY,
  nom varchar(100) NOT NULL,
  idType int NOT NULL,
  organisateur varchar(50) NOT NULL,
  date_ date NOT NULL,
  commune varchar(50) NOT NULL,
  description varchar(1000)
);
ALTER TABLE ACTIVITES ADD CONSTRAINT idType_fk FOREIGN KEY (idType) REFERENCES TYPES_ACTIVITE(id);
ALTER TABLE ACTIVITES ADD CONSTRAINT organisateur_fk FOREIGN KEY (organisateur) REFERENCES UTILISATEURS(mail);


INSERT INTO ACTIVITES VALUES 
(0, 'Randonée avec Olivier' , 10, 'olivier.girard@wanadoo.fr','2023-12-05', 'MARSEILLE', '3h de plaisir en montagne.'),
(1, 'Course a pied contre Richard', 0, 'richard.grangaud@gmail.com', '2023-12-10', 'RENNES', 'Courir 1 km.'),
(2, 'Vélo avec Cécile', 0, 'cecile.delapluie@orange.fr', '2023-12-16', 'LYON', 'Faire du vélo dans le parc.'),
(3, 'Escalade', 0, 'julien.grangaud@gmail.com', '2024-01-02', 'RENNES', 'Escalader un mur de 10m.'),
(4, 'Séance de yoga en plein air', 2, 'ana.montagnier@gmail.com', '2023-12-20', 'MONTPELLIER', 'Séance relaxante au parc.'),
(5, 'Partie de football entre amis', 5, 'richard.grangaud@gmail.com', '2023-12-22', 'PARIS', 'Match amical au stade municipal.'),
(6, 'Atelier de dessin pour débutants', 8, 'julie.norbert@wanadoo.fr', '2023-12-28', 'TOULOUSE', 'Apprendre les bases du dessin.'),
(7, 'Soirée trivia sur la littérature', 23, 'margot.grangaud@gmail.com', '2024-01-05', 'BORDEAUX', 'Quizz sur les classiques de la littérature.'),
(8, 'Tournoi de jeux vidéo - Pacman', 26, 'olivier.girard@wanadoo.fr', '2024-01-08', 'LILLE', 'Compétition amicale sur Pacman.'),
(9, 'Concert amateur de guitare', 13, 'elizabeth.grangaud@gmail.com', '2024-01-12', 'NANTES', 'Jouez et écoutez des morceaux populaires.'),
(10, 'Découverte de la flûte', 14, 'cecile.delapluie@orange.fr', '2024-01-15', 'NICE', 'Initiation à la flûte traversière.'),
(11, 'Belote entre voisins', 21, 'ana.montagnier@gmail.com', '2024-01-20', 'GRENOBLE', 'Soirée conviviale autour d\'une partie de belotte.'),
(12, 'Escalade avancée', 4, 'julien.grangaud@gmail.com', '2024-01-25', 'MARSEILLE', 'Montée de parois rocheuses difficiles.'),
(13, 'Escape Game - Mystère du château', 17, 'julie.norbert@wanadoo.fr', '2024-01-30', 'STRASBOURG', 'Plongez dans une énigme captivante.');

