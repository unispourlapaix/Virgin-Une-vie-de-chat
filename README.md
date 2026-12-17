# Virgin, Une vie de chat

Une aventure de chat en pixel art et manga, jouable dans le navigateur sur mobile, tablette et ordinateur.

## Jouer

[Commencer l’aventure](https://unispourlapaix.github.io/virgin-les-12-chatiments/)

Un seul départ : **L’aventure commence**. Réussissez chaque niveau pour débloquer le suivant. Les niveaux débloqués restent rejouables dans le menu.

## Les seize niveaux

1. **La rue** : guider Virgin en cliquant sur les objets, trouver eau, nourriture et abri.
2. **Le bistrot de nuit** : retrouver 12 objets de restaurant français et 4 chats. Trophée abricot.
3. **L’autoroute folle** : survivre au rêve et esquiver une circulation de plus en plus absurde.
4. **Le camion de déménagement** : retrouver 12 objets de maison et 4 chats dans la remorque, de nuit. Trophée prune.
5. **Le ciel des chats** : éviter les obstacles ailés, traverser les nuages et découvrir les passages secrets.
6. **Le jardin du gardien** : retrouver 12 objets de jardin et 4 chats dans un jardin privé de ville, près du chien de garde. Trophée grenade.
7. **Le garage caché** : retrouver 12 objets anciens et 7 chats.
8. **Retour dans la nuit** : repartir vers la gauche, entre camions-poubelles, rats, araignées, chiens et chats.
9. **Les chats de la ruelle** : retrouver 12 objets des années 2020 et 12 chats dissimulés.
10. **Les égouts** : retrouver 12 objets anciens et 12 chats en trois minutes. Le décor propre et sec reste affiché pendant les trois minutes ; le chronomètre à zéro déclenche GAME OVER et le basculement sur l’image inondée. Les deux vannes soulagent temporairement la pression, sans prolonger le temps. Recommencer restaure l’image propre.

11. **Le marché de Noël** : retrouver 12 objets français et festifs et 12 chats, parmi les chalets, les passants modernes et les vendeurs. Cette scène se joue sans chrono.

12. **Les toits de Grenoble** : après la fuite devant les camions de nettoyage et l’ascension d’une gouttière, sauter par-dessus cheminées, antennes et espaces entre les toits au lever du soleil, pour échapper à Oscar. Tuiles glissantes, rebords de fenêtres et gouttières offrent des passages variés.

13. **La Bastille et les bulles** : arrivée en téléphérique, panorama de Grenoble et de l’Isère, 12 objets ludiques et 12 chats cachés dans une illustration manga. Sans chrono, avec zoom et indices.

14. **Le rêve des pigeons** : une armée de pigeons poursuit Virgin dans une rue de jour et vise sa tête. Cliquez les objets et les abris pour esquiver les fientes, boire aux fontaines au lion, manger et rejoindre l’auvent. Trois vies, attaques annoncées et trophée kiwi. Soleil, nuages animés, colline de la Bastille et bulles du téléphérique en arrière-plan ; voitures électriques colorées dans la rue. Les objets affichent une aide au survol ou au toucher, en français ou en anglais selon la langue choisie à l’accueil.

15. **Une maison pour Virgin** : Virgin a trouvé une famille et dort sur le divan d’un salon moderne de chalet. Cheminée, arbre à chat de 1,80 m, doudou chenille et gamelles. Retrouvez 12 accessoires modernes et 12 représentations de chats dans les photos, jouets, broderies et motifs décoratifs. Sans chrono. Trophée pastèque.

16. **Le rêve de neige** : patinoire de Noël, soleil et Alpes enneigées, immeubles couverts de neige et gros flocons étoilés. Virgin glisse au milieu ; le chien, le chat et le pigeon partagent une luge. Retrouvez 13 objets de montagne et 13 chats dissimulés sous plusieurs formes. Sans chrono. Trophée myrtille.

Chaque réussite rapporte un trophée fruit pixelisé. Le trophée spécial **Shinobi** récompense la victoire face à Oscar ninja au niveau 12. Scores, records et trophées déjà obtenus sont conservés lors du passage à la version à seize niveaux.

## Commandes

- **Rue** : cliquez ou touchez les objets pour avancer, jouer, boire, manger ou se cacher.
- **Autoroute et ciel** : glissez le doigt, ou utilisez les flèches / ZQSD.
- **Toits de Grenoble** : toucher l’écran ou appuyer sur Espace / ↑ pour sauter ; Virgin court automatiquement.
- **Objets cachés** : faites glisser le décor, pincez à deux doigts ou utilisez les boutons de zoom.
- **Menu en haut** : niveaux, trophées, réglages et aide. L’ouverture met la partie en pause.
- **Plein écran** : Menu → Réglages → Plein écran, si le navigateur le permet.

## Structure et publication

Le jeu est statique : `index.html`, scripts JavaScript, styles et ressources dans `assets/`. Aucune installation ni compilation n’est nécessaire.

GitHub Pages publie la branche **main**, dossier **/(root)**. Le fichier `.nojekyll` conserve une publication statique directe.

Dans GitHub Desktop, ouvrez ce dossier, effectuez vos commits puis utilisez **Push origin**. Les modifications publiées sur `main` mettent le site à jour.

Les illustrations du prologue et des scènes d’objets cachés ont été créées avec Imagegen. Les autres graphismes et animations sont dessinés dans le jeu ; les sons sont générés ou synthétisés.

Le décor de Grenoble représente les montagnes, la Bastille et le téléphérique aux cabines sphériques. Repère documentaire : [Grenoble Alpes Tourisme — les bulles](https://www.grenoble-tourisme.com/fr/decouvrir/lessentiel/le-telepherique/). Les graphismes du niveau 12 sont dessinés directement en pixel art dans le canvas ; la terrasse du niveau 13 est une illustration manga créée avec Imagegen.

## Chansons intégrées

À l’accueil et sur les niveaux 1 à 15, une playlist continue alterne **Chatoiement de la vie** et **La pâtée, la pâtée !**, puis recommence. Les chansons vont jusqu’à leur fin, sans repartir de zéro lors des changements de niveau, de l’ouverture des menus ou des pauses du jeu.

**Joyeux anniversaire !** est réservé au dernier niveau (16) : la chanson en cours se termine avant de lui laisser place, puis l’anniversaire se répète. Si le joueur quitte le niveau 16 pour en rejouer un autre, un court fondu ramène la playlist générale.

Pistes fournies par le créateur du jeu, extraites des vidéos locales en AAC/M4A à 128 kbit/s. Un seul lecteur évite toute superposition. Son et Musique peuvent être coupés dans les réglages ; le passage en arrière-plan suspend la lecture sans perdre sa position.

## Icônes web et application

Le chaton orange et blanc possède une icône pixel art originale, disponible en SVG et PNG de 16 à 1024 pixels. Le favicon ICO inclut six résolutions. Les liens web, l’icône Apple 180 px et le manifeste avec icônes Android 192/512 px et maskable sont intégrés dans index.html. Les exports sont dans assets/icons/.

## Sept langues

Français, anglais, espagnol, allemand, italien, portugais et japonais. Le choix est disponible à l’accueil et dans Menu → Réglages, et reste mémorisé. Les menus, objectifs, noms et indices des objets, dialogues, messages et textes dessinés dans les niveaux utilisent le même catalogue local. Les traductions sont embarquées dans le HTML autonome et fonctionnent sans service externe pendant la partie.

Les catalogues sources sont dans locales/*.json. Le script work/build-i18n-runtime.cjs du projet de développement génère i18n.js avant la création du HTML autonome. Le titre du jeu est traduit dans le prologue, le menu et l’onglet du navigateur. Les noms des personnages et les titres des chansons restent leurs noms officiels.

Les favicons, le SVG et les PNG standards ont un fond transparent. Les exports Apple touch, Android maskable et App Store 1024 px sont opaques. Le pack fournit les deux usages.

## Écrans de fin

Les niveaux partagent les mêmes commandes de résultat. Après une réussite : Niveau suivant (numéro et titre), Rejouer et Accueil. Après un échec : Rejouer et Accueil, sans accès anticipé au niveau suivant. Après le niveau 16 : Rejouer et Accueil. Ces commandes sont traduites dans les sept langues.

## Sagesse des trophées

Chacun des 16 fruits gagnés présente une courte pensée originale inspirée du livre biblique des Proverbes, avec sa référence et un lien vers le chapitre sur AELF. Il s’agit d’adaptations, et non de citations littérales. Elles apparaissent à la victoire et restent consultables dans Menu → Trophées, en ouvrant « Lire la sagesse ». Les fruits encore verrouillés ne dévoilent pas leur pensée.

Références, dans l’ordre des niveaux : Proverbes 3:5, 21:21, 3:6, 19:20, 4:18, 28:1, 4:23, 12:25, 15:1, 24:16, 17:17, 16:3, 16:24, 17:22, 23:18 et 24:14. Les pensées et leurs libellés sont disponibles dans les sept langues. Les scores et la progression restent inchangés.
