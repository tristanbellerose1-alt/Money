export type Lang = "fr" | "en";

type Pair = { title: string; body: string };
type Person = { name: string; role: string; city: string; tags: string[] };
type Room = { id: string; label: string };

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
    network: string;
    events: string;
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
    marks: string;
  };
  marquee: { label: string; items: string[] };
  rail: { label: string; items: { id: string; label: string }[] };
  manifesto: {
    kicker: string;
    title: string;
    titleLine2: string;
    lines: string[];
    paragraphs: string[];
  };
  club: { kicker: string; title: string; blocks: Pair[]; line: string };
  trader: { kicker: string; title: string; profiles: Pair[] };
  trading: {
    kicker: string;
    title: string;
    body: string;
    noteLabel: string;
    notRecommendation: string;
    rooms: Room[];
    activeRoom: string;
    desk: string;
    symbol: string;
    disclaimer: string;
    fields: Pair[];
  };
  network: { kicker: string; title: string; body: string; people: Person[] };
  business: { kicker: string; title: string; body: string; topics: Pair[] };
  events: {
    kicker: string;
    title: string;
    body: string;
    gatherings: Pair[];
    cities: string;
  };
  membership: { kicker: string; title: string; terms: Pair[]; note: string };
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

const railIds = [
  "manifesto",
  "club",
  "trader",
  "trading",
  "network",
  "business",
  "events",
  "membership",
  "founding",
  "founders",
] as const;

function rail(labels: string[]) {
  return railIds.map((id, index) => ({ id, label: labels[index] }));
}

