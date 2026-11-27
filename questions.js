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
  }
];
