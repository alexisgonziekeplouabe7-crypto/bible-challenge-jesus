const QUESTIONS = [
  {
    "id": 1,
    "theme": "Ancien Testament",
    "niveau": "Débutant",
    "question": "Quel est le premier livre de la Bible ?",
    "reponse": "Genèse",
    "reference": "Genèse 1:1",
    "explication": "La Genèse présente les commencements : la création, l'humanité et les patriarches."
  },
  {
    "id": 2,
    "theme": "Ancien Testament",
    "niveau": "Débutant",
    "question": "Qui a construit une arche avant le déluge ?",
    "reponse": "Noé",
    "reference": "Genèse 6:13-22",
    "explication": "Noé obéit à Dieu et construisit l'arche selon ses instructions."
  },
  {
    "id": 3,
    "theme": "Ancien Testament",
    "niveau": "Débutant",
    "question": "Qui a reçu les dix commandements ?",
    "reponse": "Moïse",
    "reference": "Exode 20:1-17",
    "explication": "Dieu donna les commandements à Moïse au mont Sinaï."
  },
  {
    "id": 4,
    "theme": "Ancien Testament",
    "niveau": "Débutant",
    "question": "Qui a vaincu Goliath ?",
    "reponse": "David",
    "reference": "1 Samuel 17:45-50",
    "explication": "David affronta Goliath en plaçant sa confiance en Dieu."
  },
  {
    "id": 5,
    "theme": "Ancien Testament",
    "niveau": "Intermédiaire",
    "question": "Quel prophète fut avalé par un grand poisson ?",
    "reponse": "Jonas",
    "reference": "Jonas 1:17",
    "explication": "Le récit de Jonas parle aussi de repentance et de la compassion de Dieu."
  },
  {
    "id": 6,
    "theme": "Ancien Testament",
    "niveau": "Débutant",
    "question": "Qui était la femme d'Abraham ?",
    "reponse": "Sara",
    "reference": "Genèse 17:15-19",
    "explication": "Sara est la mère d'Isaac, fils de la promesse."
  },
  {
    "id": 7,
    "theme": "Ancien Testament",
    "niveau": "Intermédiaire",
    "question": "Quel jeune homme interpréta les rêves de Pharaon ?",
    "reponse": "Joseph",
    "reference": "Genèse 41:14-32",
    "explication": "Dieu permit à Joseph d'expliquer les rêves et de préparer l'Égypte à la famine."
  },
  {
    "id": 8,
    "theme": "Ancien Testament",
    "niveau": "Débutant",
    "question": "Dans quelle ville les murs tombèrent-ils après le son des trompettes ?",
    "reponse": "Jéricho",
    "reference": "Josué 6:1-20",
    "explication": "Le récit de Jéricho met en avant l'obéissance et la confiance en Dieu."
  },
  {
    "id": 9,
    "theme": "Ancien Testament",
    "niveau": "Intermédiaire",
    "question": "Qui succéda à Moïse pour conduire Israël ?",
    "reponse": "Josué",
    "reference": "Josué 1:1-9",
    "explication": "Dieu encouragea Josué à être fort et courageux."
  },
  {
    "id": 10,
    "theme": "Ancien Testament",
    "niveau": "Avancé",
    "question": "Quel juge était connu pour sa force exceptionnelle ?",
    "reponse": "Samson",
    "reference": "Juges 13–16",
    "explication": "L'histoire de Samson montre aussi les conséquences de ses choix."
  },
  {
    "id": 11,
    "theme": "Nouveau Testament",
    "niveau": "Débutant",
    "question": "Dans quelle ville Jésus est-il né ?",
    "reponse": "Bethléem",
    "reference": "Matthieu 2:1; Luc 2:4-7",
    "explication": "Les évangiles situent la naissance de Jésus à Bethléem."
  },
  {
    "id": 12,
    "theme": "Nouveau Testament",
    "niveau": "Débutant",
    "question": "Qui était la mère de Jésus ?",
    "reponse": "Marie",
    "reference": "Luc 1:26-38",
    "explication": "Marie reçoit l'annonce de la naissance de Jésus."
  },
  {
    "id": 13,
    "theme": "Nouveau Testament",
    "niveau": "Débutant",
    "question": "Qui a baptisé Jésus ?",
    "reponse": "Jean-Baptiste",
    "reference": "Matthieu 3:13-17",
    "explication": "Jean baptisa Jésus dans le Jourdain."
  },
  {
    "id": 14,
    "theme": "Nouveau Testament",
    "niveau": "Débutant",
    "question": "Combien d'apôtres Jésus a-t-il choisis ?",
    "reponse": "Douze",
    "reference": "Luc 6:12-16",
    "explication": "Jésus choisit douze disciples qu'il appela apôtres."
  },
  {
    "id": 15,
    "theme": "Nouveau Testament",
    "niveau": "Intermédiaire",
    "question": "Quel disciple a marché sur l'eau vers Jésus ?",
    "reponse": "Pierre",
    "reference": "Matthieu 14:28-31",
    "explication": "Pierre sortit de la barque, puis eut peur en voyant le vent."
  },
  {
    "id": 16,
    "theme": "Nouveau Testament",
    "niveau": "Débutant",
    "question": "Quel est le premier miracle de Jésus rapporté dans l'évangile de Jean ?",
    "reponse": "L'eau changée en vin à Cana",
    "reference": "Jean 2:1-11",
    "explication": "Ce signe révèle la gloire de Jésus à ses disciples."
  },
  {
    "id": 17,
    "theme": "Nouveau Testament",
    "niveau": "Débutant",
    "question": "Qui a trahi Jésus ?",
    "reponse": "Judas Iscariot",
    "reference": "Matthieu 26:14-16, 47-50",
    "explication": "Judas livra Jésus aux autorités."
  },
  {
    "id": 18,
    "theme": "Nouveau Testament",
    "niveau": "Intermédiaire",
    "question": "Quel disciple a renié Jésus trois fois ?",
    "reponse": "Pierre",
    "reference": "Luc 22:54-62",
    "explication": "Pierre renia Jésus, puis pleura amèrement."
  },
  {
    "id": 19,
    "theme": "Nouveau Testament",
    "niveau": "Débutant",
    "question": "Qui était le collecteur d'impôts que Jésus appela à le suivre ?",
    "reponse": "Matthieu",
    "reference": "Matthieu 9:9",
    "explication": "Matthieu quitta son poste pour suivre Jésus."
  },
  {
    "id": 20,
    "theme": "Nouveau Testament",
    "niveau": "Intermédiaire",
    "question": "Qui a rencontré Jésus sur le chemin de Damas ?",
    "reponse": "Saul (Paul)",
    "reference": "Actes 9:1-19",
    "explication": "Cette rencontre transforma la vie de Saul, qui devint l'apôtre Paul."
  },
  {
    "id": 21,
    "theme": "Jésus et ses enseignements",
    "niveau": "Débutant",
    "question": "Quel commandement Jésus présente-t-il comme le plus grand ?",
    "reponse": "Aimer Dieu de tout son cœur, de toute son âme et de toute sa pensée",
    "reference": "Matthieu 22:36-38",
    "explication": "Jésus place l'amour de Dieu au centre de la vie de foi."
  },
  {
    "id": 22,
    "theme": "Jésus et ses enseignements",
    "niveau": "Débutant",
    "question": "Quelle prière Jésus a-t-il enseignée à ses disciples ?",
    "reponse": "Le Notre Père",
    "reference": "Matthieu 6:9-13",
    "explication": "Jésus donne un modèle de prière centré sur Dieu, son règne et nos besoins."
  },
  {
    "id": 23,
    "theme": "Jésus et ses enseignements",
    "niveau": "Intermédiaire",
    "question": "Dans quelle parabole un homme aide-t-il un blessé sur la route ?",
    "reponse": "Le bon Samaritain",
    "reference": "Luc 10:25-37",
    "explication": "Jésus enseigne que le prochain est celui envers qui nous faisons preuve de compassion."
  },
  {
    "id": 24,
    "theme": "Jésus et ses enseignements",
    "niveau": "Débutant",
    "question": "Quel berger laisse les 99 brebis pour chercher celle qui est perdue ?",
    "reponse": "Le berger de la parabole de la brebis perdue",
    "reference": "Luc 15:3-7",
    "explication": "Cette parabole illustre la joie de Dieu lorsqu'une personne revient à lui."
  },
  {
    "id": 25,
    "theme": "Jésus et ses enseignements",
    "niveau": "Intermédiaire",
    "question": "Que dit Jésus au sujet du pardon ?",
    "reponse": "Pardonner sans se lasser",
    "reference": "Matthieu 18:21-22",
    "explication": "Jésus appelle ses disciples à pratiquer un pardon généreux."
  },
  {
    "id": 26,
    "theme": "Jésus et ses enseignements",
    "niveau": "Débutant",
    "question": "Quel aliment Jésus multiplia-t-il pour nourrir la foule, avec des poissons ?",
    "reponse": "Des pains",
    "reference": "Jean 6:1-14",
    "explication": "Le récit rapporte le partage de cinq pains et deux poissons."
  },
  {
    "id": 27,
    "theme": "Jésus et ses enseignements",
    "niveau": "Avancé",
    "question": "Dans quel évangile trouve-t-on le discours de Jésus sur le pain de vie ?",
    "reponse": "Jean",
    "reference": "Jean 6:22-59",
    "explication": "Jésus se présente comme le pain de vie."
  },
  {
    "id": 28,
    "theme": "Jésus et ses enseignements",
    "niveau": "Intermédiaire",
    "question": "Quelle parabole parle d'un fils qui revient chez son père ?",
    "reponse": "Le fils prodigue",
    "reference": "Luc 15:11-32",
    "explication": "Cette parabole met en lumière l'accueil et la miséricorde du père."
  },
  {
    "id": 29,
    "theme": "Personnages et lieux",
    "niveau": "Débutant",
    "question": "Qui était la sœur de Marthe et de Lazare ?",
    "reponse": "Marie",
    "reference": "Luc 10:38-42; Jean 11:1-2",
    "explication": "Marie apparaît dans plusieurs récits liés à Jésus."
  },
  {
    "id": 30,
    "theme": "Personnages et lieux",
    "niveau": "Intermédiaire",
    "question": "Quel homme de petite taille grimpa sur un sycomore pour voir Jésus ?",
    "reponse": "Zachée",
    "reference": "Luc 19:1-10",
    "explication": "Jésus s'invita chez Zachée et sa vie fut transformée."
  },
  {
    "id": 31,
    "theme": "Personnages et lieux",
    "niveau": "Intermédiaire",
    "question": "Sur quelle île Jean reçut-il la révélation de l'Apocalypse ?",
    "reponse": "Patmos",
    "reference": "Apocalypse 1:9",
    "explication": "Jean dit se trouver sur l'île appelée Patmos."
  },
  {
    "id": 32,
    "theme": "Personnages et lieux",
    "niveau": "Débutant",
    "question": "Quel était le métier de Pierre avant de suivre Jésus ?",
    "reponse": "Pêcheur",
    "reference": "Matthieu 4:18-20",
    "explication": "Jésus appela Pierre et André alors qu'ils jetaient leurs filets."
  },
  {
    "id": 33,
    "theme": "Personnages et lieux",
    "niveau": "Avancé",
    "question": "Quel couple a expliqué plus exactement la voie de Dieu à Apollos ?",
    "reponse": "Priscille et Aquilas",
    "reference": "Actes 18:24-26",
    "explication": "Ils accompagnèrent Apollos avec précision et bienveillance."
  },
  {
    "id": 34,
    "theme": "Foi et vie chrétienne",
    "niveau": "Débutant",
    "question": "Selon Jean 3:16, qu'a fait Dieu par amour pour le monde ?",
    "reponse": "Il a donné son Fils unique",
    "reference": "Jean 3:16",
    "explication": "Ce verset exprime l'amour de Dieu et l'invitation à croire en son Fils."
  },
  {
    "id": 35,
    "theme": "Foi et vie chrétienne",
    "niveau": "Débutant",
    "question": "Selon Éphésiens 2:8, par quoi sommes-nous sauvés ?",
    "reponse": "Par la grâce, au moyen de la foi",
    "reference": "Éphésiens 2:8-9",
    "explication": "Le salut est présenté comme un don de Dieu, non comme un mérite humain."
  },
  {
    "id": 36,
    "theme": "Foi et vie chrétienne",
    "niveau": "Intermédiaire",
    "question": "Quel fruit de l'Esprit est cité en premier en Galates 5 ?",
    "reponse": "L'amour",
    "reference": "Galates 5:22-23",
    "explication": "Paul énumère les qualités qui caractérisent la vie conduite par l'Esprit."
  },
  {
    "id": 37,
    "theme": "Foi et vie chrétienne",
    "niveau": "Débutant",
    "question": "Que signifie se repentir ?",
    "reponse": "Changer de direction et se tourner vers Dieu",
    "reference": "Actes 3:19",
    "explication": "La repentance implique un changement de cœur et un retour à Dieu."
  },
  {
    "id": 38,
    "theme": "Foi et vie chrétienne",
    "niveau": "Intermédiaire",
    "question": "Selon 1 Corinthiens 13, quelle qualité est la plus grande parmi la foi, l'espérance et l'amour ?",
    "reponse": "L'amour",
    "reference": "1 Corinthiens 13:13",
    "explication": "Paul affirme que l'amour est le plus grand."
  },
  {
    "id": 39,
    "theme": "Foi et vie chrétienne",
    "niveau": "Débutant",
    "question": "Que recommande Philippiens 4:6 au sujet de l'inquiétude ?",
    "reponse": "Présenter ses demandes à Dieu dans la prière",
    "reference": "Philippiens 4:6-7",
    "explication": "Le passage encourage à prier avec reconnaissance."
  },
  {
    "id": 40,
    "theme": "Foi et vie chrétienne",
    "niveau": "Avancé",
    "question": "Quel passage décrit l'armure de Dieu ?",
    "reponse": "Éphésiens 6:10-18",
    "reference": "Éphésiens 6:10-18",
    "explication": "Paul utilise l'image d'une armure pour parler de la vie spirituelle."
  },
  {
    "id": 41,
    "theme": "Livres et structure biblique",
    "niveau": "Débutant",
    "question": "Combien d'évangiles trouve-t-on dans le Nouveau Testament ?",
    "reponse": "Quatre",
    "reference": "Matthieu, Marc, Luc et Jean",
    "explication": "Les quatre évangiles présentent la vie et l'enseignement de Jésus."
  },
  {
    "id": 42,
    "theme": "Livres et structure biblique",
    "niveau": "Intermédiaire",
    "question": "Quel livre vient après les quatre évangiles ?",
    "reponse": "Les Actes des Apôtres",
    "reference": "Actes 1:1",
    "explication": "Les Actes racontent les débuts de l'Église et la mission des apôtres."
  },
  {
    "id": 43,
    "theme": "Livres et structure biblique",
    "niveau": "Débutant",
    "question": "Quel est le dernier livre de la Bible ?",
    "reponse": "L'Apocalypse",
    "reference": "Apocalypse 1:1",
    "explication": "L'Apocalypse contient des visions adressées aux Églises et une espérance finale."
  },
  {
    "id": 44,
    "theme": "Livres et structure biblique",
    "niveau": "Intermédiaire",
    "question": "Quel livre biblique est principalement composé de chants et de prières ?",
    "reponse": "Les Psaumes",
    "reference": "Psaume 1; Psaume 23",
    "explication": "Les Psaumes expriment louange, supplication, reconnaissance et confiance."
  },
  {
    "id": 45,
    "theme": "Livres et structure biblique",
    "niveau": "Avancé",
    "question": "Qui est traditionnellement associé à la majorité des lettres du Nouveau Testament ?",
    "reponse": "Paul",
    "reference": "Romains à Philémon",
    "explication": "Plusieurs lettres du Nouveau Testament sont attribuées à Paul."
  },
  {
    "id": 46,
    "theme": "Femmes de la Bible",
    "niveau": "Débutant",
    "question": "Quelle reine risqua sa vie pour défendre son peuple ?",
    "reponse": "Esther",
    "reference": "Esther 4:13-16; 7:1-6",
    "explication": "Esther agit avec courage pour intervenir en faveur de son peuple."
  },
  {
    "id": 47,
    "theme": "Femmes de la Bible",
    "niveau": "Intermédiaire",
    "question": "Quelle femme jugeait Israël et encouragea Barak ?",
    "reponse": "Débora",
    "reference": "Juges 4:4-9",
    "explication": "Débora exerçait un rôle de juge et de prophétesse."
  },
  {
    "id": 48,
    "theme": "Femmes de la Bible",
    "niveau": "Débutant",
    "question": "Quelle femme choisit de rester avec sa belle-mère Naomi ?",
    "reponse": "Ruth",
    "reference": "Ruth 1:16-17",
    "explication": "Ruth exprime sa fidélité à Naomi et au peuple de celle-ci."
  },
  {
    "id": 49,
    "theme": "Femmes de la Bible",
    "niveau": "Intermédiaire",
    "question": "Quelle femme fut la première personne à qui Jésus ressuscité apparut dans le récit de Jean ?",
    "reponse": "Marie de Magdala",
    "reference": "Jean 20:11-18",
    "explication": "Marie de Magdala rencontre Jésus ressuscité et annonce la nouvelle aux disciples."
  },
  {
    "id": 50,
    "theme": "Miracles et événements",
    "niveau": "Débutant",
    "question": "Quel homme Jésus a-t-il appelé hors du tombeau à Béthanie ?",
    "reponse": "Lazare",
    "reference": "Jean 11:1-44",
    "explication": "Jésus appelle Lazare à sortir et le récit souligne sa puissance et sa compassion."
  },
  {
    "id": 51,
    "theme": "Miracles et événements",
    "niveau": "Intermédiaire",
    "question": "Quel prophète a fait descendre le feu du ciel lors du défi au mont Carmel ?",
    "reponse": "Élie",
    "reference": "1 Rois 18:20-39",
    "explication": "Le récit oppose le Dieu d'Israël aux idoles."
  },
  {
    "id": 52,
    "theme": "Miracles et événements",
    "niveau": "Intermédiaire",
    "question": "Quel événement est célébré à la Pentecôte dans Actes 2 ?",
    "reponse": "La venue du Saint-Esprit sur les disciples",
    "reference": "Actes 2:1-13",
    "explication": "Les disciples sont remplis du Saint-Esprit et témoignent."
  },
  {
    "id": 53,
    "theme": "Miracles et événements",
    "niveau": "Avancé",
    "question": "Quel disciple a été libéré de prison par un ange dans Actes 12 ?",
    "reponse": "Pierre",
    "reference": "Actes 12:5-11",
    "explication": "L'Église priait pour Pierre lorsqu'il fut libéré."
  },
  {
    "id": 54,
    "theme": "Miracles et événements",
    "niveau": "Débutant",
    "question": "Que s'est-il passé lorsque Jésus était dans la barque pendant la tempête ?",
    "reponse": "Il a calmé le vent et la mer",
    "reference": "Marc 4:35-41",
    "explication": "Les disciples s'étonnent de l'autorité de Jésus sur la tempête."
  },
  {
    "id": 55,
    "theme": "Ancien Testament",
    "niveau": "Débutant",
    "question": "Quel homme est présenté comme le père d'Isaac ?",
    "reponse": "Abraham",
    "reference": "Genèse 21:1-3",
    "explication": "Isaac est le fils promis à Abraham et Sara."
  },
  {
    "id": 56,
    "theme": "Ancien Testament",
    "niveau": "Intermédiaire",
    "question": "Quel jeune berger devint roi d'Israël ?",
    "reponse": "David",
    "reference": "1 Samuel 16:11-13",
    "explication": "Samuel oint David alors qu'il gardait les brebis."
  },
  {
    "id": 57,
    "theme": "Ancien Testament",
    "niveau": "Débutant",
    "question": "Quel livre raconte la sortie d'Égypte des Israélites ?",
    "reponse": "L'Exode",
    "reference": "Exode 1–15",
    "explication": "L'Exode raconte la libération d'Israël de l'esclavage en Égypte."
  },
  {
    "id": 58,
    "theme": "Ancien Testament",
    "niveau": "Intermédiaire",
    "question": "Quel prophète a défié les prophètes de Baal au mont Carmel ?",
    "reponse": "Élie",
    "reference": "1 Rois 18:20-39",
    "explication": "Élie appelle le peuple à reconnaître le Seigneur."
  },
  {
    "id": 59,
    "theme": "Ancien Testament",
    "niveau": "Débutant",
    "question": "Qui fut jeté dans la fosse aux lions ?",
    "reponse": "Daniel",
    "reference": "Daniel 6:16-23",
    "explication": "Daniel reste fidèle à Dieu malgré l'interdiction de prier."
  },
  {
    "id": 60,
    "theme": "Nouveau Testament",
    "niveau": "Débutant",
    "question": "Quel ange annonça à Marie qu'elle aurait un fils ?",
    "reponse": "Gabriel",
    "reference": "Luc 1:26-31",
    "explication": "Gabriel annonce à Marie la naissance de Jésus."
  },
  {
    "id": 61,
    "theme": "Nouveau Testament",
    "niveau": "Intermédiaire",
    "question": "Quel gouverneur romain autorisa la crucifixion de Jésus ?",
    "reponse": "Ponce Pilate",
    "reference": "Jean 19:1-16",
    "explication": "Les récits évangéliques rapportent le rôle de Pilate dans le procès de Jésus."
  },
  {
    "id": 62,
    "theme": "Nouveau Testament",
    "niveau": "Débutant",
    "question": "Quel disciple était frère d'André ?",
    "reponse": "Simon Pierre",
    "reference": "Matthieu 4:18",
    "explication": "Simon et André étaient frères et pêcheurs."
  },
  {
    "id": 63,
    "theme": "Nouveau Testament",
    "niveau": "Intermédiaire",
    "question": "Qui a remplacé Judas parmi les apôtres dans Actes 1 ?",
    "reponse": "Matthias",
    "reference": "Actes 1:21-26",
    "explication": "Matthias fut choisi pour rejoindre les onze apôtres."
  },
  {
    "id": 64,
    "theme": "Foi et vie chrétienne",
    "niveau": "Débutant",
    "question": "Selon 1 Jean 4:8, que nous apprend le texte sur Dieu ?",
    "reponse": "Dieu est amour",
    "reference": "1 Jean 4:7-8",
    "explication": "Jean relie la connaissance de Dieu à l'amour."
  },
  {
    "id": 65,
    "theme": "Foi et vie chrétienne",
    "niveau": "Intermédiaire",
    "question": "Quel passage présente l'amour comme patient et plein de bonté ?",
    "reponse": "1 Corinthiens 13:4-7",
    "reference": "1 Corinthiens 13:4-7",
    "explication": "Paul décrit les attitudes qui caractérisent l'amour."
  },
  {
    "id": 66,
    "theme": "Foi et vie chrétienne",
    "niveau": "Débutant",
    "question": "Que demande Jésus à ses disciples en Matthieu 28:19-20 ?",
    "reponse": "Faire des disciples et leur enseigner ses commandements",
    "reference": "Matthieu 28:19-20",
    "explication": "Ce passage est souvent appelé la grande mission."
  },
  {
    "id": 67,
    "theme": "Jésus et ses enseignements",
    "niveau": "Débutant",
    "question": "Quelle est la première béatitude en Matthieu 5 ?",
    "reponse": "Heureux les pauvres en esprit, car le royaume des cieux est à eux",
    "reference": "Matthieu 5:3",
    "explication": "Les béatitudes ouvrent le Sermon sur la montagne."
  },
  {
    "id": 68,
    "theme": "Jésus et ses enseignements",
    "niveau": "Intermédiaire",
    "question": "Quelle parabole parle de semences tombées sur différents terrains ?",
    "reponse": "La parabole du semeur",
    "reference": "Matthieu 13:1-23",
    "explication": "Les terrains illustrent différentes manières de recevoir la parole."
  },
  {
    "id": 69,
    "theme": "Personnages et lieux",
    "niveau": "Débutant",
    "question": "Quel homme a aidé Jésus à porter sa croix ?",
    "reponse": "Simon de Cyrène",
    "reference": "Marc 15:21",
    "explication": "Simon de Cyrène fut réquisitionné pour porter la croix."
  },
  {
    "id": 70,
    "theme": "Femmes de la Bible",
    "niveau": "Intermédiaire",
    "question": "Quelle femme accueillit Jésus chez elle et écouta son enseignement ?",
    "reponse": "Marie, sœur de Marthe",
    "reference": "Luc 10:38-42",
    "explication": "Marie s'assit aux pieds de Jésus pour écouter sa parole."
  },
  {
    "id": 71,
    "theme": "Livres et structure biblique",
    "niveau": "Débutant",
    "question": "Quel livre commence par « Au commencement, Dieu créa les cieux et la terre » ?",
    "reponse": "La Genèse",
    "reference": "Genèse 1:1",
    "explication": "C'est le premier verset de la Bible."
  },
  {
    "id": 72,
    "theme": "Miracles et événements",
    "niveau": "Intermédiaire",
    "question": "Combien de jours Jésus jeûna-t-il dans le désert selon Matthieu ?",
    "reponse": "Quarante jours et quarante nuits",
    "reference": "Matthieu 4:1-2",
    "explication": "Jésus fut tenté dans le désert après son jeûne."
  },
  {
    "id": 73,
    "theme": "Théologie biblique",
    "niveau": "Expert",
    "question": "Dans Romains 4, quel exemple Paul mobilise-t-il pour montrer que la justice est comptée à quelqu’un par la foi, avant la circoncision ?",
    "reponse": "Abraham",
    "reference": "Romains 4:1-12",
    "explication": "Paul rappelle qu’Abraham crut Dieu et que cela lui fut imputé à justice ; la circoncision vient ensuite comme signe et sceau."
  },
  {
    "id": 74,
    "theme": "Théologie biblique",
    "niveau": "Expert",
    "question": "Dans Galates 3:16, comment Paul interprète-t-il la formulation de la promesse faite à Abraham ?",
    "reponse": "La promesse vise sa descendance, identifiée par Paul au Christ",
    "reference": "Galates 3:16",
    "explication": "Paul développe une lecture christologique de la « postérité » promise. Il s’agit de son argument dans cette épître."
  },
  {
    "id": 75,
    "theme": "Exégèse du Nouveau Testament",
    "niveau": "Expert",
    "question": "Selon Hébreux 7, de quelle figure de la Genèse le Christ est-il rapproché pour expliquer son sacerdoce ?",
    "reponse": "Melchisédek",
    "reference": "Hébreux 7:1-17 ; Genèse 14:18-20",
    "explication": "L’auteur d’Hébreux reprend Melchisédek, roi de Salem et prêtre du Dieu Très-Haut, pour exposer un sacerdoce distinct de la lignée lévitique."
  },
  {
    "id": 76,
    "theme": "Exégèse du Nouveau Testament",
    "niveau": "Expert",
    "question": "Dans Hébreux 8:5, à quoi le sanctuaire terrestre et son service sont-ils présentés comme correspondant ?",
    "reponse": "À une image et une ombre des réalités célestes",
    "reference": "Hébreux 8:1-5",
    "explication": "Le texte présente le service terrestre comme copie et ombre des réalités célestes, en faisant référence à l’avertissement adressé à Moïse."
  },
  {
    "id": 77,
    "theme": "Littérature biblique",
    "niveau": "Expert",
    "question": "Quel livre de l’Ancien Testament présente une série de dialogues poétiques entre Job et ses amis avant les discours de Dieu ?",
    "reponse": "Job",
    "reference": "Job 3–41",
    "explication": "Après le prologue narratif, le livre développe de longs dialogues poétiques, puis les discours d’Élihu et les interventions divines."
  },
  {
    "id": 78,
    "theme": "Prophétisme",
    "niveau": "Expert",
    "question": "Dans Ésaïe 6, quel élément symbolique touche les lèvres du prophète avant sa mission ?",
    "reponse": "Un charbon ardent pris sur l’autel",
    "reference": "Ésaïe 6:5-8",
    "explication": "Un séraphin prend avec des pincettes un charbon ardent sur l’autel et touche les lèvres d’Ésaïe ; le texte associe ce geste à la purification."
  },
  {
    "id": 79,
    "theme": "Prophétisme",
    "niveau": "Expert",
    "question": "Dans Jérémie 1, quel signe accompagne l’appel du prophète et exprime la mise en œuvre de la parole divine ?",
    "reponse": "Une branche d’amandier",
    "reference": "Jérémie 1:11-12",
    "explication": "Le jeu de mots hébreu entre amandier et veiller souligne que Dieu veille sur sa parole pour l’accomplir."
  },
  {
    "id": 80,
    "theme": "Histoire biblique",
    "niveau": "Expert",
    "question": "Selon 2 Rois 22, quel livre est retrouvé dans le temple sous le règne de Josias ?",
    "reponse": "Le livre de la loi",
    "reference": "2 Rois 22:8-13",
    "explication": "Hilkija, le souverain sacrificateur, annonce avoir trouvé le livre de la loi dans la maison de l’Éternel."
  },
  {
    "id": 81,
    "theme": "Histoire biblique",
    "niveau": "Expert",
    "question": "Quel roi de Juda entreprend une réforme après avoir entendu la lecture du livre retrouvé dans le temple ?",
    "reponse": "Josias",
    "reference": "2 Rois 22:11-20 ; 23:1-25",
    "explication": "Josias déchire ses vêtements, consulte la prophétesse Hulda et engage ensuite une réforme religieuse."
  },
  {
    "id": 82,
    "theme": "Littérature biblique",
    "niveau": "Expert",
    "question": "Quel psaume est explicitement présenté comme un enseignement de Moïse, homme de Dieu, dans son titre ?",
    "reponse": "Le Psaume 90",
    "reference": "Psaume 90, titre",
    "explication": "Le titre du psaume l’attribue à Moïse. Cette attribution relève de l’indication textuelle du titre."
  },
  {
    "id": 83,
    "theme": "Exégèse du Nouveau Testament",
    "niveau": "Expert",
    "question": "Dans 1 Corinthiens 15, quel argument Paul développe-t-il contre ceux qui disent qu’il n’y a pas de résurrection des morts ?",
    "reponse": "La résurrection du Christ est le fondement de l’espérance et de la résurrection des croyants",
    "reference": "1 Corinthiens 15:12-23",
    "explication": "Paul raisonne à partir de la résurrection du Christ : si les morts ne ressuscitent pas, le Christ non plus ; or il affirme que Christ est ressuscité, prémices de ceux qui sont morts."
  },
  {
    "id": 84,
    "theme": "Théologie biblique",
    "niveau": "Expert",
    "question": "Dans Éphésiens 2:8-10, comment le texte articule-t-il grâce, foi et œuvres ?",
    "reponse": "Le salut est par grâce au moyen de la foi ; les croyants sont créés en Christ pour de bonnes œuvres",
    "reference": "Éphésiens 2:8-10",
    "explication": "Le passage exclut que le salut soit une œuvre dont on pourrait se glorifier, tout en affirmant que les bonnes œuvres font partie de la vocation du croyant."
  },
  {
    "id": 85,
    "theme": "Exégèse du Nouveau Testament",
    "niveau": "Expert",
    "question": "Dans Jacques 2:21-24, quel épisode de la vie d’Abraham Jacques cite-t-il pour discuter de la foi et des œuvres ?",
    "reponse": "L’offrande d’Isaac",
    "reference": "Jacques 2:21-24 ; Genèse 22:1-18",
    "explication": "Jacques cite l’épisode du sacrifice d’Isaac pour montrer que la foi d’Abraham agissait avec ses œuvres et fut rendue parfaite par elles."
  },
  {
    "id": 86,
    "theme": "Théologie biblique",
    "niveau": "Expert",
    "question": "Dans Romains 5:12-21, quelles deux figures Paul met-il en parallèle pour expliquer les conséquences de la désobéissance et de l’obéissance ?",
    "reponse": "Adam et Jésus-Christ",
    "reference": "Romains 5:12-21",
    "explication": "Paul oppose la désobéissance d’un seul homme et l’obéissance d’un seul, en développant le contraste entre condamnation et justification."
  },
  {
    "id": 87,
    "theme": "Exégèse du Nouveau Testament",
    "niveau": "Expert",
    "question": "Dans Jean 1:14, quelle expression décrit l’entrée du Logos dans la condition humaine ?",
    "reponse": "La Parole a été faite chair",
    "reference": "Jean 1:1-14",
    "explication": "Le prologue de Jean affirme que le Logos, déjà présenté comme étant auprès de Dieu et étant Dieu, est devenu chair et a habité parmi les humains."
  },
  {
    "id": 88,
    "theme": "Littérature biblique",
    "niveau": "Expert",
    "question": "Quel évangile commence par une généalogie qui remonte jusqu’à Abraham ?",
    "reponse": "Matthieu",
    "reference": "Matthieu 1:1-17",
    "explication": "La généalogie de Matthieu ouvre l’évangile en présentant Jésus comme fils de David et fils d’Abraham."
  },
  {
    "id": 89,
    "theme": "Littérature biblique",
    "niveau": "Expert",
    "question": "Quel évangile organise sa généalogie de Jésus en remontant jusqu’à Adam ?",
    "reponse": "Luc",
    "reference": "Luc 3:23-38",
    "explication": "La généalogie lucanienne remonte au-delà d’Abraham jusqu’à Adam, « fils de Dieu »."
  },
  {
    "id": 90,
    "theme": "Exégèse du Nouveau Testament",
    "niveau": "Expert",
    "question": "Dans Marc 13, quel avertissement Jésus donne-t-il concernant la date de ce jour ou de cette heure ?",
    "reponse": "Personne ne connaît le jour ni l’heure, sauf le Père",
    "reference": "Marc 13:32-37",
    "explication": "Le discours appelle à la vigilance et précise que le moment n’est connu ni des anges ni du Fils, mais du Père."
  },
  {
    "id": 91,
    "theme": "Apocalypse",
    "niveau": "Expert",
    "question": "Dans Apocalypse 1:12-20, que représentent les sept chandeliers d’or selon l’explication donnée dans la vision ?",
    "reponse": "Les sept Églises",
    "reference": "Apocalypse 1:12-20",
    "explication": "Le texte interprète explicitement les sept chandeliers comme les sept Églises ; les étoiles sont les anges des Églises."
  },
  {
    "id": 92,
    "theme": "Apocalypse",
    "niveau": "Expert",
    "question": "Dans les lettres d’Apocalypse 2–3, quelle Église est décrite comme ayant abandonné son premier amour ?",
    "reponse": "Éphèse",
    "reference": "Apocalypse 2:1-7",
    "explication": "Le reproche adressé à Éphèse concerne l’abandon de son premier amour, malgré plusieurs qualités reconnues à cette communauté."
  },
  {
    "id": 93,
    "theme": "Apocalypse",
    "niveau": "Expert",
    "question": "Quelle Église d’Apocalypse 3 est décrite comme ni froide ni bouillante ?",
    "reponse": "Laodicée",
    "reference": "Apocalypse 3:14-22",
    "explication": "La lettre à Laodicée utilise l’image de la tiédeur et appelle la communauté à la repentance."
  },
  {
    "id": 94,
    "theme": "Pentateuque",
    "niveau": "Expert",
    "question": "Dans Lévitique 16, quel rôle le bouc vivant joue-t-il lors du rituel du Jour des expiations ?",
    "reponse": "Il porte symboliquement les iniquités du peuple vers un lieu désert",
    "reference": "Lévitique 16:20-22",
    "explication": "Aaron confesse les fautes d’Israël sur le bouc vivant, qui est ensuite envoyé au désert par un homme désigné."
  },
  {
    "id": 95,
    "theme": "Pentateuque",
    "niveau": "Expert",
    "question": "Dans Exode 3:14, quelle formule Dieu donne-t-il à Moïse lorsqu’il lui demande son nom ?",
    "reponse": "Je suis celui qui suis",
    "reference": "Exode 3:13-15",
    "explication": "La réponse divine est souvent rendue par « Je suis celui qui suis » ; le passage relie cette révélation au nom YHWH."
  },
  {
    "id": 96,
    "theme": "Histoire biblique",
    "niveau": "Expert",
    "question": "Quel gouverneur perse autorise le retour et la reconstruction du temple dans le livre d’Esdras ?",
    "reponse": "Cyrus",
    "reference": "Esdras 1:1-4",
    "explication": "Le livre présente le décret de Cyrus comme l’ouverture du retour et de la reconstruction de la maison de Dieu à Jérusalem."
  },
  {
    "id": 97,
    "theme": "Histoire biblique",
    "niveau": "Expert",
    "question": "Dans Néhémie 2, quelle fonction Néhémie occupe-t-il à la cour du roi avant sa mission à Jérusalem ?",
    "reponse": "Échanson du roi",
    "reference": "Néhémie 1:11 ; 2:1-8",
    "explication": "Néhémie précise qu’il était échanson du roi Artaxerxès lorsqu’il obtint l’autorisation de se rendre à Jérusalem."
  },
  {
    "id": 98,
    "theme": "Prophétisme",
    "niveau": "Expert",
    "question": "Dans Osée 1–3, quelle dimension symbolique est donnée au mariage du prophète ?",
    "reponse": "Il devient un signe de la relation entre Dieu et Israël infidèle",
    "reference": "Osée 1:2 ; 2:1-25 ; 3:1-5",
    "explication": "La vie conjugale d’Osée sert de signe prophétique pour évoquer l’infidélité d’Israël et l’amour persistant de Dieu."
  },
  {
    "id": 99,
    "theme": "Prophétisme",
    "niveau": "Expert",
    "question": "Dans Ézéchiel 37, que symbolise la vision de la vallée des ossements desséchés selon l’explication du chapitre ?",
    "reponse": "La maison d’Israël et son espérance de restauration",
    "reference": "Ézéchiel 37:1-14",
    "explication": "Dieu identifie les ossements à toute la maison d’Israël et annonce qu’il ouvrira les tombeaux et ramènera son peuple."
  },
  {
    "id": 100,
    "theme": "Théologie biblique",
    "niveau": "Expert",
    "question": "Dans Philippiens 2:6-11, quel mouvement décrit l’hymne concernant le Christ ?",
    "reponse": "Abaissement volontaire jusqu’à la mort, puis exaltation par Dieu",
    "reference": "Philippiens 2:5-11",
    "explication": "Le passage décrit l’abaissement du Christ, son obéissance jusqu’à la mort de la croix, puis son exaltation et la confession de sa seigneurie."
  },
  {
    "id": 101,
    "theme": "Exégèse du Nouveau Testament",
    "niveau": "Expert",
    "question": "Dans Actes 15, quelle question principale est débattue au sujet des croyants issus des nations ?",
    "reponse": "Doivent-ils être circoncis et observer la loi de Moïse pour être sauvés ?",
    "reference": "Actes 15:1-29",
    "explication": "Le concile de Jérusalem examine les exigences imposées aux non-Juifs convertis et formule une réponse commune."
  },
  {
    "id": 102,
    "theme": "Théologie biblique",
    "niveau": "Expert",
    "question": "Dans 1 Corinthiens 12, quelle image Paul utilise-t-il pour expliquer l’unité et la diversité des membres de l’Église ?",
    "reponse": "Le corps composé de plusieurs membres",
    "reference": "1 Corinthiens 12:12-27",
    "explication": "Paul compare la communauté au corps : les membres sont différents, mais appartiennent à un seul corps et ont besoin les uns des autres."
  },
  {
    "id": 103,
    "theme": "Exégèse du Nouveau Testament",
    "niveau": "Expert",
    "question": "Dans Galates 5:22-23, comment Paul nomme-t-il l’ensemble des qualités qui suivent sa discussion sur la marche par l’Esprit ?",
    "reponse": "Le fruit de l’Esprit",
    "reference": "Galates 5:16-25",
    "explication": "Paul oppose les œuvres de la chair au fruit de l’Esprit, qu’il décrit par une série de qualités."
  },
  {
    "id": 104,
    "theme": "Littérature biblique",
    "niveau": "Expert",
    "question": "Quel livre biblique est structuré autour de cinq grands discours de Jésus et se termine par le mandat de faire des disciples de toutes les nations ?",
    "reponse": "Matthieu",
    "reference": "Matthieu 5–7 ; 10 ; 13 ; 18 ; 24–25 ; 28:16-20",
    "explication": "Matthieu est souvent étudié comme organisé autour de cinq grands discours ; son dernier chapitre rapporte la mission confiée aux disciples."
  },
  {
    "id": 105,
    "theme": "Exégèse du Nouveau Testament",
    "niveau": "Expert",
    "question": "Dans Luc 4:16-21, quel passage d’Ésaïe Jésus lit-il dans la synagogue de Nazareth pour présenter sa mission ?",
    "reponse": "Le passage sur l’Esprit du Seigneur qui oint pour annoncer une bonne nouvelle aux pauvres",
    "reference": "Luc 4:16-21 ; Ésaïe 61:1-2",
    "explication": "Jésus lit un passage d’Ésaïe qui évoque l’onction, la bonne nouvelle, la libération et l’année favorable du Seigneur."
  },
  {
    "id": 106,
    "theme": "Prophétisme",
    "niveau": "Expert",
    "question": "Dans Daniel 7, quelle figure reçoit la domination, la gloire et le règne dans la vision ?",
    "reponse": "Quelqu’un semblable à un fils d’homme",
    "reference": "Daniel 7:13-14",
    "explication": "La vision présente une figure « comme un fils d’homme » venant avec les nuées et recevant une domination éternelle."
  },
  {
    "id": 107,
    "theme": "Prophétisme",
    "niveau": "Expert",
    "question": "Dans Michée 5:1 (selon certaines numérotations 5:2), quelle localité est associée au dirigeant attendu pour Israël ?",
    "reponse": "Bethléhem Éphrata",
    "reference": "Michée 5:1-4",
    "explication": "Le texte associe Bethléhem Éphrata à la venue d’un dirigeant dont les origines remontent aux temps anciens."
  },
  {
    "id": 108,
    "theme": "Exégèse du Nouveau Testament",
    "niveau": "Expert",
    "question": "Dans Jean 20:30-31, quel objectif l’évangéliste donne-t-il aux signes rapportés dans son livre ?",
    "reponse": "Amener les lecteurs à croire que Jésus est le Christ, le Fils de Dieu, et à avoir la vie en son nom",
    "reference": "Jean 20:30-31",
    "explication": "La conclusion explicite de cette section indique la finalité théologique et spirituelle du choix des signes rapportés."
  },
  {
    "id": 109,
    "theme": "Théologie biblique",
    "niveau": "Expert",
    "question": "Dans 2 Corinthiens 5:18-20, quel ministère Dieu confie-t-il aux croyants en lien avec la réconciliation ?",
    "reponse": "Le ministère de la réconciliation",
    "reference": "2 Corinthiens 5:18-20",
    "explication": "Paul présente Dieu comme l’auteur de la réconciliation en Christ et décrit les apôtres comme ambassadeurs chargés de transmettre cet appel."
  },
  {
    "id": 110,
    "theme": "Exégèse du Nouveau Testament",
    "niveau": "Expert",
    "question": "Dans 1 Pierre 2:9, quelles images identitaires sont appliquées à la communauté des croyants ?",
    "reponse": "Race élue, sacerdoce royal, nation sainte et peuple acquis",
    "reference": "1 Pierre 2:9-10",
    "explication": "Pierre reprend le vocabulaire de l’identité d’Israël dans l’Ancien Testament pour décrire la vocation du peuple de Dieu en Christ."
  },
  {
    "id": 111,
    "theme": "Littérature biblique",
    "niveau": "Expert",
    "question": "Quel livre du Nouveau Testament est une lettre personnelle adressée à Philémon au sujet d’Onésime ?",
    "reponse": "Philémon",
    "reference": "Philémon 1:1-25",
    "explication": "La lettre traite de la relation entre Philémon et Onésime et appelle à accueillir ce dernier comme un frère."
  },
  {
    "id": 112,
    "theme": "Exégèse du Nouveau Testament",
    "niveau": "Expert",
    "question": "Dans Hébreux 11, comment l’auteur présente-t-il la foi au début de son développement ?",
    "reponse": "Comme une ferme assurance des choses qu’on espère et une démonstration de celles qu’on ne voit pas",
    "reference": "Hébreux 11:1",
    "explication": "Cette formulation ouvre le chapitre consacré aux exemples de foi dans l’histoire biblique."
  },
  {
    "id": 113,
    "theme": "Théologie biblique",
    "niveau": "Expert",
    "question": "Dans Jean 15, quelle image Jésus utilise-t-il pour décrire la dépendance des disciples envers lui ?",
    "reponse": "Le cep et les sarments",
    "reference": "Jean 15:1-8",
    "explication": "Jésus se présente comme le vrai cep et ses disciples comme les sarments ; le fruit dépend de leur demeure en lui."
  },
  {
    "id": 114,
    "theme": "Exégèse du Nouveau Testament",
    "niveau": "Expert",
    "question": "Dans Romains 6:1-4, à quoi Paul rattache-t-il le baptême des croyants dans son argument sur la vie nouvelle ?",
    "reponse": "À la participation à la mort et à la résurrection du Christ",
    "reference": "Romains 6:1-4",
    "explication": "Paul décrit le baptême comme une identification à la mort du Christ, afin de marcher en nouveauté de vie."
  }
];