export const copy: Record<Lang, Copy> = {
  fr: {
    skip: "Aller au contenu",
    meta: {
      homeTitle: "MONEY — Là où les traders se rencontrent.",
      description:
        "Un club privé pour les traders qui veulent mieux trader, bâtir des relations et rencontrer des personnes qui partagent leur ambition.",
      aboutTitle: "Fondateurs — MONEY",
      aboutDescription:
        "MONEY a été fondé par deux traders qui cherchaient un endroit sérieux pour échanger des idées, bâtir des relations et créer des occasions au-delà du graphique.",
      contactTitle: "Contact — MONEY",
      contactDescription:
        "Rejoindre la liste des fondateurs de MONEY. Les candidatures ne sont pas ouvertes.",
    },
    nav: {
      primary: "Principal",
      mobile: "Mobile",
      club: "Le club",
      trading: "Trading",
      network: "Réseau",
      events: "Événements",
      membership: "Adhésion",
      waitlist: "Rejoindre la liste",
      waitlistShort: "REJOINDRE LA LISTE",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      language: "Langue",
    },
    hero: {
      kicker: "Club de trading privé",
      title: "Là où les traders se rencontrent.",
      body: "Une communauté privée pour les traders qui veulent mieux trader, bâtir des relations significatives et rencontrer des personnes qui partagent leur ambition.",
      waitlist: "Rejoindre la liste",
      explore: "Découvrir le club",
      marks: "Traders · Marchés · Affaires · Événements",
    },
    marquee: {
      label: "Le club, en une ligne",
      items: [
        "Les marchés sont la langue commune",
        "Les personnes sont le produit",
        "Traders",
        "Marchés",
        "Affaires",
        "Événements",
        "Partagez votre processus, pas seulement votre prédiction",
      ],
    },
    rail: {
      label: "Sections de la page",
      items: rail([
        "Manifeste",
        "Le club",
        "Le trader",
        "Trading",
        "Réseau",
        "Affaires",
        "Événements",
        "Adhésion",
        "Les 100 fondateurs",
        "Fondateurs",
      ]),
    },
    manifesto: {
      kicker: "Manifeste",
      title: "Trader peut être un exercice solitaire.",
      titleLine2: "Ça n’a pas à l’être.",
      lines: [
        "Les marchés sont compétitifs.",
        "Les heures sont longues.",
        "Les décisions se prennent souvent seul.",
      ],
      paragraphs: [
        "Nous croyons que les meilleurs traders ne devraient pas avoir à construire leur parcours seuls.",
        "MONEY réunit des traders, des professionnels des marchés, des entrepreneurs et des personnes ambitieuses qui partagent une même obsession : progresser.",
      ],
    },
    club: {
      kicker: "Le club",
      title: "Plus qu’une communauté de trading.",
      blocks: [
        {
          title: "Trading",
          body: "Partagez des idées. Revoyez vos trades. Remettez votre réflexion en question.",
        },
        {
          title: "Personnes",
          body: "Rencontrez des traders et des professionnels qui comprennent le monde dans lequel vous opérez.",
        },
        {
          title: "Affaires",
          body: "Créez des relations, des collaborations et des occasions au-delà des marchés.",
        },
        {
          title: "Événements",
          body: "Rencontrez la communauté en personne, lors de dîners privés, de séances de marché et d’événements exclusifs.",
        },
      ],
      line: "Vous ne rejoignez pas un autre Discord. Vous rejoignez les personnes qui s’y trouvent.",
    },
    trader: {
      kicker: "Le trader",
      title: "Conçu pour les personnes qui prennent les marchés au sérieux.",
      profiles: [
        {
          title: "Le trader indépendant",
          body: "Il trade seul et cherche des pairs sérieux.",
        },
        {
          title: "Le trader financé",
          body: "Il construit sa constance et veut échanger avec d’autres traders financés.",
        },
        {
          title: "Le professionnel des marchés",
          body: "Il travaille dans les marchés et cherche un réseau plus large.",
        },
        {
          title: "Le bâtisseur",
          body: "Entrepreneur, développeur, analyste ou fondateur qui construit autour de la finance.",
        },
      ],
    },
    trading: {
      kicker: "Trading",
      title: "Trader ensemble. Penser seul.",
      body: "Partagez votre processus, pas seulement votre prédiction. MONEY n’est pas un service de signaux.",
      noteLabel: "Note d’un membre — exemple de format",
      notRecommendation: "Pas une recommandation",
      rooms: [
        { id: "rooms", label: "Salles de marché" },
        { id: "ideas", label: "Idées de trade" },
        { id: "charts", label: "Graphiques" },
        { id: "journals", label: "Journaux" },
        { id: "reviews", label: "Revues post-trade" },
        { id: "macro", label: "Discussions macro" },
        { id: "watchlists", label: "Listes de suivi" },
        { id: "voice", label: "Salles vocales" },
      ],
      activeRoom: "ideas",
      desk: "Desk futures",
      symbol: "ES — SHORT",
      disclaimer:
        "Illustration de la façon dont un membre pourrait écrire un trade. Ce n’est pas une idée en cours, ni un signal, ni une invitation à prendre position.",
      fields: [
        { title: "Thèse", body: "Pourquoi l’idée existe, dans les mots du trader." },
        { title: "Entrée", body: "La condition qui ouvrirait le trade. Pas un tuyau." },
        { title: "Invalidation", body: "Le point où l’idée est fausse." },
        { title: "Risque", body: "Taille et perte, définies avant l’ordre." },
        { title: "Gestion", body: "Comment le trade est mené s’il bouge." },
        { title: "Revue post-trade", body: "Ce qui était prévu, ce qui a été fait, ce qui change." },
      ],
    },
    network: {
      kicker: "Le réseau",
      title: "Votre avantage n’est pas toujours une autre stratégie. Parfois, c’est une autre personne.",
      body: "Vous n’entrez pas dans une conversation. Vous entrez dans un réseau. Les profils ci-dessous sont illustratifs. Ce ne sont pas des membres actuels, et ce ne sont pas des résultats.",
      people: [
        { name: "Alex", role: "Trader futures", city: "Montréal", tags: ["Futures", "Macro"] },
        { name: "Sarah", role: "Recherche quantitative", city: "Toronto", tags: ["Quant", "Actions"] },
        { name: "Marc", role: "Entrepreneur / investisseur", city: "New York", tags: ["Fintech", "Entrepreneur"] },
        { name: "Thomas", role: "Trader financé", city: "Miami", tags: ["Prop", "Futures"] },
      ],
    },
    business: {
      kicker: "Affaires",
      title: "Les marchés créent des occasions. Les personnes créent des entreprises.",
      body: "Un endroit pour rencontrer des personnes que vous n’auriez probablement jamais rencontrées autrement. Le club ne garantit ni une entente, ni une embauche, ni un associé, ni du capital.",
      topics: [
        { title: "Collaborations", body: "Un travail qui commence parce que deux membres se font confiance." },
        { title: "Cofondateurs", body: "Une personne qui voit le même problème depuis un autre bureau." },
        { title: "Fintech", body: "Des bâtisseurs et des traders dans la même pièce." },
        { title: "Embauche", body: "Des conversations qui peuvent devenir un rôle. Rien n’est placé pour vous." },
        { title: "Partenariats", body: "Des firmes, des outils et des projets présentés par des membres." },
        { title: "Conversations d’investissement", body: "Un endroit pour parler. Pas une promesse de capital." },
        { title: "Introductions", body: "Un nom, donné avec soin, quand il est utile aux deux personnes." },
      ],
    },
    events: {
      kicker: "Événements",
      title: "Le marché ne s’arrête pas à l’écran.",
      body: "C’est la salle que le club est en train de préparer. Aucune de ces rencontres n’a eu lieu. Les villes nomment l’ambition, pas un calendrier passé.",
      gatherings: [
        { title: "Dîners privés", body: "Petits groupes. Conversations sérieuses." },
        { title: "Séances de marché", body: "Des traders qui décortiquent la semaine." },
        { title: "Rencontres de traders", body: "Rencontrer les personnes derrière les écrans." },
        { title: "Sommet annuel", body: "Une salle. Des centaines de personnes tournées vers les marchés." },
      ],
      cities: "Montréal · Toronto · New York · Londres",
    },
    membership: {
      kicker: "Adhésion",
      title: "Comment le club fonctionne.",
      terms: [
        { title: "Adhésion", body: "Communauté privée. Discussions de marché, salles de trading, profils de membres." },
        { title: "Événements", body: "Accès aux rencontres privées et aux événements des membres." },
        { title: "Réseau", body: "Entrer en contact avec des traders, des fondateurs et des professionnels des marchés." },
        { title: "Occasions", body: "Collaborations, introductions et relations d’affaires." },
      ],
      note: "Les candidatures ouvrent périodiquement.",
    },
    founding: {
      kicker: "Les 100 fondateurs",
      title: "Nous formons la première génération de MONEY.",
      body: "Cent membres fondateurs. Pas dix mille noms. Les cent premières personnes qui ont leur place dans la salle.",
      benefits: [
        "Statut de fondateur à vie",
        "Profil de membre fondateur",
        "Accès prioritaire aux événements",
        "Tarif d’adhésion préférentiel",
        "Groupe privé des fondateurs",
        "Un mot à dire sur l’évolution du club",
      ],
      cta: "Rejoindre la liste des fondateurs",
    },
    founders: {
      kicker: "Fondateurs",
      title: "Bâti par des traders. Bâti pour des traders.",
      paragraphs: [
        "Fondé par deux traders aux parcours différents, mais avec la même obsession : les marchés.",
        "L’un construit son chemin vers une rentabilité constante. L’autre trade déjà avec un compte financé.",
        "Nous avons bâti MONEY parce que nous voulions quelque chose que nous ne trouvions pas : un endroit sérieux où les traders peuvent échanger des idées, bâtir des relations et créer des occasions au-delà du graphique.",
      ],
      back: "Retour au club",
    },
    closing: {
      title: "Le prochain trade commence avec les bonnes personnes.",
      body: "Rejoignez la liste des fondateurs.",
    },
    form: {
      name: "Nom",
      email: "Courriel",
      city: "Ville",
      focus: "Ce que vous tradez",
      submit: "Rejoindre la liste",
      error: "Un nom et un courriel valide sont requis.",
      note: "Rien n’est envoyé. La liste des fondateurs n’est pas encore ouverte, donc ceci ne confirme pas de place.",
      kept: "Conservé sur cet appareil. Rien n’a été envoyé.",
      notOpen: "{name}, la liste des fondateurs n’est pas encore ouverte. Ceci ne confirme pas de place.",
    },
    footer: {
      line: "Les marchés sont la langue commune. Les personnes sont le produit.",
      contact: "Contact",
      club: "Club de trading privé",
      label: "Pied de page",
    },
    contact: {
      kicker: "Contact",
      title: "Rejoindre la liste des fondateurs.",
      body: "Instagram, X, YouTube et Discord sont nommés ici comme les futurs canaux du club. Les liens mènent à ces plateformes. Ce ne sont pas encore des profils MONEY actifs.",
    },
  },
  en: {
    skip: "Skip to content",
    meta: {
      homeTitle: "MONEY — Where traders meet.",
      description:
        "A private club for traders who want to trade better, build relationships and meet people who share their ambition.",
      aboutTitle: "Founders — MONEY",
      aboutDescription:
        "MONEY was founded by two traders who wanted a serious place to exchange ideas, build relationships and create opportunities beyond the chart.",
      contactTitle: "Contact — MONEY",
      contactDescription: "Join the MONEY founding list. Applications are not open.",
    },
    nav: {
      primary: "Primary",
      mobile: "Mobile",
      club: "The Club",
      trading: "Trading",
      network: "Network",
      events: "Events",
      membership: "Membership",
      waitlist: "Join the waitlist",
      waitlistShort: "JOIN THE WAITLIST",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Language",
    },
    hero: {
      kicker: "Private trading club",
      title: "Where traders meet.",
      body: "A private community for traders who want to trade better, build meaningful relationships and connect with people who share their ambition.",
      waitlist: "Join the waitlist",
      explore: "Explore the club",
      marks: "Traders · Markets · Business · Events",
    },
    marquee: {
      label: "The club, in one line",
      items: [
        "The markets are the common language",
        "The people are the product",
        "Traders",
        "Markets",
        "Business",
        "Events",
        "Share your process, not just your prediction",
      ],
    },
    rail: {
      label: "Page sections",
      items: rail([
        "Manifesto",
        "The Club",
        "The Trader",
        "Trading",
        "Network",
        "Business",
        "Events",
        "Membership",
        "Founding 100",
        "Founders",
      ]),
    },
    manifesto: {
      kicker: "Manifesto",
      title: "Trading can be a lonely game.",
      titleLine2: "It doesn't have to be.",
      lines: ["Markets are competitive.", "The hours are long.", "The decisions are often made alone."],
      paragraphs: [
        "We believe the best traders shouldn't have to build their journey alone.",
        "MONEY brings together traders, market professionals, entrepreneurs and ambitious people who share a common obsession: getting better.",
      ],
    },
    club: {
      kicker: "The club",
      title: "More than a trading community.",
      blocks: [
        { title: "Trading", body: "Share ideas. Review trades. Challenge your thinking." },
        { title: "People", body: "Meet traders and professionals who understand the world you operate in." },
        { title: "Business", body: "Create relationships, collaborations and opportunities beyond the markets." },
        { title: "Events", body: "Meet the community in real life through private dinners, market sessions and exclusive events." },
      ],
      line: "You don't join for another Discord. You join for the people inside it.",
    },
    trader: {
      kicker: "The trader",
      title: "Built for people who take the markets seriously.",
      profiles: [
        { title: "The independent trader", body: "Trading on their own, looking for serious peers." },
        { title: "The funded trader", body: "Building consistency and looking to exchange with other funded traders." },
        { title: "The market professional", body: "Working professionally in markets and looking for a broader network." },
        { title: "The builder", body: "Entrepreneur, developer, analyst or founder building around finance." },
      ],
    },
    trading: {
      kicker: "Trading",
      title: "Trade together. Think independently.",
      body: "Share your process, not just your prediction. MONEY is not a signal service.",
      noteLabel: "A member note — example format",
      notRecommendation: "Not a recommendation",
      rooms: [
        { id: "rooms", label: "Market rooms" },
        { id: "ideas", label: "Trade ideas" },
        { id: "charts", label: "Charts" },
        { id: "journals", label: "Journals" },
        { id: "reviews", label: "Post-trade reviews" },
        { id: "macro", label: "Macro discussions" },
        { id: "watchlists", label: "Watchlists" },
        { id: "voice", label: "Voice rooms" },
      ],
      activeRoom: "ideas",
      desk: "Futures desk",
      symbol: "ES — SHORT",
      disclaimer:
        "An illustration of how a member might write a trade. It is not a live idea, not a signal, and not an invitation to take a position.",
      fields: [
        { title: "Thesis", body: "Why the idea exists, in the trader’s own words." },
        { title: "Entry", body: "The condition that would open the trade. Not a tip." },
        { title: "Invalidation", body: "The point where the idea is wrong." },
        { title: "Risk", body: "Size and loss, defined before the order." },
        { title: "Management", body: "How the trade is handled if it moves." },
        { title: "Post-trade review", body: "What was planned, what was done, what changes." },
      ],
    },
    network: {
      kicker: "The network",
      title: "Your edge is not always another strategy. Sometimes it's another person.",
      body: "You don't enter a conversation. You enter a network. The profiles below are illustrative. They are not current members, and they are not results.",
      people: [
        { name: "Alex", role: "Futures trader", city: "Montréal", tags: ["Futures", "Macro"] },
        { name: "Sarah", role: "Quant research", city: "Toronto", tags: ["Quant", "Equities"] },
        { name: "Marc", role: "Entrepreneur / investor", city: "New York", tags: ["Fintech", "Entrepreneur"] },
        { name: "Thomas", role: "Funded trader", city: "Miami", tags: ["Prop", "Futures"] },
      ],
    },
    business: {
      kicker: "Business",
      title: "Markets create opportunities. People create businesses.",
      body: "A place to meet people you would probably never meet otherwise. The club does not guarantee a deal, a hire, a partner or capital.",
      topics: [
        { title: "Collaborations", body: "Work that starts because two members trust each other." },
        { title: "Cofounders", body: "A person who sees the same problem from another desk." },
        { title: "Fintech", body: "Builders and traders in the same room." },
        { title: "Hiring", body: "Conversations that can become a role. Nothing is placed for you." },
        { title: "Partnerships", body: "Firms, tools and projects introduced by members." },
        { title: "Investment conversations", body: "A place to talk. Not a promise of capital." },
        { title: "Introductions", body: "A name, given carefully, when it is useful to both people." },
      ],
    },
    events: {
      kicker: "Events",
      title: "The market doesn't stop at the screen.",
      body: "This is the room the club is being built to hold. None of these gatherings have taken place. The cities name the ambition, not a past calendar.",
      gatherings: [
        { title: "Private dinners", body: "Small groups. Serious conversations." },
        { title: "Market sessions", body: "Traders breaking down the week." },
        { title: "Trader meetups", body: "Meet the people behind the screens." },
        { title: "Annual summit", body: "One room. Hundreds of market-minded people." },
      ],
      cities: "Montréal · Toronto · New York · London",
    },
    membership: {
      kicker: "Membership",
      title: "How the club works.",
      terms: [
        { title: "Membership", body: "Private community. Market discussions, trading rooms, member profiles." },
        { title: "Events", body: "Access to private gatherings and member events." },
        { title: "Network", body: "Connect with traders, founders and market professionals." },
        { title: "Opportunities", body: "Collaborations, introductions and business relationships." },
      ],
      note: "Applications open periodically.",
    },
    founding: {
      kicker: "Founding 100",
      title: "We're building the first generation of MONEY.",
      body: "One hundred founding members. Not ten thousand names. The first hundred people who belong in the room.",
      benefits: [
        "Lifetime founding status",
        "Founding member profile",
        "Priority access to events",
        "Preferred membership pricing",
        "Private founding group",
        "A say in how the club evolves",
      ],
      cta: "Join the founding list",
    },
    founders: {
      kicker: "Founders",
      title: "Built by traders. Built for traders.",
      paragraphs: [
        "Founded by two traders with different paths but the same obsession: the markets.",
        "One is building toward becoming a consistently profitable trader. The other is already trading with a funded account.",
        "We built MONEY because we wanted something we couldn't find: a serious place where traders could exchange ideas, build relationships and create opportunities beyond the chart.",
      ],
      back: "Back to the club",
    },
    closing: {
      title: "The next trade starts with the right people.",
      body: "Join the founding list.",
    },
    form: {
      name: "Name",
      email: "Email",
      city: "City",
      focus: "What you trade",
      submit: "Join the waitlist",
      error: "A name and a valid email are required.",
      note: "Nothing is sent. The founding list is not open yet, so this does not confirm a place.",
      kept: "Kept on this device. Nothing was sent.",
      notOpen: "{name}, the founding list is not open yet. This does not confirm a place.",
    },
    footer: {
      line: "The markets are the common language. The people are the product.",
      contact: "Contact",
      club: "Private trading club",
      label: "Footer",
    },
    contact: {
      kicker: "Contact",
      title: "Join the founding list.",
      body: "Instagram, X, YouTube and Discord are named here as the club's future channels. The links go to those platforms. They are not active MONEY profiles yet.",
    },
  },
};
