export type Lang = "fr" | "en";

type Line = { title: string; body: string };
type Step = { num: string; title: string; body: string };
type Universe = { title: string; items: string[] };

export type Discipline = {
  id: string;
  name: string;
  line: string;
  body: string;
  image: string;
  alt: string;
  tags: string[];
};

export type Copy = {
  skip: string;
  meta: {
    homeTitle: string;
    description: string;
    aboutTitle: string;
    aboutDescription: string;
    clubTitle: string;
    clubDescription: string;
    osTitle: string;
    osDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
  nav: {
    primary: string;
    mobile: string;
    club: string;
    experience: string;
    os: string;
    about: string;
    membership: string;
    waitlist: string;
    openMenu: string;
    closeMenu: string;
    language: string;
  };
  hero: {
    eyebrow: string;
    title: string[];
    body: string;
    meta: string;
    primary: string;
    secondary: string;
    scroll: string;
    alt: string;
  };
  intro: { eyebrow: string; statement: string; paragraphs: string[]; positioning: string; not: string[] };
  ambition: { eyebrow: string; title: string; signature: string; steps: Step[] };
  experience: {
    eyebrow: string;
    title: string;
    body: string;
    closing: string;
    cta: string;
    items: Line[];
  };
  osTeaser: {
    eyebrow: string;
    title: string;
    body: string;
    system: string;
    modules: Line[];
    cta: string;
  };
  disciplines: { eyebrow: string; title: string; body: string; closing: string; choose: string; items: Discipline[] };
  process: {
    eyebrow: string;
    title: string;
    symbol: string;
    market: string;
    fields: Line[];
    disclaimer: string;
    cta: string;
  };
  beyond: { eyebrow: string; title: string; body: string; universes: Universe[]; closing: string };
  network: {
    eyebrow: string;
    title: string;
    lines: string[];
    principle: string;
    alt: string;
    profilesTitle: string;
    profiles: Line[];
    note: string;
  };
  room: { eyebrow: string; title: string; body: string; gatherings: Line[]; cities: string; alt: string };
  culture: { eyebrow: string; title: string; body: string; principles: Line[] };
  membership: { eyebrow: string; title: string; body: string; includes: string; terms: Line[]; note: string };
  founding: { eyebrow: string; title: string; body: string; benefits: string[]; cta: string; alt: string };
  faq: { eyebrow: string; title: string; items: Line[] };
  closing: { eyebrow: string; title: string; body: string };
  clubPage: {
    eyebrow: string;
    title: string;
    body: string;
    weekEyebrow: string;
    weekTitle: string;
    week: Line[];
    cta: string;
  };
  osPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    body: string;
    modules: Step[];
    closingTitle: string;
    closingBody: string;
    cta: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    why: string[];
    foundersEyebrow: string;
    foundersTitle: string;
    foundersBody: string[];
    back: string;
  };
  form: {
    name: string;
    email: string;
    city: string;
    focus: string;
    submit: string;
    error: string;
    note: string;
    kept: string;
    notOpen: string;
  };
  footer: {
    line: string;
    contact: string;
    founders: string;
    club: string;
    label: string;
    legal: string;
    social: string;
  };
  contact: { eyebrow: string; title: string; body: string };
};

