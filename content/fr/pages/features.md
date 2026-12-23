---
title: "Fonctionnalités"
description: "Découvrez les fonctionnalités déjà développées dans Dying Star : système stellaire à l'échelle 1:1, atmosphère physique, personnage, véhicules, minage, interface et outillage du MMO spatial."
keywords:
  - "Dying Star"
  - "DyingStar"
  - "fonctionnalités"
  - "MMO spatial"
  - "système stellaire"
  - "atmosphère"
  - "véhicules"
  - "minage"
  - "Godot"
  - "open source"
---

## Système stellaire

![Carte stellaire affichant les orbites du système|sm](/assets/images/features/star-map-system.png)
![Planète sur la carte stellaire avec ses points d'intérêt|sm](/assets/images/features/star-map-pois.png)
![Routes, rails, ponts et tunnels sur la carte stellaire|sm](/assets/images/features/star-map-roads.png)

- Orbites des 8 planètes et de leurs 10 lunes (lois de Kepler réelles)
- Rotation propre de chaque corps sur son axe
- Taille du système à l'échelle 1:1
- Heure locale du corps sur lequel on se tient
- Carte stellaire permettant d'afficher les orbites, les faces jour/nuit, les distances, notre position, les POI, les routes, les rails, les ponts et les tunnels
- Lecture de l'altitude, de la longitude et de la latitude au HUD
- Outil de vol libre EVA pour inspecter les corps (debug)

![Surface d'une planète avec des structures au sol|md](/assets/images/features/planet-surface.png)

## Planet Tech

- Canyons

![Canyon à la surface d'une planète|md](/assets/images/features/planet-canyon.jpg)

- Volcans et coulées de lave

![Volcan et coulée de lave|md](/assets/images/features/planet-volcano.jpg)

- Montagnes

![Relief montagneux à l'horizon|half](/assets/images/features/planet-mountains.jpg)
![Camion au pied des montagnes|half](/assets/images/features/planet-mountains-road.png)

- Routes, ponts et tunnels générés automatiquement
- Météo planétaire : vent, tempêtes et murs de poussière, orages, tourbillons

![Un front de tempête de poussière|half](/assets/images/project/dust-storm-wall.jpg)
![Un orage de poussière et sa foudre|half](/assets/images/project/dust-storm-lightning.jpg)

## Villages et intérieurs

- Villages miniers ARES posés sur le terrain

![Un village minier vu du ciel|md](/assets/images/features/village-aerial.jpg)

- Maisons-conteneurs où l'on entre et se déplace

![Les maisons-conteneurs d'un village|half](/assets/images/features/village-homes.jpg)
![L'intérieur d'une maison-conteneur|half](/assets/images/features/interior-container-home.jpg)

## Atmosphère, ciel et lumière

- Modèle de diffusion atmosphérique physique (Rayleigh + Mie), du sol à l'orbite
- Profils atmosphériques dérivés pour chaque corps à partir des données du système

![Lever d'étoile vu depuis le sol|sm](/assets/images/features/atmosphere-sunrise.png)
![Ciel de jour vu depuis le sol|sm](/assets/images/features/atmosphere-day.png)
![Ciel au crépuscule vu depuis le sol|sm](/assets/images/features/atmosphere-dusk.png)

- Éclairage par la vraie étoile du système (irradiance et diamètre apparent physiques)
- Lumière des lunes avec phase, élévation et extinction
- Terminateur jour/nuit

![Atmosphère d'une planète vue depuis l'orbite|md](/assets/images/features/planet-from-orbit.jpg)

## Station orbitale

![Station orbitale au-dessus d'une planète|md](/assets/images/features/orbital-station.png)

## Textures, matériaux et VFX

- Frange de contact : les objets posés ne flottent plus au-dessus du sol

![Frange de contact entre un mur et le sol|md](/assets/images/features/ground-contact.png)

- Bibliothèque de matériaux PBR partagée avec un plugin Blender

![Bibliothèque de matériaux PBR dans Blender|md](/assets/images/features/blender-pbr-library.png)

## Personnage

- Système d'animation réseau complet
- Marche directionnelle dans 8 directions
- Franchissement : marche, vault, escalade de 1 m et 2 m
- Head-look : l'avatar tourne la tête vers ce qu'on vise
- Roue d'emotes
- Rotation d'un objet porté à la molette ou librement sur tous les axes
- Sons de pas par famille de surface, lue dans le matériau
- EVA
- Créateur de personnage

![Le créateur de personnage|md](/assets/images/features/character-creator.jpg)

## Véhicules

- Framework de véhicules générique et paramétrable dans l'éditeur
- Camion MVP jouable

![Camion MVP avec sa benne|md](/assets/images/features/mvp-truck.png)

- Support des modèles 3D réels : roues, volant, portières, poignées
- Sièges multiples, occupation répliquée, conduite et passagers
- Benne fonctionnelle : chargement, pesée réelle, surcharge
- Tableau de bord en écran 3D : vitesse, régime et charge en direct
- Rétroviseurs et caméra de recul
- Moteurs T1 physicalisés : les performances sont dérivées des moteurs installés

![Un camion et son module moteur T1|md](/assets/images/features/truck-engine-t1.jpg)

- Dégâts et déformation : la carrosserie s'enfonce et s'abîme au choc

![Deux camions accidentés, carrosserie enfoncée|md](/assets/images/features/truck-crash-damage.jpg)

- Suspension répliquée
- Sons de pneus par surface

## Minage et industrie

- Outil perforateur synchronisé en multijoueur
- Visée au réticule et animation du foret
- Failles de fracture déterministes, dérivées de l'identifiant du rocher
- Masse proportionnelle au volume retiré
- Minerai visible dans la roche grâce à un shader volumétrique
- Zones de minage : champs de rochers générés côté serveur
- Minerai propre à chaque zone
- Dépôt minier produisant des caisses de minerai

![Dépôt minier|md](/assets/images/features/mining-depot.png)

- Caisses, palettes et conteneurs synchronisés en réseau
- Identifiant unique visible sur les caisses

![Caisses de minerai avec leur identifiant unique|md](/assets/images/features/ore-crates.png)

- Téléporteur avec interface 3D pilotée à la souris (debug)

![Interface 3D du téléporteur|md](/assets/images/features/teleporter.png)

## Interface, réglages et multilingue

- DataPad au poignet : accueil, profil, économie, propriétés, missions, navigation, social
- Missions ARES, dont la réparation des infrastructures des villages

![La carte de navigation du DataPad|md](/assets/images/features/datapad-navigation.jpg)

- Menu « Scène »

![Menu principal sur sa scène 3D|md](/assets/images/features/menu-scene.png)

- Multilingue complet : anglais et français
- 46 actions joueur entièrement remappables

![Menu de configuration des touches|md](/assets/images/features/controls-settings.png)

- Menus de réglages : contrôles, plein écran, résolution, FPS, FOV, audio, ombres
- Chat textuel (broker MQTT et authentification JWT)
- VOIP de proximité
- Launcher du jeu : univers Live et univers de test

![Launcher DyingStar|md](/assets/images/features/launcher.jpg)

## Qualité de code

- Principes SOLID et DRY
- Suites de tests GUT : véhicule, composants, localisation, franchissement
- gdlint passé avant chaque commit

## Documentation et outillage

- Plus de 40 pages de documentation technique publique

![Page de la documentation technique sur l'animation des personnages|md](/assets/images/features/technical-docs.png)

- Recherche hors ligne ajoutée au site de documentation (Docusaurus)
- Plugin éditeur Godot d'import/export des props serveur
- Plugin éditeur Blender pour la gestion de la bibliothèque PBR partagée
- Enregistreur vidéo en jeu (touche F6)
- Avon : bac à sable de level design en jeu, où l'on construit ensemble et en direct

![L'outil de construction d'Avon|md](/assets/images/features/avon-level-design.jpg)

- Nova : le panneau de l'éditeur Godot qui habille les biomes d'une planète

![Le panneau Nova dans l'éditeur Godot|md](/assets/images/features/nova-editor.jpg)

- Asset TurnTable : chaque modèle 3D vérifié dans la lumière du jeu avant d'y entrer

![Un camion dans l'Asset TurnTable|md](/assets/images/features/asset-turntable.jpg)
