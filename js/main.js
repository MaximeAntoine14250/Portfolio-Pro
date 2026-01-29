// --- GESTION DU MODE SOMBRE ---
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    // Appliquer le thème au chargement
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>'; // Icône soleil pour repasser en clair
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });
}

// Appeler la fonction une fois que le DOM est chargé
document.addEventListener('DOMContentLoaded', initTheme);
// ------------------------------

// Ton ancien code (saeData, etc.) commence ici...


// Données de toutes les SAÉ
const saeData = {
    'sae101': {
    title: 'SAÉ 1.01 - Se sensibiliser à l\'hygiène informatique',
    subtitle: 'Expertise SecNumacadémie (ANSSI) : Fondamentaux de la Cybersécurité',
    competences: ['admin', 'Sécurité'],
    semestre: 'Semestre 1',
    type: 'Individuel',
    contexte: {
        description: "Dans le cadre de l'unité d'enseignement 'Administrer un système informatique', cette SAÉ visait à acquérir une posture professionnelle face aux cybermenaces. Il s'agissait de maîtriser les recommandations de l'ANSSI pour sécuriser les infrastructures réseaux et les postes de travail en entreprise."
    },
    resultat: {
        description: 'Validation intégrale du parcours certifiant SecNumacadémie (4 modules).',
        qualite: 5,
        details: [
            'Obtention de la certification officielle (100% de score moyen)',
            'Maîtrise de l\'authentification forte et de la gestion des identités',
            'Compréhension des protocoles de sécurisation (HTTPS, SSL/TLS, SSH)',
            'Analyse des vecteurs d\'attaque (Ingénierie sociale, Phishing, Ransomwares)'
        ]
    },
    demarche: {
        description: 'Analyse méthodique de 4 axes majeurs de la sécurité numérique sur la plateforme institutionnelle de l\'ANSSI, avec validation technique par module.',
        qualite: 5,
        etapes: [
            'Étude du panorama de la SSI : Identification des menaces et des acteurs de la cyberdéfense.',
            'Sécurité de l\'authentification : Mise en œuvre de politiques de mots de passe robustes et gestion des secrets.',
            'Sécurité sur Internet : Analyse des risques liés à la navigation, aux courriels et au nomadisme numérique.',
            'Sécurité du poste de travail : Configuration logicielle, mises à jour critiques et protection des périphériques.',
            'Étude approfondie du chiffrement : Cryptographie symétrique vs asymétrique (RSA, AES).'
        ]
    },
    autoevaluation: "Cette SAÉ a marqué ma transition d'utilisateur à administrateur. Au-delà des acquis, j'ai dû approfondir par moi-même la couche 'Transport' du modèle OSI pour comprendre comment le chiffrement asymétrique (clé publique/privée) sécurise les échanges Web. Cette démarche d'auto-formation m'a permis d'assimiler que la sécurité n'est pas qu'un outil technique (firewall), mais une chaîne dont l'utilisateur est souvent le maillon faible.",
    adaptabilite: "Grâce à cette formation, j'ai corrigé mes habitudes quotidiennes à l'IUT pour adopter une posture professionnelle : je verrouille systématiquement ma session dès que je quitte mon poste, j'utilise exclusivement des mots de passe complexes et robustes, et je n'utilise plus de clés USB personnelles pour éviter tout risque de compromission par périphérique inconnu.",
    preuve: {
        description: '<a href="https://drive.google.com/file/d/1DEb0HB8h6F5_Q9wR747uXcJmKevmYPfG/view?usp=sharing" target="_blank" class="btn-certif">Consulter le Certificat Officiel</a>',
        images: []
    }
},

    'sae102': {
    title: 'SAÉ 1.02 - S\'initier aux réseaux informatiques',
    subtitle: 'Conception et Simulation d\'une Infrastructure Réseau LAN',
    competences: ['admin', 'Réseaux'],
    semestre: 'Semestre 1',
    type: 'Binôme (Rôle : Responsable Adressage et Configuration)',
    contexte: {
        description: "L'objectif de cette SAÉ était de concevoir l'architecture réseau complète d'une petite entreprise. Il s'agissait de dimensionner les besoins, de choisir les équipements adaptés et de simuler la connectivité entre différents services (Comptabilité, RH, Direction) pour assurer une communication fluide et isolée."
    },
    resultat: {
        description: 'Livraison d\'une maquette virtuelle fonctionnelle et d\'un dossier de spécifications techniques.',
        qualite: 4,
        details: [
            'Architecture simulée opérationnelle (Ping réussi entre les segments)',
            'Plan d\'adressage IP optimisé pour limiter le gaspillage d\'adresses',
            'Documentation technique incluant schémas topologiques (L2/L3)',
            'Analyse des flux et identification des goulots d\'étranglement',
            'Soutenance orale portant sur les choix d\'équipements (Switchs/Routeurs)'
        ]
    },
    demarche: {
        description: 'Approche itérative de déploiement réseau, de l\'analyse des besoins à la phase de test.',
        qualite: 4,
        etapes: [
            'Analyse du cahier des charges : Identification du nombre d\'hôtes par segment et des besoins en routage.',
            'Conception logique : Calcul des masques de sous-réseau (Subnetting) et définition des passerelles par défaut.',
            'Simulation sur Cisco Packet Tracer : Mise en place des équipements, câblage et configuration des interfaces via l\'interface en ligne de commande (CLI).',
            'Phase de Troubleshooting : Utilisation des commandes `ping` et `traceroute` pour diagnostiquer et corriger les erreurs de routage.',
            'Rédaction documentaire : Justification technique des choix d\'architecture et des protocoles retenus.'
        ]
    },
    autoevaluation: "Cette SAÉ a mis en évidence l'importance de la rigueur dans le calcul binaire pour l'adressage. Ma principale réussite a été de configurer le routage statique pour interconnecter les services. Cependant, la maquette n'était pas finalisée à 100% sur l'aspect performance (optimisation des tables de routage), ce qui m'a appris que la phase de test doit être mieux anticipée dans le planning.",
    adaptabilite: "Les compétences acquises (modèle OSI, encapsulation, adressage) sont les piliers de mes futurs stages. Je suis désormais capable de comprendre et de schématiser l'architecture réseau d'une PME et d'utiliser des outils de simulation professionnels pour valider une topologie avant son déploiement physique.",
    preuve: {
        description: '<a href="https://drive.google.com/drive/folders/1F5wCXaZG10ITycP8aN6acwITPAK338K8?usp=sharing" target="_blank" class="btn-certif">Accéder au Dossier Technique</a>',
        images: []
    }
},

    'sae103': {
        title: 'SAÉ 1.03 - Découvrir un dispositif de transmission',
        subtitle: 'Métrologie et Caractérisation des Supports Physiques (Couche 1)',
        competences: ['connect', 'Télécoms'],
        semestre: 'Semestre 1',
        type: 'Binôme (Rôle : Opérateur de Mesures et Analyse de Signal)',
        contexte: {
            description: "L'enjeu de cette SAÉ était de comprendre comment l'information numérique est convertie en signaux physiques pour traverser différents médias. Nous avons dû comparer les performances théoriques et réelles des câbles de cuivre (RJ45), de la fibre optique et des transmissions hertziennes afin de déterminer le support le plus adapté selon les contraintes de distance et de débit."
        },
        resultat: {
            description: 'Audit technique comparatif et validation des caractéristiques de transmission par la mesure.',
            qualite: 5,
            details: [
                'Calcul de l\'affaiblissement linéique et de la bande passante',
                'Mesure du rapport Signal/Bruit (SNR) et son impact sur le débit binaire',
                'Interprétation de signaux sur oscilloscope et analyseur de spectre',
                'Rédaction d\'un rapport de synthèse orienté aide à la décision (choix de câblage)',
                'Maîtrise de la connectique réseau (sertissage et raccordement)'
            ]
        },
        demarche: {
            description: 'Protocole expérimental de métrologie en laboratoire R&T avec comparaison de bancs d\'essais.',
            qualite: 4,
            etapes: [
                'Étude théorique : Analyse des propriétés physiques des supports et des limites de Shannon-Nyquist.',
                'Instrumentation : Configuration des générateurs de signaux et des récepteurs pour chaque type de média.',
                'Campagne de mesures : Relevé systématique de la puissance du signal reçu en fonction de la fréquence et de la distance.',
                'Analyse spectrale : Observation des distorsions et des bruits électromagnétiques influençant la transmission.',
                'Synthèse et conclusion : Établissement de graphiques comparatifs mettant en évidence les zones de performance optimales.'
            ]
        },
        autoevaluation: "Cette SAÉ m'a permis de comprendre que le réseau n'est pas qu'une abstraction logicielle, mais qu'il repose sur des contraintes physiques réelles. J'ai gagné en rigueur scientifique lors de l'utilisation de l'oscilloscope : une mauvaise manipulation des sondes peut fausser totalement l'analyse. Ma principale marge de progression réside dans la rapidité de sertissage des câbles, où j'ai dû m'y reprendre à deux fois pour valider le test de continuité.",
        adaptabilite: "Ces compétences en diagnostic physique sont essentielles pour le métier de technicien réseau : je sais désormais identifier si une panne provient d'une dégradation physique du support ou d'une interférence environnementale avant même d'analyser la partie logicielle.",
        preuve: {
            description: '<a href="https://drive.google.com/drive/folders/14CP3DDuWlAbtzhj-KljO53tKaqkgzkae?usp=sharing" target="_blank" class="btn-certif">Consulter le Rapport de Mesures</a>',
            images: []
        }
    },

    'sae104': {
    title: 'SAÉ 1.04 - Se présenter sur Internet',
    subtitle: 'Développement Front-End et Architecture de l\'Identité Numérique',
    competences: ['create', 'Web'],
    semestre: 'Semestre 1',
    type: 'Individuel (Rôle : Développeur Front-End & Designer UI)',
    contexte: {
        description: "L'objectif était de concevoir et déployer un site web professionnel responsive à partir de zéro (from scratch). Ce projet visait à maîtriser les langages fondamentaux du web tout en respectant les standards d'accessibilité et les bonnes pratiques de référencement naturel (SEO)."
    },
    resultat: {
        description: 'Déploiement d\'un portfolio interactif conforme aux standards W3C.',
        qualite: 5,
        details: [
            'Architecture sémantique HTML5 pour un meilleur référencement',
            'Mise en page complexe réalisée avec CSS Flexbox et Grid Layout',
            'Design 100% responsive (adapté aux mobiles, tablettes et desktops)',
            'Optimisation du temps de chargement des ressources (images, scripts)',
            'Hébergement et déploiement via GitHub Pages'
        ]
    },
    demarche: {
        description: 'Cycle de développement rigoureux utilisant des outils professionnels et la gestion de version.',
        qualite: 5,
        etapes: [
            'Conception (UX/UI) : Création de wireframes pour définir la structure et l\'arborescence du site.',
            'Développement Structurel : Codage du contenu en HTML5 sémantique sous VS Code.',
            'Design Mobile-First : Utilisation de Media Queries pour garantir une navigation fluide sur smartphone avant d\'étendre au desktop.',
            'Interactivité : Intégration de scripts JavaScript pour les menus mobiles et les animations.',
            'Versionnage : Utilisation de Git pour le suivi des modifications et GitHub pour le travail collaboratif/sauvegarde.'
        ]
    },
    autoevaluation: "Ce projet m'a permis de comprendre que le développement web ne se limite pas à l'esthétique, mais repose sur une structure logique. Ma principale difficulté a été la gestion des alignements complexes en CSS. J'ai résolu ce problème en suivant une documentation approfondie sur Flexbox, ce qui m'a permis de supprimer les positionnements 'absolus' qui cassaient le design sur mobile. Je dois encore m'améliorer sur l'optimisation des polices de caractères pour réduire le poids des pages.",
    adaptabilite: "La maîtrise du couple HTML/CSS et de l'outil Git est un atout majeur pour tout futur administrateur réseau devant configurer des interfaces d'administration web ou des tableaux de bord de supervision.",
    preuve: {
        description: `Lien GitHub : <a href="https://github.com/MaximeAntoine14250/SAE14-Projet-main?tab=readme-ov-file" target="_blank" class="btn-certif">Repository</a><br>Lien GitPage : <a href="https://maximeantoine14250.github.io/SAE14-Projet-main/" target="_blank" class="btn-certif">Consulter le site en ligne</a>`,
        images: []
    }
},

'sae105': {
    title: 'SAÉ 1.05 - Traitement des données',
    subtitle: 'Développement d\'un Analyseur de Logs Réseau en Python',
    competences: ['create', 'Admin'],
    semestre: 'Semestre 1',
    type: 'Binôme (Rôle : Développeur Algorithmique & Gestion des Flux)',
    contexte: {
        description: "L'objectif était de concevoir un outil automatisé capable de traiter des volumes massifs de données hétérogènes (fichiers logs, CSV). En tant qu'administrateur réseau, savoir parser ces données est crucial pour surveiller l'état d'un serveur, identifier des tentatives d'intrusion ou analyser les pics de trafic."
    },
    resultat: {
        description: 'Solution logicielle complète d\'extraction et de visualisation de données statistiques.',
        qualite: 5,
        details: [
            'Parsing efficace de fichiers structurés (CSV) et non-structurés (logs)',
            'Utilisation de bibliothèques spécialisées (Pandas pour le calcul, Matplotlib pour le rendu graphique)',
            'Interface console interactive permettant de filtrer les résultats par critères',
            'Génération de rapports d\'audit exportables en format image et texte',
            'Code documenté respectant les standards de programmation Python (PEP 8)'
        ]
    },
    demarche: {
        description: 'Application de la méthodologie de développement logiciel : analyse, conception, codage et test.',
        qualite: 5,
        etapes: [
            'Analyse du format source : Identification des délimiteurs, des types de données (int, string, date) et nettoyage des entrées corrompues.',
            'Conception modulaire : Découpage du programme en fonctions distinctes (lecture, traitement, affichage) pour faciliter la maintenance.',
            'Implémentation algorithmique : Développement de filtres personnalisés pour calculer des moyennes, des maximums et des fréquences d\'apparition.',
            'Visualisation de données : Transformation des tableaux de données en graphiques (histogrammes, diagrammes circulaires) pour faciliter l\'interprétation humaine.',
            'Gestion de version : Utilisation de Git pour synchroniser le code entre binômes et gérer les différentes itérations du projet.'
        ]
    },
    autoevaluation: "Ce projet a renforcé ma logique de programmation. Ma principale difficulté a été la gestion des erreurs de lecture lorsque le fichier source contenait des lignes vides ou mal formatées. J'ai résolu ce problème en implémentant des blocs 'try/except' (gestion d'exceptions) pour rendre le programme robuste. J'ai réalisé l'importance de la structure des données (listes, dictionnaires) pour optimiser le temps de traitement sur de gros fichiers.",
    adaptabilite: "La capacité à scripter en Python est un levier majeur en R&T. Je peux désormais automatiser des tâches d'administration redondantes, comme la génération hebdomadaire de rapports de performance réseau ou l'analyse automatisée de fichiers de configuration.",
    preuve: {
        description: '<a href="https://drive.google.com/drive/folders/1VCEwZeV8_RcG3ropo_G_jTAxhQRXHjsA?usp=sharing" target="_blank" class="btn-certif">Consulter le Code Source (Python)</a>',
        images: []
    }
},

'sae201': {
    title: 'SAÉ 2.01 - Construire un réseau informatique',
    subtitle: 'Déploiement d\'une Infrastructure Commutée et Routée (VLAN & Inter-VLAN)',
    competences: ['admin', 'connect'],
    semestre: 'Semestre 2',
    type: 'Groupe de 3 (Rôle : Responsable Configuration Équipements & Services)',
    contexte: {
        description: "L'enjeu de cette SAÉ était de passer de la conception théorique à l'implémentation physique d'un réseau pour une PME. Nous avons dû isoler les flux de différents services (Administration, R&D, Invités) via une segmentation de niveau 2, tout en assurant la communication contrôlée entre eux via un routage de niveau 3."
    },
    resultat: {
        description: 'Infrastructure LAN/WLAN opérationnelle sur matériel Cisco professionnel.',
        qualite: 5,
        details: [
            'Configuration avancée via Cisco IOS (Ligne de commande CLI)',
            'Mise en place de Trunking (802.1Q) et de VTP pour la diffusion des VLANs',
            'Implémentation du routage Inter-VLAN (méthode Router-on-a-Stick ou interfaces SVI)',
            'Déploiement de services essentiels : Serveur DHCP et relais DHCP (IP Helper)',
            'Rédaction d\'un dossier d\'exploitation technique et de schémas de câblage'
        ]
    },
    demarche: {
        description: 'Approche rigoureuse alternant maquettage logiciel et déploiement sur banc d\'essai physique.',
        qualite: 5,
        etapes: [
            'Conception Topologique : Définition de l\'architecture et calcul de l\'adressage IP pour chaque VLAN.',
            'Simulation Critique : Validation de la configuration sous Packet Tracer pour anticiper les erreurs de routage.',
            'Implémentation Physique : Brassage des baies, câblage des switchs (2960) et routeurs (1941), et configuration initiale (Hostname, MDP, SSH).',
            'Audit de Sécurité : Mise en place de bases de sécurité portuaire (Port-Security) pour protéger les accès réseau.',
            'Tests de Recette : Validation de la connectivité de bout en bout et isolation réelle entre les services.'
        ]
    },
    autoevaluation: "Ce projet a été une leçon de pragmatisme technique. Ma plus grande difficulté a été de diagnostiquer une absence de communication entre deux VLANs ; j'ai appris à utiliser la commande `show interface trunk` pour découvrir qu'un port avait été mal configuré, bloquant les trames taguées. Cette expérience a renforcé ma patience et ma méthodologie de dépannage (Troubleshooting) par paliers (Modèle OSI).",
    adaptabilite: "Cette SAÉ m'a donné les bases concrètes de l'administration réseau. Je suis aujourd'hui capable de configurer une infrastructure Cisco de A à Z et de comprendre les problématiques de segmentation qui sont au cœur de la cybersécurité des réseaux d'entreprise.",
    preuve: {
        description: '<a href="https://drive.google.com/drive/folders/1etInl5py98Z-ReA21WRzSgvZ9wpAHXZY?usp=sharing" target="_blank" class="btn-certif">Consulter le Dossier Technique & Schémas</a>',
        images: []
    }
},

    'sae202': {
    title: 'SAÉ 2.02 - Mesurer et caractériser un signal',
    subtitle: 'Métrologie Avancée et Analyse Spectrale des Signaux Télécoms',
    competences: ['connect', 'Télécoms'],
    semestre: 'Semestre 2',
    type: 'Binôme (Rôle : Responsable Métrologie & Instrumentation)',
    contexte: {
        description: "L'objectif de cette SAÉ était d'analyser la couche physique des transmissions à un niveau expert. Nous avons étudié comment l'information (données, voix) est modulée sur une onde porteuse et comment les imperfections du canal (bruit, distorsion) dégradent la qualité du signal reçu."
    },
    resultat: {
        description: 'Bilan de caractérisation spectrale et validation de la conformité des signaux.',
        qualite: 5,
        details: [
            'Utilisation experte de l\'analyseur de spectre et de l\'oscilloscope numérique',
            'Caractérisation de signaux périodiques et modulés (AM, FM ou numériques)',
            'Mesure de la puissance spectrale, de la bande passante occupée et du SNR',
            'Identification des harmoniques et analyse de la distorsion d\'un système',
            'Vérification de la conformité des signaux par rapport aux gabarits théoriques'
        ]
    },
    demarche: {
        description: 'Protocole expérimental rigoureux basé sur la chaîne de mesure télécom.',
        qualite: 5,
        etapes: [
            'Étude mathématique : Modélisation des signaux (séries de Fourier) pour anticiper le contenu fréquentiel.',
            'Calibration : Configuration des impédances (50 Ω) et des atténuateurs pour protéger le matériel de mesure.',
            'Acquisition : Relevé des traces spectrales et temporelles sur différents points de test de la chaîne de transmission.',
            'Analyse Critique : Comparaison des résultats réels avec les modèles théoriques pour identifier les pertes d\'insertion.',
            'Interprétation : Analyse de l\'impact du filtrage sur la forme du signal et sur l\'intégrité des données.'
        ]
    },
    autoevaluation: "Cette SAÉ a développé ma rigueur en métrologie. J'ai compris que la mesure est indissociable de l'incertitude : ma principale difficulté a été de régler le 'Span' et le 'RBW' (Resolution Bandwidth) sur l'analyseur de spectre pour isoler deux fréquences proches. En ajustant finement ces paramètres, j'ai réussi à visualiser des harmoniques qui m'étaient invisibles au départ, ce qui a validé ma compréhension du traitement du signal.",
    adaptabilite: "Ces compétences en analyse fréquentielle sont indispensables pour le diagnostic de réseaux sans fil (Wi-Fi, 5G) ou pour la validation de liaisons point-à-point où les interférences électromagnétiques peuvent bloquer la communication.",
    preuve: {
        description: '<a href="https://drive.google.com/drive/folders/143NVPE9gF8Dm6-UI1kJCkr5TYPyXzO_7?usp=sharing" target="_blank" class="btn-certif">Consulter les Comptes Rendus de Mesures</a>',
        images: []
    }
},

'sae203': {
    title: "SAÉ 2.03 - Solution informatique pour l'entreprise",
    subtitle: "Développement d'une Interface Web Dynamique de Visualisation Météo",
    competences: ['create', 'Web'],
    semestre: 'Semestre 2',
    type: 'Groupe de 4 (Rôle : Développeur JavaScript & Intégrateur de Flux)',
    contexte: {
        description: "L'objectif était de concevoir une application web capable de consommer des données météorologiques complexes issues d'une API externe. Le défi consistait à transformer des données brutes en une interface utilisateur lisible et interactive, permettant une prise de décision rapide basée sur les conditions climatiques."
    },
    resultat: {
        description: "Application web dynamique exploitant des flux de données JSON en temps réel.",
        qualite: 5,
        details: [
            "Consommation de données via une API REST (OpenWeatherMap ou similaire)",
            "Traitement et filtrage de tableaux d'objets JSON complexes en JavaScript",
            "Affichage dynamique des données dans le DOM sans rechargement de page",
            "Gestion des états de l'application (chargement, erreurs de connexion)",
            "Interface responsive adaptée aux terminaux mobiles de terrain"
        ]
    },
    demarche: {
        description: "Développement itératif focalisé sur l'intégration de services tiers et l'expérience utilisateur.",
        qualite: 5,
        etapes: [
            "Étude de l'API : Analyse de la documentation technique pour identifier les endpoints et les paramètres de requête nécessaires.",
            "Architecture Logique : Mise en place d'une structure de scripts séparant la récupération des données (Fetch) de la logique d'affichage.",
            "Parsing de données : Extraction sélective des clés JSON (température, humidité, vent) pour alimenter les composants visuels.",
            "Design UI/UX : Création d'une interface intuitive utilisant CSS Grid/Flexbox pour organiser les cartes météo.",
            "Tests et Debugging : Utilisation de la console de développement pour inspecter les réponses réseaux et valider le rendu des données."
        ]
    },
    autoevaluation: "Ce projet m'a permis de maîtriser l'asynchronisme en JavaScript. Ma principale difficulté a été de gérer le délai de réponse de l'API et les cas où certaines données étaient manquantes. J'ai appris à implémenter des vérifications de type et des valeurs par défaut pour éviter que l'interface ne 'plante', ce qui a rendu l'application beaucoup plus robuste et professionnelle.",
    adaptabilite: "Savoir manipuler des flux JSON et intégrer des API externes est une compétence transversale : c'est la base de la supervision réseau moderne, où les tableaux de bord (dashboards) consomment les données de sondes et d'équipements via des interfaces programmables.",
    preuve: {
        description: `<a href="https://github.com/MaximeAntoine14250/SAE23.git" target="_blank" class="btn-certif">Consulter le Repository GitHub</a>`,
        images: []
    }
},

   'sae204': {
    title: 'SAÉ 2.04 - Projet Intégratif',
    subtitle: 'Architecture Système et Réseau : Conception d\'une Solution d\'Entreprise Clé en Main',
    competences: ['admin', 'connect', 'create'],
    semestre: 'Semestre 2',
    type: 'Groupe de 5 (Rôle : Administrateur Système & Coordinateur Technique)',
    contexte: {
        description: "Ce projet de synthèse consistait à concevoir et déployer l'intégralité du système d'information d'une entreprise fictive. L'enjeu majeur était l'interopérabilité : faire en sorte que l'infrastructure réseau (Cisco), les serveurs (Linux/Windows) et les outils de supervision développés en interne communiquent de manière fluide et sécurisée."
    },
    resultat: {
        description: 'Écosystème informatique complet, documenté et prêt pour la production.',
        qualite: 5,
        details: [
            'Réseau multi-sites avec VLANs, routage OSPF et sécurité périmétrique',
            'Déploiement de services critiques : DNS, DHCP, Web et partage de fichiers',
            'Solution de supervision (via SNMP ou scripts) pour le monitoring temps réel',
            'Stratégie de sauvegarde et plan de reprise d\'activité (PRA)',
            'Livrable final : Dossier d\'Architecture Technique (DAT) de 40+ pages'
        ]
    },
    demarche: {
        description: 'Pilotage de projet en mode agence avec suivi des jalons (milestones) et gestion des ressources.',
        qualite: 5,
        etapes: [
            'Phase d\'Audit : Analyse du cahier des charges et inventaire des besoins matériels et logiciels.',
            'Conception Logique : Réalisation des plans d\'adressage, des diagrammes de flux et choix des OS serveurs.',
            'Déploiement Agile : Répartition du travail en pôles (Réseau, Système, Dev) avec réunions de synchronisation quotidiennes.',
            'Phase de Recette : Tests d\'intrusion, tests de charge et vérification de la haute disponibilité des services.',
            'Maintenance : Rédaction de procédures d\'exploitation pour les futurs administrateurs.'
        ]
    },
    autoevaluation: "Ce projet a été l'aboutissement de mes acquis. Ma principale réussite a été de configurer l'interaction entre nos serveurs Linux et le réseau Cisco via des relais DHCP. J'ai cependant dû faire face à un conflit de versions sur nos scripts de supervision. En utilisant Git pour isoler les changements, j'ai appris qu'une communication constante au sein de l'équipe est aussi importante que la compétence technique pour éviter les régressions.",
    adaptabilite: "Cette expérience confirme ma capacité à piloter un projet IT de bout en bout. Elle m'a appris à gérer le stress des délais et à prendre des décisions d'architecture structurantes, une compétence indispensable pour un futur ingénieur ou administrateur R&T.",
    preuve: {
        description: '<a href="https://drive.google.com/drive/folders/18wZLE7_epo6QuWtt3LlqUXMmnZEGJKTv?usp=sharing" target="_blank" class="btn-certif">Consulter le Dossier d\'Architecture (DAT)</a>',
        images: []
    }
},

'sae301_302': {
    title: 'SAÉ 3.01 & 3.02 - Projet KRYPCOM',
    subtitle: 'Déploiement d\'une Infrastructure Opérateur pour le client PolyLED',
    competences: ['admin', 'connect', 'create'],
    semestre: 'Semestre 3',
    type: 'Projet de Groupe (Rôle : Responsable Infrastructures L2 & Services Collaboratifs)',
    contexte: {
        description: "Dans la posture d'un opérateur de services (KRYPCOM), l'objectif était de répondre au cahier des charges du client PolyLED. Le projet impliquait la conception d'un backbone multi-sites, l'interconnexion via une boucle optique CWDM et le déploiement de services critiques hautement disponibles."
    },
    resultat: {
        description: 'Infrastructure opérateur complète avec cœur de réseau résilient et services fédérés.',
        qualite: 5,
        details: [
            'Architecture backbone redondante avec routage dynamique OSPF',
            'Segmentation L2 avancée et sécurisation des accès client',
            'Authentification centralisée via annuaire LDAP pour tous les services (Mail, Cloud, Chat)',
            'Maquettage et simulation de scénarios de panne pour tester la haute disponibilité',
            'Production de livrables professionnels : PTI (Plan de Tests d\'Intégration), PEE (Plan d\'Engagement Environnemental) et DIO (Dossier d\'Installation Opérateur)'
        ]
    },
    demarche: {
        description: 'Gestion de projet complexe en mode ingénierie, de la couche physique à la couche application.',
        qualite: 5,
        etapes: [
            'Dimensionnement Optique : Configuration d\'une boucle optique réelle utilisant le multiplexage CWDM (Coarse Wavelength Division Multiplexing).',
            'Virtualisation : Mise en place d\'un cluster d\'hyperviseurs Proxmox pour l\'hébergement des services clients.',
            'Configuration Réseau : Implémentation du routage inter-VLAN et du protocole OSPF pour garantir la convergence du réseau en cas de coupure.',
            'Fédération d\'Identités : Interfaçage de Nextcloud, RocketChat et iRedMail avec un serveur OpenLDAP pour une gestion unique des utilisateurs.',
            'Validation technique : Réalisation des tests de recette conformément au PTI pour valider chaque brique technologique.'
        ]
    },
    autoevaluation: "Ce projet a été le plus exigeant en termes de rigueur. Ma principale difficulté a été l'interfaçage des services web avec l'annuaire LDAP ; j'ai dû approfondir la structure des schémas LDAP pour mapper correctement les attributs utilisateurs. Cette expérience m'a appris l'importance d'une documentation précise (le DIO) pour assurer la maintenabilité d'une infrastructure de cette taille.",
    adaptabilite: "La maîtrise de technologies industrielles comme le CWDM, OSPF et la virtualisation sous Proxmox me rend directement opérationnel pour intégrer une équipe d'ingénierie réseaux chez un opérateur ou une grande entreprise.",
    preuve: {
        description: '<a href="https://drive.google.com/drive/folders/1qUbM0BkjBcMPV_PidodxChG8OU1u4EL8?usp=drive_link" target="_blank" class="btn-certif">Consulter les Livrables (PTI, PEE, DIO)</a>',
        images: []
    }
},
'sae3_cyber03': {
    title: 'SAÉ 3.Cyber.03 - Concevoir un réseau informatique sécurisé multi-sites',
    subtitle: 'Architecture Résiliente et Audit de Sécurité : Cas Pellet-SA',
    competences: ['admin', 'connect', 'create'],
    semestre: 'Semestre 3',
    type: 'Groupe de 5 (Rôle : Expert Switching L2 & Référent Schématisation)',
    contexte: {
        description: "Dans le cadre de la modernisation du SI de l'entreprise Pellet-SA, nous avons déployé une infrastructure multi-sites critique. L'enjeu était de transformer un réseau 'à plat' en une architecture segmentée et hautement disponible, capable de supporter des services Windows Server Core et Debian 13, tout en résistant à des scénarios d'attaque identifiés lors d'un audit croisé."
    },
    resultat: {
        description: 'Infrastructure durcie avec segmentation stricte et redondance de niveau 2 et 3.',
        qualite: 5,
        details: [
            'Conception d’un plan d’adressage VLSM optimisé pour 9 services métier (VLAN 120 à 700)',
            'Mise en œuvre d’un cœur de réseau redondant (Stacking 3750) avec routage Inter-VLAN',
            'Configuration avancée des commutateurs d’accès (Cisco 2960) avec agrégation Port-Channel (LACP)',
            'Services d’infrastructure : Active Directory (ADDS) sur Server Core et DNS/TFTP sur Debian 13',
            'Rapport d’audit offensif identifiant des vulnérabilités AD (Kerberoasting) et réseau (ACL)'
        ]
    },
    demarche: {
        description: 'Méthodologie d’ingénierie système et réseau intégrant une phase de test d’intrusion (Pentesting).',
        qualite: 5,
        etapes: [
            'Analyse & Schématisation : Création des diagrammes logiques et physiques détaillant les brassages et l’affectation des ports par VLAN.',
            'Déploiement L2/L3 : Configuration du protocole MSTP pour la gestion des boucles et de l’agrégation de liens pour la tolérance aux pannes physiques.',
            'Administration Système : Virtualisation sous Proxmox avec optimisation des flux via pilotes VirtIO et BIOS UEFI.',
            'Audit Croisé : Phase offensive visant à compromettre le domaine d’un autre groupe via l’énumération de services et l’exploitation de mauvaises configurations.',
            'Remédiation : Rédaction de préconisations techniques (Hardening) pour sécuriser les vecteurs d’attaque identifiés.'
        ]
    },
    autoevaluation: "Ma participation s'est concentrée sur l'architecture physique et la configuration de la couche 2. J'ai réalisé l'importance cruciale d'une documentation précise (schémas physiques) pour éviter les erreurs de brassage lors du déploiement réel. Ma plus grande difficulté technique a été la configuration du SSH et des Port-Channels sur les switchs d'accès : la moindre erreur de taggage VLAN sur un lien agrégé pouvait isoler un service entier. Cette SAÉ a renforcé ma capacité à diagnostiquer des problèmes de connectivité complexes entre le physique et le virtuel.",
    adaptabilite: "La maîtrise du déploiement de commutateurs empilés (Stack) et la compréhension des mécanismes d'attaque AD sont des compétences de haut niveau, directement exploitables en alternance ou en tant qu'administrateur système et réseau junior.",
    preuve: {
        description: '<a href="https://drive.google.com/drive/folders/1pDPYV_BiD04Fri3hPOavIxjUGPHRQcTM?usp=drive_link" target="_blank" class="btn-certif">Consulter le Dossier Pellet-SA (Schémas & Livrables)</a>',
        images: []
    }
},
};

