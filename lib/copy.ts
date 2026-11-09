export type Lang = "fr" | "en";

type Line = { title: string; body: string };
type Person = { name: string; role: string; city: string; tags: string[] };

export type Copy = {
  skip: string;
  meta: {
    homeTitle: string;
    description: string;
    aboutTitle: string;
    aboutDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
  nav: {
    primary: string;
    mobile: string;
    club: string;
    trading: string;
    education: string;
    network: string;
    room: string;
    membership: string;
    waitlist: string;
    waitlistShort: string;
    openMenu: string;
    closeMenu: string;
    language: string;
  };
  hero: {
    kicker: string;
    title: string;
    body: string;
    waitlist: string;
    explore: string;
    index: { href: string; index: string; label: string }[];
  };
  tape: { label: string; items: string[] };
  ascent: {
    kicker: string;
    title: string;
    note: string;
    floors: { index: string; title: string; body: string }[];
  };
  study: {
    kicker: string;
    title: string;
    hint: string;
    items: { title: string; body: string }[];
  };
  photos: { desk: string; city: string; table: string };
  position: {
    kicker: string;
    title: string;
    lead: string;
    paragraphs: string[];
    notTitle: string;
    not: string[];
    is: string;
  };
  trading: {
    index: string;
    kicker: string;
    title: string;
    body: string;
    points: string[];
    noteLabel: string;
    notRecommendation: string;
    rooms: { id: string; label: string }[];
    activeRoom: string;
    desk: string;
    symbol: string;
    disclaimer: string;
    fields: Line[];
  };
  education: {
    index: string;
    kicker: string;
    title: string;
    body: string;
    personalTitle: string;
    personal: string[];
    buildTitle: string;
    build: string[];
    line: string;
  };
  network: {
    index: string;
    kicker: string;
    title: string;
    body: string;
    businessTitle: string;
    business: string;
    peopleNote: string;
    people: Person[];
  };
  room: {
    index: string;
    kicker: string;
    title: string;
    body: string;
    gatherings: Line[];
    cities: string;
    later: string;
  };
  members: { kicker: string; title: string; profiles: Line[] };
  membership: { kicker: string; title: string; terms: Line[]; note: string };
  founding: { kicker: string; title: string; body: string; benefits: string[]; cta: string };
  founders: { kicker: string; title: string; paragraphs: string[]; back: string };
  closing: { title: string; body: string };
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
  footer: { line: string; contact: string; club: string; label: string };
  contact: { kicker: string; title: string; body: string };
};

export const copy: Record<Lang, Copy> = {
  fr: {
    skip: "Aller au contenu",
    meta: {
      homeTitle: "MONEY — Le club privé des traders et des bâtisseurs.",
      description:
        "MONEY est un club privé qui commence au Québec. Le trading est la culture commune. Le club réunit des traders, des professionnels de la finance, des entrepreneurs et des personnes ambitieuses.",
      aboutTitle: "Fondateurs — MONEY",
      aboutDescription:
        "MONEY a été fondé par deux traders qui cherchaient un club sérieux, pas un groupe de signaux et pas une formation.",
      contactTitle: "Contact — MONEY",
      contactDescription: "Rejoindre la liste des fondateurs de MONEY. Les candidatures ne sont pas ouvertes.",
    },
    nav: {
      primary: "Principal",
      mobile: "Mobile",
      club: "Le club",
      trading: "Trading",
      education: "Savoir",
      network: "Réseau",
      room: "La salle",
      membership: "Adhésion",
      waitlist: "Rejoindre la liste",
      waitlistShort: "REJOINDRE LA LISTE",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      language: "Langue",
    },
    hero: {
      kicker: "Salle des marchés · Québec",
      title: "Entre. Monte.",
      body: "MONEY est le club privé des traders ambitieux. La passion des marchés est la porte. Ensuite, on approfondit la finance personnelle, la fiscalité, la finance corporative et l’immobilier, avec des gens qui veulent réussir.",
      waitlist: "Rejoindre la liste",
      explore: "Monter dans le club",
      index: [
        { href: "#monter", index: "01", label: "Monter" },
        { href: "#trading", index: "02", label: "Trading" },
        { href: "#education", index: "03", label: "Savoir" },
        { href: "#reseau", index: "04", label: "Réseau" },
      ],
    },
    tape: {
      label: "Le langage de la salle. Exemples, pas des cours.",
      items: ["Futures", "Actions", "Forex", "Finance personnelle", "Fiscalité", "Finance corporative", "Immobilier", "Réseau", "Québec"],
    },
    ascent: {
      kicker: "L’ascension",
      title: "Six étages. Une ambition.",
      note: "On monte ensemble. Rien ici n’est un rendement promis.",
      floors: [
        { index: "01", title: "Trading", body: "Futures, actions, forex. Le processus, les journaux, les revues. Pas les signaux." },
        { index: "02", title: "Finance personnelle", body: "Budget, crédit, patrimoine. La base, tenue avec sérieux." },
        { index: "03", title: "Fiscalité", body: "L’impôt personnel, compris avant la décision." },
        { index: "04", title: "Finance corporative", body: "Lire une entreprise, sa structure, son capital." },
        { index: "05", title: "Immobilier", body: "L’actif, le financement, le risque. Sans formule magique." },
        { index: "06", title: "Le réseau", body: "Des personnes qui tirent vers le haut. Aucune affaire n’est garantie." },
      ],
    },
    study: {
      kicker: "Approfondir",
      title: "Ce que les membres vont chercher plus loin.",
      hint: "Défile sur le côté.",
      items: [
        { title: "Trading", body: "Une culture de processus. Les idées s’écrivent, se critiquent, se revoient." },
        { title: "Finance personnelle", body: "Tenir son budget, son crédit, et la direction de son patrimoine." },
        { title: "Fiscalité", body: "Comprendre l’impôt des personnes avant de parler de gain." },
        { title: "Finance corporative", body: "Lire un bilan, une structure, une décision de capital." },
        { title: "Immobilier", body: "Regarder un actif comme un risque, pas comme une affiche." },
        { title: "Bâtir", body: "Parfois, créer avec d’autres membres. Seulement si les personnes sont les bonnes." },
      ],
    },
    photos: {
      desk: "Un bureau de marché, la nuit. Image d’ambiance, pas une salle du club.",
      city: "Des tours vues d’en bas.",
      table: "Une table privée. Image d’ambiance, pas un dîner déjà tenu.",
    },
    position: {
      kicker: "Le club",
      title: "Une identité. Pas un produit à consommer.",
      lead: "Le trading est le point de rassemblement. L’ambition est plus large.",
      paragraphs: [
        "MONEY est un club privé pour des gens qui veulent progresser financièrement, approfondir ce qu’ils comprennent, développer des relations d’affaires, investir et, éventuellement, créer quelque chose ensemble.",
        "On y entre pour les personnes et pour la culture, pas pour un fil de messages de plus.",
      ],
      notTitle: "Ce que MONEY n’est pas",
      not: [
        "Un groupe de signaux",
        "Un Discord de trading",
        "Une formation pour devenir trader",
        "Un simple groupe de networking",
        "Une plateforme qui vend des formations",
      ],
      is: "Un club, avec une culture, des membres, une salle et un réseau.",
    },
    trading: {
      index: "01",
      kicker: "Trading",
      title: "Le point de rassemblement.",
      body: "Futures, actions, forex et les autres marchés. Les membres partagent leur processus et remettent leurs idées en question. MONEY n’est pas un service de signaux.",
      points: [
        "Discussions et analyses de marché",
        "Idées et stratégies, écrites avec leur raisonnement",
        "Journaux de trading",
        "Revues post-trade",
        "Salles de trading et discussions vocales",
        "Sessions de marché",
      ],
      noteLabel: "Note d’un membre — exemple de format",
      notRecommendation: "Pas une recommandation",
      rooms: [
        { id: "rooms", label: "Salles de trading" },
        { id: "ideas", label: "Idées" },
        { id: "journals", label: "Journaux" },
        { id: "reviews", label: "Revues post-trade" },
        { id: "macro", label: "Marché" },
        { id: "voice", label: "Voix" },
      ],
      activeRoom: "ideas",
      desk: "Futures",
      symbol: "ES — SHORT",
      disclaimer:
        "Illustration d’une note. Ce n’est pas une idée en cours, ni un signal, ni une invitation à prendre position.",
      fields: [
        { title: "Thèse", body: "Pourquoi l’idée existe, dans les mots du membre." },
        { title: "Entrée", body: "La condition qui ouvrirait le trade." },
        { title: "Invalidation", body: "Le point où l’idée est fausse." },
        { title: "Risque", body: "Taille et perte, définies avant l’ordre." },
        { title: "Gestion", body: "Comment le trade est mené s’il bouge." },
        { title: "Revue", body: "Ce qui était prévu, ce qui a été fait, ce qui change." },
      ],
    },
    education: {
      index: "02",
      kicker: "Éducation",
      title: "Développer ce que l’on comprend.",
      body: "Le club est aussi un endroit pour les connaissances financières et entrepreneuriales. Ce n’est pas une école, et il n’y a pas de formation à acheter.",
      personalTitle: "Finance personnelle",
      personal: [
        "Budget et finances personnelles",
        "Crédit et endettement",
        "Fiscalité personnelle",
        "Investissement",
      ],
      buildTitle: "Bâtir",
      build: [
        "Lire une décision d’affaires",
        "Parler d’association sans promesse",
        "Créer, seulement quand les personnes sont les bonnes",
      ],
      line: "On apprend au contact des membres. On n’achète pas un programme.",
    },
    network: {
      index: "03",
      kicker: "Réseau",
      title: "Parfois, l’avantage est une personne.",
      body: "Vous n’entrez pas dans une conversation. Vous entrez dans un réseau de traders, de professionnels de la finance, d’entrepreneurs et de personnes ambitieuses.",
      businessTitle: "Les relations peuvent devenir autre chose.",
      business:
        "Des collaborations, des introductions, des conversations d’investissement, et parfois l’idée de créer ensemble. Le club rend la rencontre possible. Il ne garantit ni l’entente, ni l’embauche, ni l’associé, ni le capital.",
      peopleNote: "Profils illustratifs. Pas des membres actuels. Pas des résultats.",
      people: [
        { name: "Alex", role: "Trader futures", city: "Montréal", tags: ["Futures", "Macro"] },
        { name: "Sarah", role: "Recherche", city: "Québec", tags: ["Actions", "Finance"] },
        { name: "Marc", role: "Entrepreneur", city: "Montréal", tags: ["Bâtisseur", "Fintech"] },
        { name: "Thomas", role: "Trader financé", city: "Toronto", tags: ["Prop", "Futures"] },
      ],
    },
    room: {
      index: "04",
      kicker: "La salle",
      title: "Le club existe aussi hors de l’écran.",
      body: "MONEY commence au Québec. Montréal est la première salle. Aucune de ces rencontres n’a encore eu lieu : ce qui suit est l’intention, pas un calendrier passé.",
      gatherings: [
        { title: "Dîners privés", body: "Peu de personnes. Des conversations sérieuses." },
        { title: "Sessions de marché", body: "Reprendre la semaine, sans signal à recopier." },
        { title: "Rencontres", body: "Mettre un visage sur les personnes du club." },
        { title: "Un sommet", body: "Une salle, plus tard, quand le club le justifie." },
      ],
      cities: "Québec · Montréal",
      later: "D’autres villes pourront suivre. Elles ne sont pas annoncées.",
    },
    members: {
      kicker: "Les membres",
      title: "Pour des gens qui prennent cela au sérieux.",
      profiles: [
        { title: "Le trader", body: "Indépendant ou financé. Il cherche des pairs, pas un flux de signaux." },
        { title: "Le professionnel de la finance", body: "Il travaille déjà dans les marchés et veut un cercle plus large." },
        { title: "L’entrepreneur", body: "Il construit quelque chose et veut des relations qui comprennent les marchés." },
        { title: "La personne ambitieuse", body: "Elle veut progresser financièrement et apprendre auprès de gens exigeants." },
      ],
    },
    membership: {
      kicker: "Adhésion",
      title: "Comment on entre.",
      terms: [
        { title: "Le club", body: "Une communauté privée. Des discussions, des salles, des profils." },
        { title: "Le trading", body: "Le processus, les journaux, les revues. Pas les signaux." },
        { title: "L’éducation", body: "Des échanges sur la finance personnelle et sur ce que les membres construisent." },
        { title: "Le réseau et la salle", body: "Des introductions et, quand elles existent, des rencontres. Rien n’est garanti." },
      ],
      note: "Les candidatures ouvrent périodiquement.",
    },
    founding: {
      kicker: "Les 100 fondateurs",
      title: "La première génération de MONEY.",
      body: "Cent personnes. Pas dix mille. Celles qui ont leur place dans la première salle, au Québec.",
      benefits: [
        "Statut de fondateur à vie",
        "Profil de membre fondateur",
        "Accès prioritaire quand la salle ouvrira",
        "Tarif d’adhésion préférentiel",
        "Groupe privé des fondateurs",
        "Un mot à dire sur la culture du club",
      ],
      cta: "Rejoindre la liste des fondateurs",
    },
    founders: {
      kicker: "Fondateurs",
      title: "Bâti par des traders. Bâti pour un club.",
      paragraphs: [
        "Fondé par deux traders aux parcours différents, et la même obsession : les marchés.",
        "L’un construit son chemin vers une rentabilité constante. L’autre trade déjà avec un compte financé.",
        "Nous avons bâti MONEY parce que nous ne trouvions pas un endroit sérieux : échanger sur le processus, apprendre, se connaître, et laisser la place à ce qui peut naître entre les personnes.",
      ],
      back: "Retour au club",
    },
    closing: {
      title: "La prochaine étape commence avec les bonnes personnes.",
      body: "Rejoignez la liste des fondateurs.",
    },
    form: {
      name: "Nom",
      email: "Courriel",
      city: "Ville",
      focus: "Ce que vous faites",
      submit: "Rejoindre la liste",
      error: "Un nom et un courriel valide sont requis.",
      note: "Rien n’est envoyé. La liste n’est pas encore ouverte, donc ceci ne confirme pas de place.",
      kept: "Conservé sur cet appareil. Rien n’a été envoyé.",
      notOpen: "{name}, la liste des fondateurs n’est pas encore ouverte. Ceci ne confirme pas de place.",
    },
    footer: {
      line: "Le trading est la langue commune. Le club, ce sont les personnes.",
      contact: "Contact",
      club: "Club privé · Québec",
      label: "Pied de page",
    },
    contact: {
      kicker: "Contact",
      title: "Rejoindre la liste des fondateurs.",
      body: "Instagram, X, YouTube et Discord sont les futurs canaux du club. Les liens mènent à ces plateformes. Ce ne sont pas encore des profils MONEY actifs.",
    },
  },
  en: {
    skip: "Skip to content",
    meta: {
      homeTitle: "MONEY — The private club for traders and builders.",
      description:
        "MONEY is a private club that starts in Quebec. Trading is the shared culture. The club brings together traders, finance professionals, entrepreneurs and ambitious people.",
      aboutTitle: "Founders — MONEY",
      aboutDescription:
        "MONEY was founded by two traders who wanted a serious club, not a signal group and not a course.",
      contactTitle: "Contact — MONEY",
      contactDescription: "Join the MONEY founding list. Applications are not open.",
    },
    nav: {
      primary: "Primary",
      mobile: "Mobile",
      club: "The club",
      trading: "Trading",
      education: "Study",
      network: "Network",
      room: "The room",
      membership: "Membership",
      waitlist: "Join the list",
      waitlistShort: "JOIN THE LIST",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Language",
    },
    hero: {
      kicker: "Trading floor · Quebec",
      title: "Enter. Rise.",
      body: "MONEY is the private club for ambitious traders. A passion for markets is the door. Then members go deeper on personal finance, tax, corporate finance and real estate, with people who want to succeed.",
      waitlist: "Join the list",
      explore: "Rise into the club",
      index: [
        { href: "#monter", index: "01", label: "Rise" },
        { href: "#trading", index: "02", label: "Trading" },
        { href: "#education", index: "03", label: "Study" },
        { href: "#reseau", index: "04", label: "Network" },
      ],
    },
    tape: {
      label: "The language of the floor. Examples, not prices.",
      items: ["Futures", "Equities", "Forex", "Personal finance", "Tax", "Corporate finance", "Real estate", "Network", "Quebec"],
    },
    ascent: {
      kicker: "The ascent",
      title: "Six floors. One ambition.",
      note: "You climb with other people. Nothing here is a promised return.",
      floors: [
        { index: "01", title: "Trading", body: "Futures, equities, forex. Process, journals, reviews. Not signals." },
        { index: "02", title: "Personal finance", body: "Budget, credit, wealth. The base, kept seriously." },
        { index: "03", title: "Tax", body: "Personal tax, understood before the decision." },
        { index: "04", title: "Corporate finance", body: "Reading a company, its structure, its capital." },
        { index: "05", title: "Real estate", body: "The asset, the financing, the risk. No magic formula." },
        { index: "06", title: "The network", body: "People who pull upward. No deal is guaranteed." },
      ],
    },
    study: {
      kicker: "Go deeper",
      title: "What members push further.",
      hint: "Scroll sideways.",
      items: [
        { title: "Trading", body: "A culture of process. Ideas are written, challenged and reviewed." },
        { title: "Personal finance", body: "Holding a budget, credit, and the direction of your wealth." },
        { title: "Tax", body: "Understanding personal tax before talking about a gain." },
        { title: "Corporate finance", body: "Reading a balance sheet, a structure, a capital decision." },
        { title: "Real estate", body: "Looking at an asset as a risk, not as a poster." },
        { title: "Building", body: "Sometimes creating with other members. Only when the people are right." },
      ],
    },
    photos: {
      desk: "A market desk at night. Atmosphere, not a room the club owns.",
      city: "Towers, seen from below.",
      table: "A private table. Atmosphere, not a dinner already held.",
    },
    position: {
      kicker: "The club",
      title: "An identity. Not something to consume.",
      lead: "Trading is where people gather. The ambition is wider.",
      paragraphs: [
        "MONEY is a private club for people who want to progress financially, deepen what they understand, build business relationships, invest and, eventually, create something together.",
        "You join for the people and the culture, not for another feed.",
      ],
      notTitle: "What MONEY is not",
      not: [
        "A signal group",
        "A trading Discord",
        "A course on becoming a trader",
        "A casual networking group",
        "A platform that sells financial courses",
      ],
      is: "A club, with a culture, members, a room and a network.",
    },
    trading: {
      index: "01",
      kicker: "Trading",
      title: "The gathering point.",
      body: "Futures, equities, forex and other markets. Members share their process and challenge their ideas. MONEY is not a signal service.",
      points: [
        "Market discussion and analysis",
        "Ideas and strategies, written with the reasoning",
        "Trading journals",
        "Post-trade reviews",
        "Trading rooms and voice",
        "Market sessions",
      ],
      noteLabel: "A member note — example format",
      notRecommendation: "Not a recommendation",
      rooms: [
        { id: "rooms", label: "Trading rooms" },
        { id: "ideas", label: "Ideas" },
        { id: "journals", label: "Journals" },
        { id: "reviews", label: "Post-trade reviews" },
        { id: "macro", label: "Market" },
        { id: "voice", label: "Voice" },
      ],
      activeRoom: "ideas",
      desk: "Futures",
      symbol: "ES — SHORT",
      disclaimer: "An illustration of a note. Not a live idea, not a signal, and not an invitation to take a position.",
      fields: [
        { title: "Thesis", body: "Why the idea exists, in the member’s words." },
        { title: "Entry", body: "The condition that would open the trade." },
        { title: "Invalidation", body: "The point where the idea is wrong." },
        { title: "Risk", body: "Size and loss, defined before the order." },
        { title: "Management", body: "How the trade is handled if it moves." },
        { title: "Review", body: "What was planned, what was done, what changes." },
      ],
    },
    education: {
      index: "02",
      kicker: "Education",
      title: "Deepen what you understand.",
      body: "The club is also a place for financial and entrepreneurial knowledge. It is not a school, and there is no course for sale.",
      personalTitle: "Personal finance",
      personal: ["Budget and personal finances", "Credit and debt", "Personal tax", "Investing"],
      buildTitle: "Building",
      build: [
        "Reading a business decision",
        "Talking about partnership without a promise",
        "Creating something, only when the people are right",
      ],
      line: "You learn from members. You do not buy a program.",
    },
    network: {
      index: "03",
      kicker: "Network",
      title: "Sometimes the edge is a person.",
      body: "You do not enter a conversation. You enter a network of traders, finance professionals, entrepreneurs and ambitious people.",
      businessTitle: "Relationships can become something else.",
      business:
        "Collaborations, introductions, investment conversations, and sometimes the idea of building together. The club makes the meeting possible. It does not guarantee a deal, a hire, a partner or capital.",
      peopleNote: "Illustrative profiles. Not current members. Not results.",
      people: [
        { name: "Alex", role: "Futures trader", city: "Montreal", tags: ["Futures", "Macro"] },
        { name: "Sarah", role: "Research", city: "Quebec City", tags: ["Equities", "Finance"] },
        { name: "Marc", role: "Entrepreneur", city: "Montreal", tags: ["Builder", "Fintech"] },
        { name: "Thomas", role: "Funded trader", city: "Toronto", tags: ["Prop", "Futures"] },
      ],
    },
    room: {
      index: "04",
      kicker: "The room",
      title: "The club also exists off the screen.",
      body: "MONEY starts in Quebec. Montreal is the first room. None of these gatherings have happened. What follows is the intention, not a past calendar.",
      gatherings: [
        { title: "Private dinners", body: "Few people. Serious conversations." },
        { title: "Market sessions", body: "Working through the week, with nothing to copy." },
        { title: "Meetups", body: "A face for the people in the club." },
        { title: "A summit", body: "One room, later, when the club earns it." },
      ],
      cities: "Quebec · Montreal",
      later: "Other cities may follow. They are not announced.",
    },
    members: {
      kicker: "Members",
      title: "For people who take this seriously.",
      profiles: [
        { title: "The trader", body: "Independent or funded. Looking for peers, not a signal feed." },
        { title: "The finance professional", body: "Already working in markets, looking for a wider circle." },
        { title: "The entrepreneur", body: "Building something, and wanting relationships that understand markets." },
        { title: "The ambitious person", body: "Wanting to progress financially and learn from demanding people." },
      ],
    },
    membership: {
      kicker: "Membership",
      title: "How you enter.",
      terms: [
        { title: "The club", body: "A private community. Discussion, rooms, profiles." },
        { title: "Trading", body: "Process, journals, reviews. Not signals." },
        { title: "Education", body: "Exchange on personal finance and on what members are building." },
        { title: "Network and room", body: "Introductions and, when they exist, gatherings. Nothing is guaranteed." },
      ],
      note: "Applications open periodically.",
    },
    founding: {
      kicker: "Founding 100",
      title: "The first generation of MONEY.",
      body: "One hundred people. Not ten thousand. The ones who belong in the first room, in Quebec.",
      benefits: [
        "Lifetime founding status",
        "Founding member profile",
        "Priority when the room opens",
        "Preferred membership pricing",
        "Private founding group",
        "A say in the club’s culture",
      ],
      cta: "Join the founding list",
    },
    founders: {
      kicker: "Founders",
      title: "Built by traders. Built as a club.",
      paragraphs: [
        "Founded by two traders with different paths and the same obsession: the markets.",
        "One is building toward consistent profitability. The other is already trading with a funded account.",
        "We built MONEY because we could not find a serious place: to exchange on process, to learn, to know each other, and to leave room for what can start between people.",
      ],
      back: "Back to the club",
    },
    closing: {
      title: "The next step starts with the right people.",
      body: "Join the founding list.",
    },
    form: {
      name: "Name",
      email: "Email",
      city: "City",
      focus: "What you do",
      submit: "Join the list",
      error: "A name and a valid email are required.",
      note: "Nothing is sent. The list is not open yet, so this does not confirm a place.",
      kept: "Kept on this device. Nothing was sent.",
      notOpen: "{name}, the founding list is not open yet. This does not confirm a place.",
    },
    footer: {
      line: "Trading is the common language. The club is the people.",
      contact: "Contact",
      club: "Private club · Quebec",
      label: "Footer",
    },
    contact: {
      kicker: "Contact",
      title: "Join the founding list.",
      body: "Instagram, X, YouTube and Discord are the club’s future channels. The links go to those platforms. They are not active MONEY profiles yet.",
    },
  },
};
