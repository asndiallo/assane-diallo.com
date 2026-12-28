import type { Dictionary } from "./en.ts";

const nb = " "; // French typography: non-breaking space before ? ! :

/** French copy. Same keys as en.ts, checked by the type. */
export const fr: Dictionary = {
  lang: "fr",
  colon: `${nb}:`,
  quoted: (text) => `«${nb}${text}${nb}»`,
  newTab: "(s'ouvre dans un nouvel onglet)",
  photoAlt: "Assane Diallo, avec des lunettes rondes et un col roulé bleu marine",
  nav: {
    label: "Principal",
    skip: "Aller au contenu principal",
    projects: "Projets",
    work: "Réalisations",
    resources: "Guides",
    about: "À propos",
  },
  language: {
    switchTo: "English",
    /** Same, on the narrowest phones. */
    switchToShort: "EN",
    switchLabel: "Read this page in English",
    switchLang: "en",
  },
  theme: {
    label: "Thème",
    system: "Système",
    light: "Clair",
    dark: "Sombre",
  },
  cta: {
    email: "M'écrire",
  },
  footer: {
    tagline: "Ingénieur logiciel. English et français.",
    privacy: "Confidentialité",
    groups: {
      work: "Travaux",
      checklist: "Checklist fiche Google",
      reviewLink: "Votre lien d'avis Google",
      allResources: "Tous les guides et outils gratuits",
      free: "Ressources gratuites",
      about: "À propos",
    },
  },
  home: {
    meta: {
      title: "Assane Diallo, ingénieur logiciel : Rails, Node.js, Python",
      ogSubtitle: "Ruby on Rails, Node.js, Python, React Native, Kotlin",
      description:
        "Ingénieur logiciel, master en Data Engineering et IA. Projets en Ruby on Rails, Node.js, Python, PostgreSQL, React Native et Kotlin.",
    },
    hero: {
      h1: "Je suis Assane. Je crée des API, des applications et des sites web.",
      subhead:
        "Je suis ingénieur logiciel, avec un master en Data Engineering et IA. J'aime les API robustes, les systèmes qui passent à l'échelle et les applications qui ne cassent pas quand les utilisateurs font des choses inattendues.",
      projects: "Voir mes projets",
    },
    projects: {
      h2: "Quelques projets",
      earlierH2: "Projets plus anciens",
      stack: "Technologies",
      items: [
        {
          name: `Zapitch${nb}: un lecteur TV pensé pour la télécommande`,
          body: "Un lecteur multimédia open source pour Android TV et Google TV. Il se connecte au fournisseur que vous payez déjà et n'inclut aucune chaîne. Profils, guide des programmes, films et séries avec reprise de lecture, et connexion saisie depuis le téléphone avec un QR code. Vos identifiants sont chiffrés avec le keystore de l'appareil, et il n'y a aucun outil de mesure d'audience.",
          stack: ["Kotlin", "Android TV", "GPL-3.0"],
          link: {
            href: "https://github.com/asndiallo/zapitch",
            label: "Code de Zapitch sur GitHub",
          },
        },
        {
          name: `YoBool${nb}: partager l'espace libre de ses bagages`,
          body: `Une plateforme entre particuliers pour partager l'espace libre dans ses bagages. Un peu comme Airbnb, mais pour la place qui reste dans votre valise. J'ai créé le backend avec Rails 7 en mode API, l'authentification, le contrôle d'accès, les paiements Stripe Connect et l'application React Native.`,
          stack: ["Ruby on Rails", "PostgreSQL", "React Native", "Docker"],
        },
        {
          name: `IntelliAPI${nb}: des modèles de ML accessibles`,
          body: "Un framework REST basé sur Django qui met des modèles de machine learning derrière des endpoints simples. Un modèle doit être facile à utiliser, pas seulement facile à créer.",
          stack: ["Django", "Python", "REST API"],
        },
      ],
      earlier: [
        {
          name: `AIclinix${nb}: l'IA pour la santé`,
          body: "Une application Rails qui aide les professionnels de santé avec des diagnostics assistés par IA.",
        },
        {
          name: `Pantry Pal${nb}: un assistant de cuisine IA`,
          body: "Des suggestions de recettes à partir des ingrédients que vous avez déjà, avec GPT-3.5 d'OpenAI.",
          link: {
            href: "https://github.com/asndiallo/pantry-pal-server",
            label: "Code du serveur Pantry Pal sur GitHub",
          },
        },
        {
          name: "Express Food",
          body: `Un projet d'école de mon master à Paris${nb}: une application de livraison de repas. J'ai créé le backend avec Django et MongoDB.`,
          link: {
            href: "https://github.com/asndiallo/express-food",
            label: "Code d'Express Food sur GitHub",
          },
        },
      ],
    },
    proof: {
      h2: "Des sites pour de petites entreprises",
      body: "Je crée aussi des sites et je m'occupe du référencement local de petites entreprises. Celui-ci est en ligne, avec des chiffres validés par la propriétaire.",
      allWork: "Voir toutes les réalisations",
    },
    about: {
      h2: "Qui je suis",
      body: "Je m'appelle Assane. Je suis ingénieur logiciel, avec un master en Data Engineering et IA. J'ai créé et développé une boutique en ligne d'environ 800 pages grâce au référencement naturel, sans publicité payante. Je parle français et anglais.",
      more: "En savoir plus",
    },
    contact: {
      h2: "Me contacter",
      body: "Écrivez-moi par e-mail, ou retrouvez-moi sur LinkedIn ou GitHub.",
      privacy: "Comment je traite vos informations",
    },
  },
  work: {
    meta: {
      title: "Réalisations : sites et SEO local | Assane Diallo",
      description:
        "De vrais projets pour des petites entreprises : ce que j'ai créé et ce qui a changé. Publiés avec l'accord de chaque propriétaire.",
    },
    h1: "Réalisations",
    lead: "De vrais projets, publiés avec l'accord de chaque propriétaire. Je ne partage que les chiffres qu'il a validés.",
    empty: "Je rédige mes études de cas.",
  },
  caseStudy: {
    title: (business, location) => `${business}, ${location}${nb}: ce qui a changé`,
    metaTitle: (business) => `${business}${nb}: étude de cas | Assane Diallo`,
    readMore: (business) => `Voir ce qui a changé pour ${business}`,
    readShort: "Lire l'étude de cas",
    visit: (business) => `Visiter le site de ${business}`,
    all: "Toutes les réalisations",
    facts: "Le projet en bref",
    services: "Services",
    results: "Résultats",
    source: "Source",
    inProgress: "En cours",
    quoteTranslated: "Traduit de l'anglais.",
    inProgressNote:
      "Ce projet est en cours. J'ajouterai les résultats ici quand il y aura assez de données et que le propriétaire les aura validés.",
    home: "Accueil",
  },
  guide: {
    label: "Guide gratuit",
    reviewed: (date: string) =>
      `Vérifié pour la dernière fois sur les pages de Google et des autres sources le ${date}.`,
    nextH2: "Vérifiez votre propre fiche",
    next: "La checklist gratuite couvre le reste de votre fiche Google. Elle prend environ 10 minutes, sans inscription.",
    listing: {
      name: "Le nom de votre entreprise",
      open: "Ouvert",
      closes: `Ferme à 19${nb}h`,
      reviews: "Avis récents",
    },
    checklist: "Ouvrir la checklist Google gratuite",
    summaryH2: "En 30 secondes",
    toc: "Sur cette page",
    callouts: { do: "À faire", saw: "Ce que j'ai vu" },
    sources: "Sources",
    backToText: (n: string) => `Retour au texte (source ${n})`,
    anatomy: {
      h2: "Ce que les clients voient en premier",
      caption: "Illustration, pas une vraie entreprise. Les numéros renvoient à la liste.",
      parts: [
        "Les étoiles et le nombre d'avis : les avis récents comptent le plus.",
        "Ouvert maintenant, et l'heure de fermeture : des horaires faux vous font sortir du filtre « Ouvert ».",
        "Une ligne qui correspond à la recherche : un plat de votre menu, un style ou un avis.",
        "Les boutons : appeler, commander ou réserver, itinéraire. Chacun doit marcher sur téléphone.",
      ],
    },
  },
  aboutPage: {
    meta: {
      title: "À propos d'Assane Diallo | Ingénieur logiciel",
      description:
        "Je m'appelle Assane. Je suis ingénieur logiciel, avec un master en Data Engineering et IA. Je travaille en français et en anglais.",
    },
    h1: "À propos",
    paragraphs: [
      "Je m'appelle Assane. Je suis ingénieur logiciel, avec un master en Data Engineering et IA. Je travaille avec Ruby on Rails, Node.js, Python, PostgreSQL, React Native et Kotlin.",
      "J'ai créé et développé une boutique en ligne d'environ 800 pages grâce au référencement naturel, sans publicité payante.",
      `Je crée aussi des sites pour de petites entreprises. Tout a commencé en famille${nb}: ma cousine est coiffeuse et ma sœur gère une boutique de vêtements en ligne, et toutes les deux font un excellent travail que trop peu de gens parviennent à trouver.`,
      "Ce que j'ai appris sur Google et la recherche locale se trouve dans les guides gratuits de ce site.",
      "Je travaille en français et en anglais.",
    ],
    moreLabel: "Mon travail, et où me trouver",
    projectsLink: "Projets logiciels",
  },
  privacy: {
    meta: {
      title: "Confidentialité | Assane Diallo",
      description:
        "Ce que ce site collecte (pas de cookies, pas de publicité) et ce que je fais de vos informations quand vous m'écrivez.",
    },
    h1: "Confidentialité",
    lead: "Pas de cookies, pas de publicité, pas de suivi d'un site à l'autre. Quand vous m'écrivez, j'utilise vos informations uniquement pour vous répondre et, si nous travaillons ensemble, pour faire le travail.",
    updated: "Dernière mise à jour",
    site: {
      h2: "Ce que ce site collecte",
      paragraphs: [
        `Rien qui permette de vous identifier. Cloudflare Web Analytics compte les visites sans cookies${nb}: la page vue, le site d'où vous venez, votre type de navigateur et d'appareil, et votre pays. Il ne vous suit pas sur d'autres sites.`,
        `Cloudflare héberge aussi ce site${nb}: il traite donc les données techniques dont tout site a besoin pour vous envoyer une page, comme votre adresse IP.`,
        "Si vous choisissez une langue ou un thème de couleur, ce choix est enregistré dans votre propre navigateur et ne m'est jamais envoyé.",
      ],
    },
    contact: {
      h2: "Quand vous m'écrivez",
      body: "Je reçois votre adresse et votre message. Ma messagerie est hébergée par Zoho Mail. Je ne vends pas vos informations, je ne les partage pas à des fins publicitaires et je ne vous inscris à aucune liste de diffusion.",
    },
    keep: {
      h2: "Combien de temps je les garde",
      body: `Tant que nous échangeons ou travaillons ensemble. Si nous ne travaillons finalement pas ensemble, je supprime nos messages et vos informations dans les 12 mois suivant notre dernier échange. Sinon, je garde ce dont le travail a besoin, ainsi que les factures et les données de facturation aussi longtemps que la loi fiscale l'exige (au Texas, au moins 4${nb}ans).`,
    },
    rights: {
      h2: "Consulter, corriger ou supprimer vos informations",
      body: "Vous pouvez me demander à tout moment ce que je détiens sur vous, ou de le corriger ou de le supprimer. Cela vaut aussi si vous m'avez déjà contacté par WhatsApp ou par la page de réservation.",
    },
    services: {
      h2: "Services utilisés",
      intro: `Chacun a sa propre politique de confidentialité${nb}:`,
    },
  },
  checklist: {
    meta: {
      title: "Checklist gratuite pour votre fiche Google | Assane Diallo",
      description: `Vérifiez votre fiche Google comme vos clients la voient${nb}: accès, horaires, photos, avis, tarifs. Environ 10 minutes, gratuit, sans inscription.`,
    },
    h1: "Checklist de votre fiche Google",
    lead: (count) =>
      `${count} points à vérifier sur votre fiche d'établissement Google, celle que les gens voient avant de vous appeler. Environ 10 minutes sur votre téléphone. Gratuit, sans inscription.`,
    honesty:
      "Cette checklist vous dit quoi vérifier, pas quoi acheter. Personne ne peut honnêtement vous garantir une position sur Google, et je ne le fais pas.",
    mustHave: "À corriger d'abord",
    mustHaveNote: `Les points marqués «${nb}À corriger d'abord${nb}» vous font perdre des clients dès qu'ils sont faux. Commencez par eux.`,
    sections: [
      {
        h2: `1. Première impression${nb}: ce que voit un client qui vous cherche`,
        items: [
          {
            must: true,
            title: "Vous pouvez vous connecter et modifier votre fiche vous-même.",
            body: "Si un ancien employé, un proche ou une agence l'a créée, demandez-leur de vous ajouter comme propriétaire. Tant que vous ne pouvez pas la modifier, rien d'autre sur cette liste ne peut être corrigé.",
          },
          {
            title: "Le nom est écrit comme vos clients vous connaissent.",
            body: `Sans mots-clés ajoutés comme «${nb}meilleures tresses de la ville${nb}». Les règles de Google l'interdisent, et cela peut faire suspendre une fiche.`,
          },
          {
            title: "Votre catégorie principale est la plus précise possible.",
            body: `Par exemple «${nb}Restaurant mexicain${nb}», pas seulement «${nb}Restaurant${nb}». Ajoutez ensuite les autres catégories qui correspondent vraiment à votre activité.`,
          },
          {
            must: true,
            title: "Au moins une vraie photo de votre travail, de votre équipe ou de votre lieu.",
            body: "Pas seulement un logo ou une image d'illustration. De vraies photos montrent à un inconnu que vous existez vraiment, avant qu'il appelle.",
          },
          {
            title: "Votre description dit ce que vous faites, pour qui et où.",
            body: "Avec vos propres mots. Pas de texte copié d'un autre site.",
          },
        ],
      },
      {
        h2: `2. Peut-on vous joindre${nb}?`,
        items: [
          {
            must: true,
            title: "Vos horaires sont justes, jours fériés compris.",
            body: "Utilisez les horaires exceptionnels pour les jours fériés. Des horaires faux, c'est le moyen le plus rapide de perdre un client qui s'est déplacé.",
          },
          {
            must: true,
            title: "Le numéro de téléphone fonctionne, et c'est celui auquel vous répondez.",
            body: "Appelez-le depuis un autre téléphone pour en être sûr.",
          },
          {
            must: true,
            title: "Il y a un moyen simple d'appeler ou de réserver.",
            body: "Un bouton d'appel, un lien de réservation, ou les deux. Si vous prenez les réservations sur un autre site, le lien y mène directement, pas vers votre page d'accueil.",
          },
          {
            title: "Le lien vers votre site fonctionne et ouvre une page utile.",
            body: `Services, tarifs ou réservation${nb}: ce que le client cherche. Pas une page morte.`,
          },
          {
            title: "Le repère sur Google Maps est bien devant votre porte.",
            body: "Et l'adresse est juste. Si c'est vous qui vous déplacez chez vos clients, votre zone desservie est renseignée et votre adresse personnelle est masquée.",
          },
        ],
      },
      {
        h2: `3. Confiance${nb}: pourquoi un inconnu vous choisit plutôt que le voisin`,
        items: [
          {
            title: "Au moins un avis des 3 derniers mois.",
            body: `Des avis anciens uniquement donnent l'impression que l'entreprise est fermée. Demandez à tous vos clients, pas seulement aux satisfaits, et ne payez jamais ni n'offrez de réduction contre un avis${nb}: Google interdit les deux.`,
          },
          {
            title: "Chaque avis a une réponse.",
            body: "Remerciez pour les bons. Répondez aux mauvais calmement, en public.",
          },
          {
            title: "Vos tarifs, ou une fourchette de prix, sont faciles à trouver.",
            body: `Sur votre fiche, votre site ou vos publications. «${nb}Appelez pour le prix${nb}» partout vous coûte des appels.`,
          },
          {
            title: "Vos attributs sont renseignés.",
            body: `Par exemple${nb}: entreprise détenue par une personne noire ou par une femme, entrée accessible en fauteuil roulant, moyens de paiement acceptés. Ils aident les bons clients à vous trouver.`,
          },
          {
            title: "Quelque chose de nouveau dans le dernier mois.",
            body: "Une publication, une photo, une offre. Une fiche qui n'a pas bougé depuis un an a l'air abandonnée.",
          },
        ],
      },
      {
        h2: "4. Trouvé par de nouveaux clients",
        items: [
          {
            title: "Vous apparaissez quand vous cherchez comme un nouveau client.",
            body: `Sur votre téléphone, essayez «${nb}[votre service] près de moi${nb}» ou «${nb}[votre service] [votre ville]${nb}», pas le nom de votre entreprise. C'est cette recherche qui amène les gens qui ne vous connaissent pas encore.`,
          },
          {
            title: "Vos services sont listés sur votre fiche.",
            body: "Avec les mots que vos clients tapent vraiment, pas seulement vos propres noms.",
          },
          {
            title: "Votre nom, téléphone et site sont les mêmes partout.",
            body: "Sur Google, Facebook, Instagram, Yelp et votre site. Un ancien numéro sur Yelp envoie vos clients au mauvais endroit, et des informations différentes ne vous aident pas sur Google.",
          },
          {
            title: "Votre entreprise n'a qu'une seule fiche Google.",
            body: "Cherchez votre nom sur Google Maps. Une ancienne fiche avec une ancienne adresse ou un ancien numéro divise vos avis et envoie les gens au mauvais endroit.",
          },
        ],
      },
      {
        h2: "5. Ce que disent les assistants IA comme ChatGPT",
        items: [
          {
            title: "Vous avez posé à ChatGPT les questions de vos clients.",
            body: `Essayez «${nb}[votre service] in [votre ville]${nb}», puis demandez-lui ce qu'il sait de votre entreprise, par son nom. Vérifiez les horaires, le téléphone et l'adresse qu'il donne. S'ils sont faux, corrigez-les à la source${nb}: votre site et vos fiches, Yelp compris. ChatGPT les lit.`,
          },
          {
            title: "Si ChatGPT a déjà une fiche pour votre entreprise, vous l'avez revendiquée.",
            body: "C'est gratuit, depuis votre propre compte ChatGPT, pour les entreprises aux États-Unis qui ont déjà une fiche. La revendiquer vous permet de garder vos informations exactes. Ça ne pousse pas ChatGPT à vous recommander davantage, et personne ne peut promettre ce que dira une IA.",
          },
        ],
      },
    ],
    score: {
      h2: "Votre score",
      live: (checked, total) => `${checked} sur ${total} cochés.`,
      mustLeft: (left) =>
        left === 1
          ? `Il reste 1 point «${nb}À corriger d'abord${nb}»${nb}: commencez par lui.`
          : `Il reste ${left} points «${nb}À corriger d'abord${nb}»${nb}: commencez par eux.`,
      range: (from, to) => `${from} à ${to} cochés`,
      under: (n) => `Moins de ${n}`,
      good: "En bonne forme. Continuez avec les avis et les publications.",
      fair: `Quelques corrections rapides se verront vite. Commencez par les points «${nb}À corriger d'abord${nb}», puis répondez à un avis.`,
      poor: `Votre fiche vous coûte probablement des appels. Corrigez les points «${nb}À corriger d'abord${nb}», puis descendez dans la liste.`,
    },
  },
  resources: {
    meta: {
      title: "Guides et outils Google gratuits | Assane Diallo",
      description: `Gratuit, sans inscription${nb}: une checklist pour votre fiche Google, votre lien et QR code d'avis, et un guide pour votre type d'entreprise.`,
    },
    h1: "Guides et outils gratuits",
    lead: "Tout est gratuit, sans inscription. Vérifiez votre fiche Google vous-même, récupérez votre lien d'avis et lisez le guide écrit pour votre type d'entreprise.",
    tools: "Des outils à utiliser dès aujourd'hui",
    guides: "Guides par type d'entreprise",
  },
  reviewLink: {
    meta: {
      title: "Votre lien et QR code d'avis Google | Assane Diallo",
      description: `Où trouver le lien et le QR code gratuits que Google crée pour recevoir des avis, où les utiliser et les règles à suivre. 5 minutes, sans inscription.`,
    },
    h1: "Votre lien et votre QR code d'avis Google",
    lead: "Google crée un lien et un QR code qui ouvrent directement le formulaire d'avis de votre entreprise. Ils sont gratuits et se récupèrent en 5 minutes environ. Voici où les trouver, où les utiliser et les règles à suivre.",
    honesty:
      "Pas besoin d'application ni d'outil payant pour ça. Google vous donne les deux, et personne ne peut vous vendre de meilleurs avis.",
    steps: {
      h2: "1. Récupérez le lien et le QR code",
      items: [
        "Utilisez un ordinateur. Pour l'instant, Google ne crée le QR code que dans un navigateur d'ordinateur, pas sur téléphone.",
        "Connectez-vous avec le compte Google qui gère votre fiche, et ouvrez votre fiche d'établissement.",
        `Choisissez «${nb}Lire les avis${nb}», puis «${nb}Obtenir plus d'avis${nb}».`,
        `Pour copier le lien, choisissez «${nb}Copier${nb}». Collez-le à un endroit que vous retrouverez sur votre téléphone, comme une note ou un message à vous-même.`,
        `Pour enregistrer le QR code, faites un clic droit dessus et choisissez «${nb}Enregistrer l'image sous…${nb}».`,
      ],
      access: `Vous ne pouvez pas modifier votre fiche${nb}? Réglez ça d'abord${nb}: c'est le premier point de la`,
      accessLink: "checklist fiche Google",
      share: `Utilisez ce lien, pas le bouton Partager de Google Maps${nb}: celui-là ouvre votre fiche, et le client doit encore trouver où écrire un avis.`,
      checked: "Étapes vérifiées sur la page d'aide de Google le 17 novembre 2026.",
      source: "Page d'aide de Google (en anglais)",
      changes: `Google renomme souvent ses boutons${nb}: si l'un d'eux est différent, cherchez «${nb}avis${nb}» sur votre fiche.`,
    },
    where: {
      h2: "2. Où l'utiliser",
      items: [
        "Dans un SMS ou un message WhatsApp juste après la visite, quand le souvenir est frais.",
        "Sur les reçus et les factures.",
        "Imprimé près de la caisse, sur les tables ou à l'entrée.",
        "À la fin d'un e-mail de remerciement ou d'une conversation avec un client.",
      ],
      messageIntro: `Un court message à copier, puis à adapter à votre façon de parler${nb}:`,
      messages: [
        {
          lang: "en",
          label: "En anglais, pour la plupart de vos clients",
          text: "Thank you for choosing [your business]! If you have a minute, a review on Google helps other people find us: [your link]",
        },
        {
          lang: "fr",
          label: "En français",
          text: `Merci d'avoir choisi [votre entreprise]${nb}! Si vous avez une minute, un avis sur Google aide d'autres personnes à nous trouver${nb}: [votre lien]`,
        },
      ],
    },
    rules: {
      h2: "3. Les règles de Google",
      intro:
        "Google supprime les avis qui enfreignent ces règles. Elles s'appliquent à vous et à toute personne qui travaille pour vous.",
      items: [
        "Demandez à tous vos clients de la même façon, pas seulement à ceux dont vous savez qu'ils sont satisfaits.",
        "Pas de réduction, de cadeau ni de service offert en échange d'un avis, même honnête.",
        "Ne dites pas aux clients quoi écrire, et ne fixez pas à votre équipe un nombre d'avis à obtenir.",
        "Pas d'avis écrits par vous-même, votre équipe ou toute personne payée par l'entreprise.",
      ],
      source: "Règles de Google sur les avis (en anglais)",
    },
  },
};