// --- LOGIQUE D'AFFICHAGE ---

function openSAEModal(saeId) {
    const sae = saeData[saeId];
    if (!sae) {
        console.error('SAÉ non trouvée:', saeId);
        return;
    }

    let modal = document.getElementById('saeDetailModal');
    if (!modal) {
        createModalHTML();
        modal = document.getElementById('saeDetailModal');
    }

    updateModalContent(modal, sae);
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function createModalHTML() {
    const modalHTML = `
        <div id="saeDetailModal" class="modal-sae-detail">
            <div class="modal-sae-content">
                <div class="modal-sae-header">
                    <button class="modal-close-btn" onclick="closeSAEDetailModal()">&times;</button>
                    <h2 id="modal-sae-title"></h2>
                    <p id="modal-sae-subtitle"></p>
                </div>
                <div class="modal-sae-body" id="modal-sae-body"></div>
                <div class="modal-sae-footer">
                    <div class="modal-meta">
                        <span class="modal-semestre"></span>
                        <span class="modal-type"></span>
                    </div>
                </div>
            </div>
        </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    document.getElementById('saeDetailModal').addEventListener('click', (e) => {
        if (e.target.id === 'saeDetailModal') closeSAEDetailModal();
    });
}

function updateModalContent(modal, sae) {
    modal.querySelector('#modal-sae-title').textContent = sae.title;
    modal.querySelector('#modal-sae-subtitle').textContent = sae.subtitle;
    
    const body = modal.querySelector('#modal-sae-body');
    const generateStars = (r) => '★'.repeat(r) + '☆'.repeat(5-r);
    const getRatingText = (r) => ({1:'Insuffisant', 2:'Faible', 3:'Correct', 4:'Bien', 5:'Excellent'}[r]);

    body.innerHTML = `
        <div class="evaluation-section">
            <h3><i class="fas fa-info-circle"></i> Contexte du projet</h3>
            <p>${sae.contexte.description}</p>
        </div>

        <div class="evaluation-section">
            <h3><i class="fas fa-trophy"></i> Résultat et qualité</h3>
            <div class="quality-rating">
                <div class="stars">${generateStars(sae.resultat.qualite)}</div>
                <span class="rating-text">${getRatingText(sae.resultat.qualite)}</span>
            </div>
            <p>${sae.resultat.description}</p>
            <ul>${sae.resultat.details.map(d => `<li>${d}</li>`).join('')}</ul>
        </div>

        <div class="evaluation-section">
            <h3><i class="fas fa-route"></i> Démarche</h3>
            <div class="quality-rating">
                <div class="stars">${generateStars(sae.demarche.qualite)}</div>
                <span class="rating-text">${getRatingText(sae.demarche.qualite)}</span>
            </div>
            <p>${sae.demarche.description}</p>
            <h4>Étapes :</h4>
            <ul>${sae.demarche.etapes.map(e => `<li>${e}</li>`).join('')}</ul>
        </div>

        <div class="evaluation-section">
            <h3><i class="fas fa-user-check"></i> Autoévaluation</h3>
            <p>${sae.autoevaluation}</p>
        </div>

        <div class="evaluation-section">
            <h3><i class="fas fa-sync-alt"></i> Adaptabilité</h3>
            <p>${sae.adaptabilite}</p>
        </div>

        <div class="evaluation-section">
            <h3><i class="fas fa-camera"></i> Preuves</h3>
            <p>${sae.preuve.description}</p>
        </div>`;
    
    modal.querySelector('.modal-semestre').innerHTML = `<i class="fas fa-calendar-alt"></i> ${sae.semestre}`;
    modal.querySelector('.modal-type').innerHTML = `<i class="fas fa-users"></i> ${sae.type}`;
}

function closeSAEDetailModal() {
    const modal = document.getElementById('saeDetailModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Rendre les fonctions accessibles globalement
window.openSAEModal = openSAEModal;
window.closeSAEDetailModal = closeSAEDetailModal;