export const copy: Record<Lang, Copy> = {
  fr: {
    skip: "Aller au contenu",
    meta: {
      homeTitle: "The Orchestra — La force d’une ambition collective.",
      description:
        "The Orchestra est un club privé pour développer son rapport au capital : marchés, communauté, progression et horizons plus larges.",
      aboutTitle: "À propos — The Orchestra",
      aboutDescription: "Pourquoi The Orchestra existe, sa philosophie et ses fondateurs.",
      clubTitle: "Le club — The Orchestra",
      clubDescription: "Ce que vous vivez concrètement une fois membre de The Orchestra.",
      osTitle: "Trader OS — The Orchestra",
      osDescription: "Le système qui structure la progression du trader au sein de The Orchestra.",
      contactTitle: "Contact — The Orchestra",
      contactDescription: "Rejoindre la liste des membres fondateurs de The Orchestra.",
    },
    nav: {
      primary: "Navigation principale",
      mobile: "Navigation mobile",
      club: "Le club",
      experience: "Expérience",
      os: "Trader OS",
      about: "À propos",
      membership: "Adhésion",
      waitlist: "Rejoindre la liste",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      language: "Langue",
    },
    hero: {
      eyebrow: "Club privé",
      title: ["La force d’une", "ambition collective."],
      body: "Un club privé pour les traders, les investisseurs et les personnes qui veulent mieux comprendre les marchés, développer leur capital et créer des relations qui comptent.",
      meta: "Québec · Lancement privé",
      primary: "Rejoindre la liste",
      secondary: "Découvrir le club",
      scroll: "Défiler",
      alt: "Une pièce privée au crépuscule, face à la ville et au fleuve.",
    },
    intro: {
      eyebrow: "Le club",
      statement: "Le trading nous réunit. L’ambition nous fait avancer.",
      paragraphs: [
        "The Orchestra rassemble des traders, des professionnels de la finance, des investisseurs et des entrepreneurs qui souhaitent progresser, partager leur expérience et développer leur réseau.",
        "On y vient pour les marchés. On y reste pour les personnes, les possibilités et ce qui peut se bâtir ensemble.",
      ],
      positioning: "Une communauté conçue autour du processus, de la progression et des relations.",
      not: ["Pas un groupe de signaux.", "Pas une formation à vendre.", "Pas un simple serveur Discord."],
    },
    ambition: {
      eyebrow: "Le concept",
      title: "Trade. Connect. Invest. Build.",
      signature: "Le trading est le point de départ. Il n’est pas la destination.",
      steps: [
        {
          num: "01",
          title: "Trade",
          body: "Développer sa compréhension des marchés, partager ses analyses et améliorer son processus de trading.",
        },
        {
          num: "02",
          title: "Connect",
          body: "Rencontrer des traders, professionnels de la finance, entrepreneurs et investisseurs qui partagent une ambition similaire.",
        },
        {
          num: "03",
          title: "Invest",
          body: "Élargir sa réflexion au-delà du trading : immobilier, entreprises, allocation du capital et autres opportunités.",
        },
        {
          num: "04",
          title: "Build",
          body: "Transformer certaines relations en collaborations, projets et éventuellement investissements.",
        },
      ],
    },
    experience: {
      eyebrow: "L’expérience",
      title: "Qu’est-ce que je fais réellement dans The Orchestra ?",
      body: "Une adhésion n’est pas un accès à du contenu. C’est un environnement dans lequel vous travaillez, échangez et progressez.",
      closing:
        "The Orchestra n’est pas simplement un endroit où l’on discute de trading. C’est un environnement dans lequel les membres peuvent progresser, développer leur réseau et élargir progressivement leur vision du capital.",
      cta: "Voir la vie du club",
      items: [
        {
          title: "Trader",
          body: "Partager. Analyser. Progresser. Discuter des marchés, présenter ses scénarios, revoir ses trades et confronter ses idées.",
        },
        {
          title: "Review",
          body: "Mesurer. Corriger. Recommencer. Utiliser un cadre commun pour suivre ses performances, son risque et son processus.",
        },
        {
          title: "Connect",
          body: "Rencontrer les bonnes personnes. Échanger avec des profils issus des marchés, de la finance, de l’entrepreneuriat et de l’investissement.",
        },
        {
          title: "Gather",
          body: "Se rencontrer hors écran. Soupers privés, tables de discussion, sessions de marché et événements à travers le Québec.",
        },
      ],
    },
    osTeaser: {
      eyebrow: "The Orchestra Trader OS",
      title: "Trader avec un système. Pas seulement avec une stratégie.",
      body: "Les bons résultats ne viennent pas uniquement d’une bonne entrée. Ils viennent aussi de la gestion du risque, de la discipline, de la répétition et de la capacité à comprendre ce qui fonctionne réellement.",
      system: "Un système commun pour aider les membres à structurer leur trading.",
      modules: [
        { title: "Accounts", body: "Gérer ses comptes et leurs règles." },
        { title: "Risk", body: "Définir son risque et ses limites." },
        { title: "Trading", body: "Documenter ses trades et ses setups." },
        { title: "Performance", body: "Mesurer ses résultats." },
        { title: "Payouts", body: "Suivre ses retraits et les coûts liés au trading financé." },
        { title: "Reviews", body: "Analyser chaque semaine et chaque mois ce qui fonctionne et ce qui doit changer." },
      ],
      cta: "Découvrir le Trader OS",
    },
    disciplines: {
      eyebrow: "Deux univers",
      title: "Deux univers. Une même logique : le capital.",
      body: "Le trading apprend à lire les marchés. La finance corporative apprend à lire les entreprises.",
      closing: "Les deux développent une même compétence : comprendre le capital.",
      choose: "Choisir un univers",
      items: [
        {
          id: "markets",
          name: "Marchés financiers",
          line: "Comprendre les marchés, développer son processus et progresser dans son trading.",
          body: "Pour les membres qui prennent le trading au sérieux et veulent améliorer leur processus.",
          image: "/club/lp-markets.jpg",
          alt: "Poste de trading avec graphiques et analyses.",
          tags: ["Trading", "Macro", "Structure du marché", "Risque", "Psychologie", "Revue de transactions", "Trading financé"],
        },
        {
          id: "corporate",
          name: "Finance corporative",
          line: "Comprendre comment les entreprises créent de la valeur et utilisent leur capital.",
          body: "Pour élargir la lecture du capital au-delà du graphique.",
          image: "/club/lp-board.jpg",
          alt: "Une salle du conseil au-dessus de la ville.",
          tags: ["Performance", "Analyse financière", "Valorisation", "Acquisitions", "Croissance", "Allocation du capital"],
        },
      ],
    },
    process: {
      eyebrow: "Le format",
      title: "Pas un signal. Un raisonnement.",
      symbol: "ES — Vente",
      market: "Contrats à terme",
      fields: [
        { title: "Thèse", body: "Retour dans une zone de déséquilibre." },
        { title: "Invalidation", body: "Niveau défini avant l’entrée." },
        { title: "Risque", body: "Défini avant l’exécution." },
        { title: "Revue", body: "Analyse de la décision après le trade." },
      ],
      disclaimer: "Exemple du format de partage utilisé dans la communauté. Aucun signal de trading.",
      cta: "Voir comment les membres travaillent",
    },
    beyond: {
      eyebrow: "Au-delà du trading",
      title: "Le patrimoine ne se construit pas sur un seul marché.",
      body: "Le trading peut être un point de départ. Mais à mesure que les membres développent leur capital, leurs compétences et leurs relations, leur réflexion peut naturellement s’élargir.",
      universes: [
        { title: "Immobilier", items: ["Investissement", "Projets", "Partenariats"] },
        { title: "Entreprises", items: ["Acquisitions", "Entrepreneuriat", "Création de valeur"] },
        { title: "Capital", items: ["Allocation", "Diversification", "Investissements"] },
      ],
      closing:
        "L’objectif n’est pas de tout faire. C’est de créer un environnement où les bonnes personnes peuvent se rencontrer lorsque les bonnes opportunités apparaissent.",
    },
    network: {
      eyebrow: "Le réseau",
      title: "Les bonnes personnes peuvent changer une trajectoire.",
      lines: [
        "Un trader peut rencontrer un entrepreneur.",
        "Un professionnel de la finance peut rencontrer un investisseur.",
        "Un entrepreneur peut rencontrer quelqu’un capable de comprendre son acquisition.",
      ],
      principle: "Les relations viennent avant les opportunités.",
      alt: "Un souper privé entre membres. Image d’ambiance.",
      profilesTitle: "Profils recherchés",
      profiles: [
        { title: "Trader indépendant", body: "Des pairs exigeants, pas un flux de signaux." },
        { title: "Trader financé", body: "Un cercle sérieux autour du processus." },
        { title: "Professionnel de la finance", body: "Un réseau plus large que son bureau." },
        { title: "Entrepreneur / investisseur", body: "Des relations qui comprennent les marchés." },
      ],
      note: "Exemples de profils recherchés. Ils ne représentent pas des membres actuellement inscrits.",
    },
    room: {
      eyebrow: "Les rencontres",
      title: "Une communauté qui se vit aussi hors écran.",
      body: "Les relations solides ne se construisent pas uniquement dans un chat.",
      gatherings: [
        { title: "Soupers privés", body: "Petits groupes, conversations approfondies." },
        { title: "Sessions de marché", body: "Marchés, macro et actualité." },
        { title: "Tables Orchestra", body: "Finance, investissement et affaires." },
        { title: "Rassemblement annuel", body: "Un moment pour réunir la communauté." },
      ],
      cities: "Québec · Montréal · et autres villes selon la communauté",
      alt: "Des membres réunis autour d’une table pour discuter.",
    },
    culture: {
      eyebrow: "Notre culture",
      title: "Une ambition commune. Des principes clairs.",
      body: "Ces principes guident la façon dont les membres échangent, progressent et se rencontrent.",
      principles: [
        { title: "Le processus avant le résultat.", body: "Nous valorisons la réflexion, la discipline et l’exécution." },
        { title: "La connaissance avant la spéculation.", body: "Nous cherchons à comprendre avant de prendre position." },
        { title: "Les relations avant les opportunités.", body: "La confiance se construit avant les affaires." },
        { title: "La qualité avant la quantité.", body: "Nous privilégions la qualité des échanges et des membres." },
      ],
    },
    membership: {
      eyebrow: "Adhésion",
      title: "Une adhésion, pas un abonnement.",
      body: "The Orchestra n’est pas conçu comme une bibliothèque de contenu ou un accès à un serveur. L’adhésion donne accès à un environnement : une communauté sélectionnée, des espaces d’échange, des outils de progression, des rencontres et un réseau.",
      includes: "L’adhésion comprend",
      terms: [
        { title: "La communauté", body: "Accès à l’environnement privé de The Orchestra." },
        { title: "Les marchés", body: "Discussions, analyses et revues de transactions." },
        { title: "Le Trader OS", body: "Cadre de suivi du risque, des comptes, des trades et de la progression." },
        { title: "Les rencontres", body: "Événements et rencontres de membres." },
        { title: "Le réseau", body: "Relations avec des traders, professionnels, entrepreneurs et investisseurs." },
        { title: "Les activités", body: "Finance corporative, investissements, entreprises et discussions thématiques." },
      ],
      note: "L’adhésion repose sur une candidature et une sélection. Aucun prix n’est annoncé avant l’ouverture.",
    },
    founding: {
      eyebrow: "Membres fondateurs",
      title: "Faites partie de la première génération.",
      body: "Dix places sont prévues pour le lancement. Elles ne représentent pas dix membres déjà inscrits.",
      benefits: [
        "Statut de membre fondateur à vie",
        "Accès prioritaire au club",
        "Tarif préférentiel",
        "Accès à un espace réservé aux fondateurs",
        "Possibilité de contribuer à l’évolution de la culture du club",
      ],
      cta: "Rejoindre la liste des fondateurs",
      alt: "Un salon privé, le soir.",
    },
    faq: {
      eyebrow: "Questions",
      title: "Les questions essentielles.",
      items: [
        {
          title: "Qu’est-ce que The Orchestra ?",
          body: "Un club privé pour développer son rapport au capital : commencer par les marchés, progresser avec une communauté exigeante, puis élargir ses horizons.",
        },
        {
          title: "À qui s’adresse le club ?",
          body: "Aux traders, professionnels de la finance, investisseurs et entrepreneurs qui veulent progresser sérieusement.",
        },
        {
          title: "Dois-je être un trader expérimenté ?",
          body: "Non. L’exigence porte sur l’intention, la discipline et la qualité des échanges.",
        },
        {
          title: "Est-ce un groupe de signaux ?",
          body: "Non. Aucun signal n’est diffusé. Les membres partagent un raisonnement et un processus.",
        },
        {
          title: "Que comprend l’adhésion ?",
          body: "La communauté, les échanges sur les marchés, le Trader OS, les rencontres, le réseau et les activités thématiques.",
        },
        {
          title: "Est-ce que les membres investissent ensemble ?",
          body: "Cela fait partie de l’ambition à long terme. Ce n’est pas un service d’investissement actuellement offert, ni une garantie de participation à des projets.",
        },
        {
          title: "Comment fonctionne la sélection ?",
          body: "Par candidature. Les places sont limitées pour préserver la qualité des échanges.",
        },
      ],
    },
    closing: {
      eyebrow: "Liste des fondateurs",
      title: "L’ambition ne se joue pas en solo.",
      body: "Rejoignez un environnement où les marchés sont le point de départ, où les relations créent de nouvelles possibilités et où l’ambition va bien au-delà du trading.",
    },
    clubPage: {
      eyebrow: "Le club",
      title: "Plus qu’un groupe de trading.",
      body: "The Orchestra est un environnement dans lequel les membres viennent travailler leur trading, échanger avec leurs pairs, développer leur réseau et élargir leur compréhension du capital.",
      weekEyebrow: "Le rythme",
      weekTitle: "Une semaine dans The Orchestra",
      week: [
        { title: "Lundi — Markets", body: "Discussion sur les marchés et les scénarios de la semaine." },
        { title: "Pendant la semaine — Trading", body: "Partage d’analyses et de transactions." },
        { title: "Fin de semaine — Review", body: "Retour sur les décisions, erreurs et performances." },
        { title: "Chaque mois — Orchestra Table", body: "Rencontre en petit groupe." },
        { title: "Régulièrement — Sessions", body: "Finance corporative, investissement, entreprises et autres sujets." },
        { title: "Chaque année — Gathering", body: "Rassemblement de la communauté." },
      ],
      cta: "Rejoindre la liste des fondateurs",
    },
    osPage: {
      eyebrow: "The Orchestra Trader OS",
      title: "Trade avec intention. Mesure ton processus. Construis ta constance.",
      subtitle: "Le système qui structure la progression du trader.",
      body: "Le Trader OS est le système de suivi développé pour les membres de The Orchestra afin de transformer leur trading en processus mesurable.",
      modules: [
        { num: "01", title: "Accounts", body: "Tous les comptes au même endroit." },
        { num: "02", title: "Risk", body: "Risque par compte, drawdown, limites et exposition." },
        { num: "03", title: "Trading", body: "Trades, setups, entrées, sorties et décisions." },
        { num: "04", title: "Performance", body: "Win rate, expectancy, R, drawdown, performance par setup." },
        { num: "05", title: "Payouts", body: "Payouts, frais, coûts de prop firms et revenu net." },
        { num: "06", title: "Reviews", body: "Revues quotidiennes, hebdomadaires et mensuelles." },
      ],
      closingTitle: "Le but n’est pas de remplir un journal.",
      closingBody: "Le but est de comprendre son trading.",
      cta: "Rejoindre la liste des fondateurs",
    },
    aboutPage: {
      eyebrow: "À propos",
      title: "Pourquoi The Orchestra existe.",
      why: [
        "The Orchestra est né d’un constat simple : il existe de nombreuses communautés autour du trading, mais beaucoup moins d’environnements qui réunissent réellement trading, finance, entrepreneuriat et relations humaines.",
        "Nous voulons créer un club privé pour les personnes qui veulent développer leur rapport au capital : commencer par les marchés, progresser avec une communauté exigeante et, avec le temps, élargir leurs horizons.",
      ],
      foundersEyebrow: "Les fondateurs",
      foundersTitle: "Bâti par des traders. Pensé comme un club.",
      foundersBody: [
        "Nous sommes nous-mêmes passionnés par les marchés, la finance et la création de valeur.",
        "Nous construisons The Orchestra avec la même philosophie que celle que nous voulons voir chez ses membres : apprendre, tester, mesurer, progresser et partager.",
      ],
      back: "Retour à l’accueil",
    },
    form: {
      name: "Nom",
      email: "Courriel",
      city: "Ville",
      focus: "Ce que vous faites",
      submit: "Rejoindre la liste des fondateurs",
      error: "Un nom et un courriel valide sont requis.",
      note: "Rien n’est envoyé pour l’instant : la liste n’est pas encore ouverte et ceci ne confirme pas de place.",
      kept: "Conservé sur cet appareil. Rien n’a été envoyé.",
      notOpen: "{name}, la liste des fondateurs n’est pas encore ouverte. Ceci ne confirme pas de place.",
    },
    footer: {
      line: "Trade. Connect. Invest. Build.",
      contact: "Contact",
      founders: "À propos",
      club: "Québec",
      label: "Pied de page",
      legal: "The Orchestra ne fournit aucun conseil financier, fiscal ou en placement, ni aucun signal de trading.",
      social: "Réseaux",
    },
    contact: {
      eyebrow: "Contact",
      title: "Rejoindre la liste des fondateurs.",
      body: "Instagram, X, YouTube et Discord seront les canaux du club. Ces liens mènent aux plateformes ; les profils The Orchestra ne sont pas encore actifs.",
    },
  },
  en: {
    skip: "Skip to content",
    meta: {
      homeTitle: "The Orchestra — The strength of a collective ambition.",
      description:
        "The Orchestra is a private club to develop your relationship with capital: markets, community, progression and broader horizons.",
      aboutTitle: "About — The Orchestra",
      aboutDescription: "Why The Orchestra exists, its philosophy and its founders.",
      clubTitle: "The club — The Orchestra",
      clubDescription: "What you actually do once you become a member of The Orchestra.",
      osTitle: "Trader OS — The Orchestra",
      osDescription: "The system that structures a trader’s progression inside The Orchestra.",
      contactTitle: "Contact — The Orchestra",
      contactDescription: "Join The Orchestra founding member list.",
    },
    nav: {
      primary: "Main navigation",
      mobile: "Mobile navigation",
      club: "The club",
      experience: "Experience",
      os: "Trader OS",
      about: "About",
      membership: "Membership",
      waitlist: "Join the list",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Language",
    },
    hero: {
      eyebrow: "Private club",
      title: ["The strength of", "a collective ambition."],
      body: "A private club for traders, investors and people who want to better understand markets, grow their capital and build relationships that matter.",
      meta: "Quebec · Private launch",
      primary: "Join the list",
      secondary: "Discover the club",
      scroll: "Scroll",
      alt: "A private room at dusk, facing the city and the river.",
    },
    intro: {
      eyebrow: "The club",
      statement: "Trading brings us together. Ambition moves us forward.",
      paragraphs: [
        "The Orchestra brings together traders, finance professionals, investors and entrepreneurs who want to progress, share their experience and grow their network.",
        "You come for the markets. You stay for the people, the possibilities and what can be built together.",
      ],
      positioning: "A community built around process, progression and relationships.",
      not: ["Not a signal group.", "Not a course for sale.", "Not just another Discord server."],
    },
    ambition: {
      eyebrow: "The concept",
      title: "Trade. Connect. Invest. Build.",
      signature: "Trading is the starting point. It is not the destination.",
      steps: [
        {
          num: "01",
          title: "Trade",
          body: "Develop your understanding of markets, share analysis and improve your trading process.",
        },
        {
          num: "02",
          title: "Connect",
          body: "Meet traders, finance professionals, entrepreneurs and investors who share a similar ambition.",
        },
        {
          num: "03",
          title: "Invest",
          body: "Widen your thinking beyond trading: real estate, companies, capital allocation and other opportunities.",
        },
        {
          num: "04",
          title: "Build",
          body: "Turn some relationships into collaborations, projects and eventually investments.",
        },
      ],
    },
    experience: {
      eyebrow: "The experience",
      title: "What do I actually do in The Orchestra?",
      body: "Membership is not access to content. It is an environment where you work, exchange and progress.",
      closing:
        "The Orchestra is not simply a place to talk about trading. It is an environment where members can progress, grow their network and gradually widen their view of capital.",
      cta: "See club life",
      items: [
        {
          title: "Trader",
          body: "Share. Analyse. Progress. Discuss markets, present scenarios, review trades and challenge ideas.",
        },
        {
          title: "Review",
          body: "Measure. Correct. Restart. Use a shared framework to track performance, risk and process.",
        },
        {
          title: "Connect",
          body: "Meet the right people. Exchange with profiles from markets, finance, entrepreneurship and investing.",
        },
        {
          title: "Gather",
          body: "Meet off-screen. Private dinners, discussion tables, market sessions and events across Quebec.",
        },
      ],
    },
    osTeaser: {
      eyebrow: "The Orchestra Trader OS",
      title: "Trade with a system. Not only with a strategy.",
      body: "Strong results do not come only from a good entry. They also come from risk management, discipline, repetition and the ability to understand what actually works.",
      system: "A shared system to help members structure their trading.",
      modules: [
        { title: "Accounts", body: "Manage accounts and their rules." },
        { title: "Risk", body: "Define risk and limits." },
        { title: "Trading", body: "Document trades and setups." },
        { title: "Performance", body: "Measure results." },
        { title: "Payouts", body: "Track withdrawals and funded-trading costs." },
        { title: "Reviews", body: "Review weekly and monthly what works and what must change." },
      ],
      cta: "Discover Trader OS",
    },
    disciplines: {
      eyebrow: "Two universes",
      title: "Two universes. One logic: capital.",
      body: "Trading teaches you to read markets. Corporate finance teaches you to read companies.",
      closing: "Both develop the same skill: understanding capital.",
      choose: "Choose a universe",
      items: [
        {
          id: "markets",
          name: "Financial Markets",
          line: "Understand markets, develop your process and progress as a trader.",
          body: "For members who take trading seriously and want to improve their process.",
          image: "/club/lp-markets.jpg",
          alt: "Trading desk with charts and analysis.",
          tags: ["Trading", "Macro", "Market structure", "Risk", "Psychology", "Trade reviews", "Funded trading"],
        },
        {
          id: "corporate",
          name: "Corporate Finance",
          line: "Understand how companies create value and use capital.",
          body: "To widen the reading of capital beyond the chart.",
          image: "/club/lp-board.jpg",
          alt: "A boardroom above the city.",
          tags: ["Performance", "Financial analysis", "Valuation", "Acquisitions", "Growth", "Capital allocation"],
        },
      ],
    },
    process: {
      eyebrow: "The format",
      title: "Not a signal. A reasoning.",
      symbol: "ES — Short",
      market: "Futures",
      fields: [
        { title: "Thesis", body: "Return into an imbalance zone." },
        { title: "Invalidation", body: "Level defined before entry." },
        { title: "Risk", body: "Defined before execution." },
        { title: "Review", body: "Analysis of the decision after the trade." },
      ],
      disclaimer: "Example of the sharing format used in the community. No trading signals.",
      cta: "See how members work",
    },
    beyond: {
      eyebrow: "Beyond trading",
      title: "Wealth is not built on a single market.",
      body: "Trading can be a starting point. But as members grow their capital, skills and relationships, their thinking can naturally widen.",
      universes: [
        { title: "Real estate", items: ["Investment", "Projects", "Partnerships"] },
        { title: "Companies", items: ["Acquisitions", "Entrepreneurship", "Value creation"] },
        { title: "Capital", items: ["Allocation", "Diversification", "Investments"] },
      ],
      closing:
        "The goal is not to do everything. It is to create an environment where the right people can meet when the right opportunities appear.",
    },
    network: {
      eyebrow: "The network",
      title: "The right people can change a trajectory.",
      lines: [
        "A trader can meet an entrepreneur.",
        "A finance professional can meet an investor.",
        "An entrepreneur can meet someone able to understand an acquisition.",
      ],
      principle: "Relationships come before opportunities.",
      alt: "A private dinner between members. Atmosphere image.",
      profilesTitle: "Profiles we look for",
      profiles: [
        { title: "Independent trader", body: "Demanding peers, not a signal feed." },
        { title: "Funded trader", body: "A serious circle around process." },
        { title: "Finance professional", body: "A wider network than the office." },
        { title: "Entrepreneur / investor", body: "Relationships that understand markets." },
      ],
      note: "Examples of profiles we look for. They do not represent currently enrolled members.",
    },
    room: {
      eyebrow: "Gatherings",
      title: "A community that also lives off-screen.",
      body: "Strong relationships are not built only in a chat.",
      gatherings: [
        { title: "Private dinners", body: "Small groups, deeper conversations." },
        { title: "Market sessions", body: "Markets, macro and news." },
        { title: "Orchestra Tables", body: "Finance, investing and business." },
        { title: "Annual gathering", body: "A moment to bring the community together." },
      ],
      cities: "Quebec City · Montreal · and other cities as the community grows",
      alt: "Members gathered around a table in conversation.",
    },
    culture: {
      eyebrow: "Our culture",
      title: "A shared ambition. Clear principles.",
      body: "These principles guide how members exchange, progress and meet.",
      principles: [
        { title: "Process before outcome.", body: "We value reasoning, discipline and execution." },
        { title: "Knowledge before speculation.", body: "We seek to understand before taking a position." },
        { title: "Relationships before opportunities.", body: "Trust is built before business." },
        { title: "Quality before quantity.", body: "We favour the quality of exchanges and of members." },
      ],
    },
    membership: {
      eyebrow: "Membership",
      title: "A membership, not a subscription.",
      body: "The Orchestra is not designed as a content library or server access. Membership gives access to an environment: a selected community, exchange spaces, progression tools, gatherings and a network.",
      includes: "Membership includes",
      terms: [
        { title: "The community", body: "Access to The Orchestra’s private environment." },
        { title: "Markets", body: "Discussions, analysis and trade reviews." },
        { title: "Trader OS", body: "A framework to track risk, accounts, trades and progression." },
        { title: "Gatherings", body: "Member events and meetings." },
        { title: "The network", body: "Relationships with traders, professionals, entrepreneurs and investors." },
        { title: "Activities", body: "Corporate finance, investments, companies and thematic discussions." },
      ],
      note: "Membership is based on an application and a selection. No price is announced before opening.",
    },
    founding: {
      eyebrow: "Founding members",
      title: "Be part of the first generation.",
      body: "Ten places are planned for launch. They do not represent ten members already enrolled.",
      benefits: [
        "Lifetime founding member status",
        "Priority access to the club",
        "Preferred pricing",
        "Access to a founders-only space",
        "A chance to shape the club’s culture",
      ],
      cta: "Join the founding list",
      alt: "A private lounge in the evening.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "The essential questions.",
      items: [
        {
          title: "What is The Orchestra?",
          body: "A private club to develop your relationship with capital: start with markets, progress with a demanding community, then widen your horizons.",
        },
        {
          title: "Who is the club for?",
          body: "Traders, finance professionals, investors and entrepreneurs who want to progress seriously.",
        },
        {
          title: "Do I need to be an experienced trader?",
          body: "No. The standard is intent, discipline and the quality of exchange.",
        },
        {
          title: "Is this a signal group?",
          body: "No. No signals are shared. Members share reasoning and process.",
        },
        {
          title: "What does membership include?",
          body: "The community, market exchanges, Trader OS, gatherings, the network and thematic activities.",
        },
        {
          title: "Do members invest together?",
          body: "That is part of the long-term ambition. It is not an investment service currently offered, nor a guarantee of participation in projects.",
        },
        {
          title: "How does selection work?",
          body: "By application. Places are limited to preserve the quality of exchange.",
        },
      ],
    },
    closing: {
      eyebrow: "Founding list",
      title: "Ambition is not a solo game.",
      body: "Join an environment where markets are the starting point, relationships create new possibilities, and ambition goes well beyond trading.",
    },
    clubPage: {
      eyebrow: "The club",
      title: "More than a trading group.",
      body: "The Orchestra is an environment where members come to work on their trading, exchange with peers, grow their network and widen their understanding of capital.",
      weekEyebrow: "The rhythm",
      weekTitle: "A week in The Orchestra",
      week: [
        { title: "Monday — Markets", body: "Discussion of markets and the week’s scenarios." },
        { title: "During the week — Trading", body: "Sharing analysis and trades." },
        { title: "Weekend — Review", body: "Review of decisions, mistakes and performance." },
        { title: "Each month — Orchestra Table", body: "A small-group gathering." },
        { title: "Regularly — Sessions", body: "Corporate finance, investing, companies and other topics." },
        { title: "Each year — Gathering", body: "A community gathering." },
      ],
      cta: "Join the founding list",
    },
    osPage: {
      eyebrow: "The Orchestra Trader OS",
      title: "Trade with intention. Measure your process. Build consistency.",
      subtitle: "The system that structures a trader’s progression.",
      body: "Trader OS is the tracking system developed for The Orchestra members to turn trading into a measurable process.",
      modules: [
        { num: "01", title: "Accounts", body: "All accounts in one place." },
        { num: "02", title: "Risk", body: "Risk per account, drawdown, limits and exposure." },
        { num: "03", title: "Trading", body: "Trades, setups, entries, exits and decisions." },
        { num: "04", title: "Performance", body: "Win rate, expectancy, R, drawdown, performance by setup." },
        { num: "05", title: "Payouts", body: "Payouts, fees, prop-firm costs and net income." },
        { num: "06", title: "Reviews", body: "Daily, weekly and monthly reviews." },
      ],
      closingTitle: "The goal is not to fill a journal.",
      closingBody: "The goal is to understand your trading.",
      cta: "Join the founding list",
    },
    aboutPage: {
      eyebrow: "About",
      title: "Why The Orchestra exists.",
      why: [
        "The Orchestra was born from a simple observation: there are many trading communities, but far fewer environments that truly bring together trading, finance, entrepreneurship and human relationships.",
        "We want to build a private club for people who want to develop their relationship with capital: start with markets, progress with a demanding community and, over time, widen their horizons.",
      ],
      foundersEyebrow: "The founders",
      foundersTitle: "Built by traders. Designed as a club.",
      foundersBody: [
        "We ourselves are passionate about markets, finance and value creation.",
        "We are building The Orchestra with the same philosophy we want for its members: learn, test, measure, progress and share.",
      ],
      back: "Back to home",
    },
    form: {
      name: "Name",
      email: "Email",
      city: "City",
      focus: "What you do",
      submit: "Join the founding list",
      error: "A name and a valid email are required.",
      note: "Nothing is sent for now: the list is not open yet and this does not confirm a place.",
      kept: "Kept on this device. Nothing was sent.",
      notOpen: "{name}, the founding list is not open yet. This does not confirm a place.",
    },
    footer: {
      line: "Trade. Connect. Invest. Build.",
      contact: "Contact",
      founders: "About",
      club: "Quebec",
      label: "Footer",
      legal: "The Orchestra does not provide financial, tax or investment advice, nor trading signals.",
      social: "Social",
    },
    contact: {
      eyebrow: "Contact",
      title: "Join the founding list.",
      body: "Instagram, X, YouTube and Discord will be the club’s channels. These links go to the platforms; The Orchestra profiles are not active yet.",
    },
  },
};
