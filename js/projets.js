/* =========================================
   MES PROJETS
   Pour ajouter un projet : copier un bloc { ... }, le coller à la suite
   et remplir les champs. Il apparaît tout seul sur la page Projets.

   - image   : chemin d'une photo (ex. "images/projets/coeur-meridien.jpg")
               laisser "" pour une couverture typographique
   - couleur : "bordeaux", "beige", "ivory" ou "deep" (couverture sans image)
   - mot     : mot affiché sur la couverture sans image
   - logo    : true si l'image est un logo (affiché centré, sans recadrage)
   - fond    : couleur de fond derrière le logo (ex. "#ffffff")
   - taille  : hauteur du logo dans la carte (ex. "60%"), facultatif
   ========================================= */

window.PROJETS = [
    {
        titre: "Cœur Méridien",
        categorie: "Création de marque",
        resume: "Création et développement de ma propre marque, de l'identité à la mise sur le marché.",
        image: "images/projets/logo-coeur-meridien.jpg",
        logo: true,
        fond: "#fff4e1",
        taille: "90%",
        couleur: "bordeaux",
        mot: "Cœur<br>Méridien",
        objectif: "Imaginer une marque qui me ressemble et lui donner une identité forte, cohérente et désirable.",
        missions: [
            "Définition du positionnement et des valeurs de marque",
            "Création de l'identité visuelle et du ton éditorial",
            "Stratégie de lancement et de présence en ligne"
        ],
        realisations: [
            "Plateforme de marque et charte graphique",
            "Supports de communication et contenus réseaux sociaux"
        ],
        resultats: "À compléter : premiers retours, communauté, ventes ou partenariats."
    },
    {
        titre: "Stratégie marketing digitale SaaS",
        categorie: "Marketing digital",
        resume: "Pilotage d'actions multicanales pour un éditeur de solutions dédiées aux professionnels de la beauté.",
        image: "images/projets/logo-ikosoft.jpg",
        logo: true,
        fond: "#ffffff",
        couleur: "beige",
        mot: "Digital<br>&amp; growth",
        objectif: "Identifier les leviers de croissance et accompagner l'acquisition et la fidélisation des clients d'IKOSOFT.",
        missions: [
            "Audits marketing et recommandations stratégiques",
            "Conception, déploiement et suivi de campagnes multicanales",
            "Optimisation des parcours clients et activation marketing"
        ],
        realisations: [
            "Plans d'actions marketing et calendriers de campagnes",
            "Tableaux de bord de suivi des KPI et du ROI"
        ],
        resultats: "Pilotage par la donnée et optimisation continue des actions. À compléter avec vos chiffres clés."
    },
    {
        titre: "L'Atelier des Maîtres",
        categorie: "Événementiel",
        resume: "Une tournée de rencontres professionnelles dans six villes de France pour IKOSOFT.",
        image: "images/projets/atelier-des-maitres.jpg",
        couleur: "deep",
        mot: "6 villes,<br>1 tournée",
        objectif: "Réunir les professionnels de la coiffure et de la beauté autour des tendances du secteur et des leviers de développement.",
        missions: [
            "Communication et promotion de l'événement",
            "Coordination avec les équipes internes et les partenaires",
            "Suivi des inscriptions et de l'expérience participant"
        ],
        realisations: [
            "Demi-journées immersives dans six villes",
            "Supports de communication et contenus de l'événement"
        ],
        resultats: "À compléter : nombre de participants, taux de satisfaction, retombées."
    },
    {
        titre: "Communication & supports publicitaires",
        categorie: "Communication",
        resume: "Conception de supports promotionnels et valorisation d'offres publicitaires pour un groupe de presse.",
        image: "images/projets/logo-nordlittoral.jpg",
        logo: true,
        fond: "#ffffff",
        couleur: "ivory",
        mot: "Print,<br>presse &amp; pub",
        objectif: "Valoriser les offres publicitaires du Groupe Nord Littoral auprès des annonceurs locaux.",
        missions: [
            "Conception de supports promotionnels et de maquettes",
            "Organisation d'opérations promotionnelles",
            "Animation des points de vente"
        ],
        realisations: [
            "Maquettes publicitaires pour annonceurs",
            "Opérations commerciales et promotionnelles"
        ],
        resultats: "Développement et fidélisation d'un portefeuille d'annonceurs professionnels."
    },
    {
        titre: "Management & développement des équipes",
        categorie: "Management",
        resume: "Encadrement, intégration et montée en compétences de collaborateurs dans l'assurance et les médias.",
        image: "images/projets/logo-allianz.jpg",
        logo: true,
        fond: "#ffffff",
        couleur: "bordeaux",
        mot: "Leadership",
        objectif: "Faire grandir les équipes et assurer la performance commerciale sur la durée.",
        missions: [
            "Encadrement et animation d'une équipe commerciale",
            "Intégration et accompagnement des nouveaux collaborateurs",
            "Formation et tutorat d'un alternant"
        ],
        realisations: [
            "Parcours d'intégration des nouvelles recrues chez Allianz",
            "Animation d'équipe commerciale au Groupe Nord Littoral"
        ],
        resultats: "Des collaborateurs autonomes plus rapidement et une dynamique d'équipe durable."
    },
    {
        titre: "Développement territorial",
        categorie: "Gestion de projet",
        resume: "Actions commerciales et relations institutionnelles auprès des collectivités locales pour la MNT.",
        image: "images/projets/logo-mnt.jpg",
        logo: true,
        fond: "#ef7fb1",
        taille: "85%",
        couleur: "beige",
        mot: "Relations<br>institutionnelles",
        objectif: "Développer la présence de la MNT auprès des collectivités et de leurs agents.",
        missions: [
            "Organisation d'actions commerciales auprès des collectivités",
            "Représentation de l'entreprise auprès des parties prenantes",
            "Analyse des résultats terrain et recommandations"
        ],
        realisations: [
            "Plans d'actions de fidélisation des adhérents",
            "Présentations des offres aux collectivités"
        ],
        resultats: "Croissance du portefeuille d'adhérents. À compléter avec vos chiffres."
    }
];
