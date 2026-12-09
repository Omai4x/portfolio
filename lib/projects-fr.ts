import type { Project } from "./projects";

type Copy = Pick<Project, "summary" | "overview" | "highlights" | "role">;

/** French copy for each project, keyed by slug. Technical names stay as they are. */
export const projectsFr: Record<string, Copy> = {
  "hellena-hms": {
    role: "Ingénieur principal",
    summary: "Le système de gestion qui fait tourner l'hôpital Hellena, de l'admission à la facturation.",
    overview:
      "Un système de gestion hospitalière typé et pensé pour le cloud. Le personnel travaille dans une seule appli : dossiers cliniques, soins infirmiers, laboratoire, radiologie, pharmacie, admissions, chirurgie, facturation et rapports. Les patients ont leur propre portail.",
    highlights: [
      "Portail patient et appli du personnel dans une seule base Next.js, avec Convex comme backend temps réel",
      "Accès par rôle pour chaque service, avec un guide pas à pas et un manuel PDF illustré par rôle",
      "Une console de reprise après sinistre déployée sur son propre sous-domaine",
      "Monorepo pnpm + Turborepo avec des schémas Zod partagés, testé avec Vitest et convex-test",
    ],
  },
  hustla: {
    role: "Design & développement",
    summary: "Une marketplace de proximité au Nigeria : achetez auprès de vendeurs proches, avec paiement sous séquestre.",
    overview:
      "Les acheteurs trouvent des vendeurs près de chez eux, commandent et paient sous séquestre ; les vendeurs gèrent leur boutique depuis leur téléphone ; les opérateurs supervisent la plateforme depuis une interface web. Trois applis partagent un seul backend Convex.",
    highlights: [
      "Appli mobile Expo pour acheteurs et vendeurs, et panneau d'administration Next.js pour les opérateurs",
      "Le client n'est jamais cru sur parole : les prix sont calculés côté serveur et chaque paiement Paystack est vérifié côté serveur",
      "Un design system partagé entre l'appli mobile et le prototype web",
    ],
  },
  neocalc: {
    role: "Développeur solo",
    summary: "Une calculatrice qui gère aussi l'argent : 162 devises hors ligne et un partage d'addition au centime près.",
    overview:
      "Une calculatrice Android avec un clavier scientifique qui respecte la priorité des opérations, une conversion de devises qui fonctionne hors ligne, des conversions d'unités et un partage d'addition. Sans compte, sans statistiques, sans publicité ni traceurs.",
    highlights: [
      "162 devises plus Bitcoin, Ethereum et l'or, mises en cache pour répondre même sans réseau au démarrage",
      "Saisie en langage courant comme « 300 dollars en naira » ou « 20 % de 45 », et lecture des prix à l'appareil photo",
      "Widget d'écran d'accueil, raccourci dans les réglages rapides et alertes de taux en arrière-plan",
      "Couverte par 205 tests unitaires",
    ],
  },
  "riche-ou-rien": {
    role: "Design & développement",
    summary: "Une vitrine numérique bilingue qui transforme les visiteurs des réseaux sociaux en commandes WhatsApp.",
    overview:
      "Une vitrine mobile en français et en anglais pour une marque de mode de Cotonou. Les visiteurs parcourent les collections et commandent sur WhatsApp ; l'équipe gère commandes, clients et catalogue depuis un espace privé.",
    highlights: [
      "Espace équipe avec rôles admin et staff, vérifiés côté serveur puis par Convex à chaque requête",
      "Catalogue, collections, commandes, clients et statistiques dans un seul tableau de bord",
      "Photos servies par Cloudinary, animations avec Framer Motion et Lenis",
    ],
  },
  "hellena-hospital": {
    role: "Design & développement",
    summary: "Le site public de l'hôpital Hellena : services, départements et demandes de rendez-vous.",
    overview:
      "Un site rapide et rassurant qui aide les patients à trouver les services, les départements et les contacts, et à prendre rendez-vous.",
    highlights: [
      "Accès direct au contact d'urgence et à la prise de rendez-vous",
      "Des pages réactives et bien référencées pour chaque service",
    ],
  },
  "averion-hair": {
    role: "Développeur principal",
    summary: "Une boutique de cheveux bruts haut de gamme, reconstruite hors de WordPress, avec authentification par QR code.",
    overview:
      "La refonte complète de la plateforme e-commerce Averion Hair, de WordPress et WooCommerce vers une stack moderne prête à évoluer.",
    highlights: [
      "Authentification et enregistrement des produits par QR code contre la contrefaçon",
      "Programme de fidélité VIP à paliers (Bronze, Argent, Or)",
      "Panneau d'administration avec rôles admin et staff, et paiement via plusieurs prestataires",
    ],
  },
  techlix: {
    role: "Développeur principal",
    summary: "Le site de Techlix Inc et de ses activités, avec un tableau de bord qui modifie chaque page.",
    overview:
      "Un site Next.js dont tout le contenu se modifie depuis un tableau de bord. Chaque enregistrement met à jour le site en direct, et les articles programmés se publient seuls.",
    highlights: [
      "Tableau de bord construit avec shadcn/ui, protégé par Clerk avec vérification des rôles dans Convex",
      "Affiche un contenu intégré tant que le backend n'est pas connecté",
    ],
  },
  mechandme: {
    role: "Développeur principal · Techlix Inc",
    summary: "L'assistance routière en une appli : les conducteurs trouvent mécaniciens et dépanneuses à proximité.",
    overview:
      "Une marketplace pour trois publics : les conducteurs qui ont besoin d'une réparation ou d'un dépannage, les mécaniciens et garages, et les dépanneurs. Le conducteur compare les prestataires proches, discute, demande une intervention et la suit en direct.",
    highlights: [
      "Inscription des prestataires avec vérification KYC, bouton de disponibilité et suivi d'intervention",
      "Des tableaux de bord dédiés pour la disponibilité, les demandes, les interventions et les avis",
    ],
  },
  vault: {
    role: "Développeur solo",
    summary: "Une appli de finances personnelles privée et hors ligne, native sur Android et iPhone.",
    overview:
      "Vault montre exactement où est votre argent et où il part, entre espèces, banque et mobile money, en XOF et en NGN. Sans cloud, sans compte, sans statistiques, et entièrement utilisable hors ligne.",
    highlights: [
      "Kotlin natif sur Android et Swift sur iOS, vérifiés contre un même jeu de règles monétaires",
      "Fonctionne entièrement hors ligne : la seule fonction réseau est un taux de change en direct, activé au choix, et les sauvegardes sont des fichiers chiffrés exportés par l'utilisateur",
      "Anglais et français dès le premier jour",
    ],
  },
  campusping: {
    role: "Réalisé chez NeoWeb Services",
    summary: "Un assistant de rappels et d'études pour les étudiants nigérians, qui fonctionne entièrement sur le téléphone.",
    overview:
      "Rappels pour devoirs, contrôles, examens et frais de scolarité, emploi du temps, bibliothèque de PDF de cours, calcul de moyenne et suivi d'assiduité, sans compte ni connexion réseau.",
    highlights: [
      "Des alertes façon réveil qui sonnent par-dessus l'écran verrouillé, avec rappel",
      "Lecteur PDF avec marque-pages, notes et export",
      "Widgets d'écran d'accueil pour les échéances et les cours du jour",
    ],
  },
  djos: {
    role: "Design & développement",
    summary: "Site, CMS d'administration et registre IMEI pour une boutique de téléphones à Cotonou.",
    overview:
      "Une boutique en ligne pour un vendeur de téléphones à Akpakpa, Cotonou, avec un CMS d'administration et Djos Trace, un registre pour vérifier les téléphones par IMEI.",
    highlights: ["Catalogue et services gérés depuis le CMS", "Registre IMEI Djos Trace"],
  },
  averion: {
    role: "Design & développement",
    summary: "Le site de marque et de services d'Averion, un cabinet en systèmes d'entreprise.",
    overview:
      "Un site de marque pour Averion, qui conçoit et optimise les systèmes d'entreprise pour la tech, la logistique, le e-commerce et la santé.",
    highlights: ["L'identité de la marque déclinée dans un site React rapide d'une seule page"],
  },
  "gralex-logistique": {
    role: "Design & développement",
    summary: "Un site de huit pages pour une société de logistique du corridor ouest-africain.",
    overview:
      "Un site vitrine pour une société de livraison active au Bénin, au Nigeria et en Afrique de l'Ouest, réalisé en HTML, CSS et JavaScript.",
    highlights: [
      "Suivi d'expédition simulé en temps réel et formulaire de devis validé",
      "Galerie filtrable, blog avec recherche et FAQ des services",
    ],
  },
  "sarl-nas": {
    role: "Design & développement",
    summary: "Un site de démonstration en français pour une société d'envoi de colis entre l'Europe et le Bénin.",
    overview: "Une démo client réalisée en un après-midi : services, suivi de colis et demandes de devis.",
    highlights: ["Recherche de suivi de colis et appel à l'action pour un devis", "Réalisé sans framework ni outil de build"],
  },
  swiftdrop: {
    role: "Développeur full-stack",
    summary: "Une plateforme de livraison de colis en temps réel, avec suivi en direct et affectation instantanée.",
    overview: "Une plateforme logistique pour affecter les coursiers et suivre les colis en temps réel.",
    highlights: ["Suivi en direct via Socket.IO", "Flux d'affectation et de livraison adossé à PostgreSQL"],
  },
  "university-result-management-system": {
    role: "Développeur full-stack",
    summary: "Un système par rôles pour gérer les dossiers académiques, des notes aux relevés.",
    overview:
      "Un système de gestion des résultats pour les universités, avec des espaces distincts pour l'administration, les enseignants et les étudiants : calcul des résultats, notation et dossiers académiques.",
    highlights: [
      "Accès par rôle pour administrateurs, enseignants et étudiants",
      "Authentification sécurisée et mises à jour en temps réel",
      "Calcul automatique des résultats et génération des relevés",
    ],
  },
};
