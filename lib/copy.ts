export type Lang = "fr" | "en";

type Line = { title: string; body: string };
type Spec = { label: string; value: string };

export type Discipline = {
  id: string;
  name: string;
  line: string;
  body: string;
  image: string;
  alt: string;
  specs: Spec[];
};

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
    disciplines: string;
    network: string;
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
    primary: string;
    secondary: string;
    scroll: string;
    alt: string;
  };
  intro: { eyebrow: string; statement: string; body: string; not: string[] };
  disciplines: { eyebrow: string; title: string; body: string; choose: string; items: Discipline[] };
  figures: { eyebrow: string; items: { value: number; label: string }[]; note: string };
  desk: {
    eyebrow: string;
    title: string;
    body: string;
    noteLabel: string;
    notRecommendation: string;
    market: string;
    symbol: string;
    disclaimer: string;
    fields: Line[];
    image: string;
  };
  network: {
    eyebrow: string;
    title: string;
    body: string;
    alt: string;
    profilesTitle: string;
    profiles: Line[];
    note: string;
  };
  room: { eyebrow: string; title: string; body: string; gatherings: Line[]; city: string; alt: string };
  membership: { eyebrow: string; title: string; body: string; terms: Line[]; note: string };
  founding: { eyebrow: string; title: string; body: string; benefits: string[]; cta: string; alt: string };
  founders: { eyebrow: string; title: string; paragraphs: string[]; back: string };
  closing: { eyebrow: string; title: string; body: string };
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
  footer: { line: string; contact: string; founders: string; club: string; label: string; legal: string };
  contact: { eyebrow: string; title: string; body: string };
};

export const copy: Record<Lang, Copy> = {
  fr: {
    skip: "Aller au contenu",
    meta: {
      homeTitle: "The Orchestra — Au-delà des marchés. Au-delà de l’ordinaire.",
      description:
        "The Orchestra est un club privé né à Montréal. Le trading réunit ses membres. La finance personnelle, la fiscalité, la finance corporative, l’immobilier et le réseau les font avancer.",
      aboutTitle: "Fondateurs — The Orchestra",
      aboutDescription: "The Orchestra a été fondé par deux traders qui cherchaient un club sérieux.",
      contactTitle: "Contact — The Orchestra",
      contactDescription: "Rejoindre la liste des membres fondateurs de The Orchestra.",
    },
    nav: {
      primary: "Navigation principale",
      mobile: "Navigation mobile",
      club: "Le club",
      disciplines: "Disciplines",
      network: "Réseau",
      membership: "Adhésion",
      waitlist: "Rejoindre la liste",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      language: "Langue",
    },
    hero: {
      eyebrow: "Club privé",
      title: ["Au-delà des marchés.", "Au-delà de l’ordinaire."],
      body: "Un club privé pour les traders, les investisseurs et les personnes portées à comprendre les marchés, bâtir un patrimoine et créer des liens qui comptent.",
      primary: "Rejoindre la liste",
      secondary: "Découvrir le club",
      scroll: "Défiler",
      alt: "Une pièce privée au crépuscule, face à la ville et au fleuve.",
    },
    intro: {
      eyebrow: "Le club",
      statement: "Le trading nous réunit. L’ambition nous fait avancer.",
      body: "The Orchestra rassemble des traders, des professionnels de la finance et des entrepreneurs qui prennent leur progression au sérieux. On y vient pour les marchés. On y reste pour les personnes, le savoir et ce qui peut se bâtir ensemble.",
      not: ["Pas un groupe de signaux", "Pas un Discord de trading", "Pas une formation à vendre"],
    },
    disciplines: {
      eyebrow: "Disciplines",
      title: "Six disciplines. Un même niveau d’exigence.",
      body: "Le trading est la porte d’entrée. Le club couvre tout ce qui construit une trajectoire financière solide.",
      choose: "Choisir une discipline",
      items: [
        {
          id: "trading",
          name: "Trading",
          line: "Le point de rassemblement.",
          body: "Futures, actions, forex. Les membres partagent leur processus, écrivent leurs idées et revoient leurs trades. La culture du club est celle du processus, jamais celle du signal.",
          image: "/club/lp-desk.jpg",
          alt: "Un membre écrit dans un carnet devant son poste.",
          specs: [
            { label: "Marchés", value: "Futures, actions, forex" },
            { label: "Format", value: "Salles, journaux, revues post-trade" },
            { label: "Principe", value: "Le processus avant le résultat" },
          ],
        },
        {
          id: "personal",
          name: "Finance personnelle",
          line: "La base, tenue avec sérieux.",
          body: "Budget, crédit, endettement, épargne. Avant de chercher le prochain trade, les membres tiennent leurs propres finances avec la même rigueur.",
          image: "/club/lp-library.jpg",
          alt: "Une salle de lecture en béton et en chêne.",
          specs: [
            { label: "Sujets", value: "Budget, crédit, endettement" },
            { label: "Horizon", value: "Patrimoine à long terme" },
            { label: "Principe", value: "Comprendre avant d’investir" },
          ],
        },
        {
          id: "tax",
          name: "Fiscalité",
          line: "L’impôt, compris avant la décision.",
          body: "Fiscalité personnelle, revenus de placement, gains et pertes. Les membres en parlent pour comprendre. Ce ne sont pas des avis fiscaux.",
          image: "/club/lp-papers.jpg",
          alt: "Des documents et une plume sur une table de pierre.",
          specs: [
            { label: "Sujets", value: "Impôt personnel, revenus de placement" },
            { label: "Contexte", value: "Québec et Canada" },
            { label: "Principe", value: "Des échanges, pas un avis professionnel" },
          ],
        },
        {
          id: "corporate",
          name: "Finance corporative",
          line: "Lire une entreprise comme un marché.",
          body: "États financiers, structure du capital, évaluation. Pour comprendre ce que l’on achète, ce que l’on bâtit, et avec qui l’on s’associe.",
          image: "/club/lp-board.jpg",
          alt: "Une salle du conseil au-dessus de la ville.",
          specs: [
            { label: "Sujets", value: "États financiers, capital, évaluation" },
            { label: "Usage", value: "Analyser, s’associer, bâtir" },
            { label: "Principe", value: "Les chiffres avant l’histoire" },
          ],
        },
        {
          id: "realestate",
          name: "Immobilier",
          line: "L’actif, le financement, le risque.",
          body: "Lire un immeuble comme un actif : son financement, son rendement, ce qui peut mal tourner. Sans formule magique.",
          image: "/club/lp-facade.jpg",
          alt: "Une façade de pierre et de verre.",
          specs: [
            { label: "Sujets", value: "Acquisition, financement, levier" },
            { label: "Regard", value: "Le risque avant le rendement" },
            { label: "Principe", value: "Aucune promesse de gain" },
          ],
        },
        {
          id: "build",
          name: "Bâtir",
          line: "Parfois, créer ensemble.",
          body: "Quand les bonnes personnes se rencontrent, des collaborations, des investissements et des entreprises peuvent naître. Le club rend la rencontre possible. Il ne garantit rien d’autre.",
          image: "/club/lp-lounge.jpg",
          alt: "Un salon privé au crépuscule.",
          specs: [
            { label: "Forme", value: "Collaborations, associations, projets" },
            { label: "Condition", value: "Les bonnes personnes" },
            { label: "Principe", value: "Aucune affaire garantie" },
          ],
        },
      ],
    },
    figures: {
      eyebrow: "Le club en chiffres",
      items: [
        { value: 100, label: "places de membres fondateurs" },
        { value: 6, label: "disciplines" },
        { value: 1, label: "première ville : Montréal" },
        { value: 0, label: "signal de trading" },
      ],
      note: "Ce sont des intentions de lancement, pas des résultats.",
    },
    desk: {
      eyebrow: "Sur le desk",
      title: "Chaque idée s’écrit. Chaque trade se revoit.",
      body: "Au club, une idée n’est pas un appel. C’est un raisonnement écrit, que les autres membres peuvent questionner. Voici le format.",
      noteLabel: "Format d’une note de membre",
      notRecommendation: "Pas une recommandation",
      market: "Futures",
      symbol: "ES — Short",
      disclaimer: "Exemple de format. Ce n’est ni une idée en cours, ni un signal, ni une invitation à prendre position.",
      fields: [
        { title: "Thèse", body: "Pourquoi l’idée existe, dans les mots du membre." },
        { title: "Entrée", body: "La condition qui ouvrirait le trade." },
        { title: "Invalidation", body: "Le point où l’idée est fausse." },
        { title: "Risque", body: "Taille et perte maximale, définies avant l’ordre." },
        { title: "Gestion", body: "Comment le trade est mené s’il bouge." },
        { title: "Revue", body: "Ce qui était prévu, ce qui a été fait, ce qui change." },
      ],
      image: "/club/lp-desk.jpg",
    },
    network: {
      eyebrow: "Réseau",
      title: "Les bonnes personnes changent la trajectoire.",
      body: "Un réseau de gens qui visent plus haut et qui tirent les autres avec eux. Des introductions, des conversations sérieuses, et parfois des projets.",
      alt: "Un dîner privé entre membres. Image d’ambiance.",
      profilesTitle: "Pour qui",
      profiles: [
        { title: "Le trader", body: "Indépendant ou financé, il cherche des pairs, pas un flux de signaux." },
        { title: "Le professionnel de la finance", body: "Il travaille déjà dans les marchés et veut un cercle plus large." },
        { title: "L’entrepreneur", body: "Il bâtit quelque chose et veut des relations qui comprennent les marchés." },
        { title: "L’ambitieux", body: "Il veut progresser financièrement, auprès de gens exigeants." },
      ],
      note: "Images d’ambiance. Ce ne sont pas des membres actuels.",
    },
    room: {
      eyebrow: "La salle",
      title: "Le club existe aussi hors de l’écran.",
      body: "Montréal sera la première salle. Ces rencontres sont prévues, aucune n’a encore eu lieu.",
      gatherings: [
        { title: "Dîners privés", body: "Peu de personnes. Des conversations sérieuses." },
        { title: "Sessions de marché", body: "Reprendre la semaine ensemble, sans signal à recopier." },
        { title: "Rencontres", body: "Mettre un visage sur les membres du club." },
        { title: "Sommet annuel", body: "Une salle, plus tard, quand le club le justifiera." },
      ],
      city: "Montréal",
      alt: "Une table privée à la lumière basse.",
    },
    membership: {
      eyebrow: "Adhésion",
      title: "Une adhésion, pas un abonnement.",
      body: "On entre dans The Orchestra sur candidature. Le nombre de places est limité pour garder la qualité des échanges.",
      terms: [
        { title: "Le club", body: "Une communauté privée : discussions, salles, profils de membres." },
        { title: "Le trading", body: "Le processus, les journaux, les revues. Jamais de signaux." },
        { title: "Le savoir", body: "Finance personnelle, fiscalité, finance corporative, immobilier." },
        { title: "Le réseau", body: "Des introductions et, lorsqu’elles existent, des rencontres. Rien n’est garanti." },
      ],
      note: "Les candidatures ouvrent périodiquement. Aucun prix n’est annoncé avant l’ouverture.",
    },
    founding: {
      eyebrow: "Membres fondateurs",
      title: "La première génération de The Orchestra.",
      body: "Cent places. Pour celles et ceux qui veulent être dans la première salle.",
      benefits: [
        "Statut de membre fondateur à vie",
        "Accès prioritaire à l’ouverture",
        "Tarif d’adhésion préférentiel",
        "Groupe privé des fondateurs",
        "Une voix sur la culture du club",
      ],
      cta: "Rejoindre la liste des fondateurs",
      alt: "Un salon privé, le soir.",
    },
    founders: {
      eyebrow: "Fondateurs",
      title: "Bâti par des traders. Pensé comme un club.",
      paragraphs: [
        "The Orchestra a été fondé par deux traders aux parcours différents et à la même obsession : les marchés.",
        "L’un construit son chemin vers une rentabilité constante. L’autre trade déjà avec un compte financé.",
        "Nous ne trouvions pas d’endroit sérieux pour échanger sur le processus, apprendre au-delà du trading et rencontrer des gens qui visent haut. Nous l’avons donc créé.",
      ],
      back: "Retour au club",
    },
    closing: {
      eyebrow: "Liste des fondateurs",
      title: "La prochaine étape commence avec les bonnes personnes.",
      body: "Laissez vos coordonnées. Vous serez parmi les premiers informés de l’ouverture des candidatures.",
    },
    form: {
      name: "Nom",
      email: "Courriel",
      city: "Ville",
      focus: "Ce que vous faites",
      submit: "Rejoindre la liste",
      error: "Un nom et un courriel valide sont requis.",
      note: "Rien n’est envoyé pour l’instant : la liste n’est pas encore ouverte et ceci ne confirme pas de place.",
      kept: "Conservé sur cet appareil. Rien n’a été envoyé.",
      notOpen: "{name}, la liste des fondateurs n’est pas encore ouverte. Ceci ne confirme pas de place.",
    },
    footer: {
      line: "Au-delà des marchés. Au-delà de l’ordinaire.",
      contact: "Contact",
      founders: "Fondateurs",
      club: "Montréal, Québec",
      label: "Pied de page",
      legal: "The Orchestra ne fournit aucun conseil financier, fiscal ou en placement, ni aucun signal de trading.",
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
      homeTitle: "The Orchestra — Beyond the markets. Beyond the ordinary.",
      description:
        "The Orchestra is a private club born in Montreal. Trading brings its members together. Personal finance, tax, corporate finance, real estate and the network move them forward.",
      aboutTitle: "Founders — The Orchestra",
      aboutDescription: "The Orchestra was founded by two traders who were looking for a serious club.",
      contactTitle: "Contact — The Orchestra",
      contactDescription: "Join The Orchestra founding member list.",
    },
    nav: {
      primary: "Main navigation",
      mobile: "Mobile navigation",
      club: "The club",
      disciplines: "Disciplines",
      network: "Network",
      membership: "Membership",
      waitlist: "Join the list",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Language",
    },
    hero: {
      eyebrow: "Private club",
      title: ["Beyond the markets.", "Beyond the ordinary."],
      body: "A private club for traders, investors and people driven to understand markets, build wealth and create meaningful connections.",
      primary: "Join the list",
      secondary: "Discover the club",
      scroll: "Scroll",
      alt: "A private room at dusk, facing the city and the river.",
    },
    intro: {
      eyebrow: "The club",
      statement: "Trading brings us together. Ambition moves us forward.",
      body: "The Orchestra brings together traders, finance professionals and entrepreneurs who take their progress seriously. You come for the markets. You stay for the people, the knowledge, and what can be built together.",
      not: ["Not a signal group", "Not a trading Discord", "Not a course for sale"],
    },
    disciplines: {
      eyebrow: "Disciplines",
      title: "Six disciplines. One standard.",
      body: "Trading is the way in. The club covers everything that builds a solid financial trajectory.",
      choose: "Choose a discipline",
      items: [
        {
          id: "trading",
          name: "Trading",
          line: "The gathering point.",
          body: "Futures, equities, forex. Members share their process, write their ideas down and review their trades. The culture is process, never signals.",
          image: "/club/lp-desk.jpg",
          alt: "A member writes in a notebook at the desk.",
          specs: [
            { label: "Markets", value: "Futures, equities, forex" },
            { label: "Format", value: "Rooms, journals, post-trade reviews" },
            { label: "Principle", value: "Process before outcome" },
          ],
        },
        {
          id: "personal",
          name: "Personal finance",
          line: "The base, kept seriously.",
          body: "Budget, credit, debt, savings. Before looking for the next trade, members run their own finances with the same discipline.",
          image: "/club/lp-library.jpg",
          alt: "A reading room in concrete and oak.",
          specs: [
            { label: "Topics", value: "Budget, credit, debt" },
            { label: "Horizon", value: "Long-term wealth" },
            { label: "Principle", value: "Understand before investing" },
          ],
        },
        {
          id: "tax",
          name: "Tax",
          line: "Tax, understood before the decision.",
          body: "Personal tax, investment income, gains and losses. Members discuss it to understand it. This is not tax advice.",
          image: "/club/lp-papers.jpg",
          alt: "Documents and a fountain pen on a stone desk.",
          specs: [
            { label: "Topics", value: "Personal tax, investment income" },
            { label: "Context", value: "Quebec and Canada" },
            { label: "Principle", value: "Discussion, not professional advice" },
          ],
        },
        {
          id: "corporate",
          name: "Corporate finance",
          line: "Read a company like a market.",
          body: "Financial statements, capital structure, valuation. To understand what you buy, what you build, and who you partner with.",
          image: "/club/lp-board.jpg",
          alt: "A boardroom above the city.",
          specs: [
            { label: "Topics", value: "Statements, capital, valuation" },
            { label: "Use", value: "Analyse, partner, build" },
            { label: "Principle", value: "Numbers before the story" },
          ],
        },
        {
          id: "realestate",
          name: "Real estate",
          line: "The asset, the financing, the risk.",
          body: "Read a building as an asset: its financing, its yield, and what can go wrong. No magic formula.",
          image: "/club/lp-facade.jpg",
          alt: "A stone and glass facade.",
          specs: [
            { label: "Topics", value: "Acquisition, financing, leverage" },
            { label: "Lens", value: "Risk before return" },
            { label: "Principle", value: "No promised gain" },
          ],
        },
        {
          id: "build",
          name: "Building",
          line: "Sometimes, creating together.",
          body: "When the right people meet, collaborations, investments and companies can follow. The club makes the meeting possible. It guarantees nothing else.",
          image: "/club/lp-lounge.jpg",
          alt: "A private lounge at dusk.",
          specs: [
            { label: "Form", value: "Collaborations, partnerships, projects" },
            { label: "Condition", value: "The right people" },
            { label: "Principle", value: "No guaranteed deal" },
          ],
        },
      ],
    },
    figures: {
      eyebrow: "The club in numbers",
      items: [
        { value: 100, label: "founding member places" },
        { value: 6, label: "disciplines" },
        { value: 1, label: "first city: Montreal" },
        { value: 0, label: "trading signals" },
      ],
      note: "These are launch intentions, not results.",
    },
    desk: {
      eyebrow: "On the desk",
      title: "Every idea is written. Every trade is reviewed.",
      body: "In the club, an idea is not a call. It is written reasoning that other members can question. This is the format.",
      noteLabel: "Member note format",
      notRecommendation: "Not a recommendation",
      market: "Futures",
      symbol: "ES — Short",
      disclaimer: "Example format. Not a live idea, not a signal, and not an invitation to take a position.",
      fields: [
        { title: "Thesis", body: "Why the idea exists, in the member’s words." },
        { title: "Entry", body: "The condition that would open the trade." },
        { title: "Invalidation", body: "The point where the idea is wrong." },
        { title: "Risk", body: "Size and maximum loss, set before the order." },
        { title: "Management", body: "How the trade is handled if it moves." },
        { title: "Review", body: "What was planned, what was done, what changes." },
      ],
      image: "/club/lp-desk.jpg",
    },
    network: {
      eyebrow: "Network",
      title: "The right people change the trajectory.",
      body: "A network of people who aim higher and bring others with them. Introductions, serious conversations, and sometimes projects.",
      alt: "A private dinner between members. Atmosphere image.",
      profilesTitle: "Who it is for",
      profiles: [
        { title: "The trader", body: "Independent or funded, looking for peers rather than a signal feed." },
        { title: "The finance professional", body: "Already working in markets, looking for a wider circle." },
        { title: "The entrepreneur", body: "Building something, and wanting relationships that understand markets." },
        { title: "The ambitious", body: "Wanting to progress financially, among demanding people." },
      ],
      note: "Atmosphere images. These are not current members.",
    },
    room: {
      eyebrow: "The room",
      title: "The club also exists off the screen.",
      body: "Montreal will be the first room. These gatherings are planned; none has taken place yet.",
      gatherings: [
        { title: "Private dinners", body: "Few people. Serious conversations." },
        { title: "Market sessions", body: "Working through the week together, with nothing to copy." },
        { title: "Meetups", body: "Putting faces to the members of the club." },
        { title: "Annual summit", body: "One room, later, when the club earns it." },
      ],
      city: "Montreal",
      alt: "A private table in low light.",
    },
    membership: {
      eyebrow: "Membership",
      title: "A membership, not a subscription.",
      body: "The Orchestra is joined by application. Places are limited to keep the quality of the conversation.",
      terms: [
        { title: "The club", body: "A private community: discussion, rooms, member profiles." },
        { title: "Trading", body: "Process, journals, reviews. Never signals." },
        { title: "Knowledge", body: "Personal finance, tax, corporate finance, real estate." },
        { title: "The network", body: "Introductions and, when they exist, gatherings. Nothing is guaranteed." },
      ],
      note: "Applications open periodically. No price is announced before opening.",
    },
    founding: {
      eyebrow: "Founding members",
      title: "The first generation of The Orchestra.",
      body: "One hundred places. For those who want to be in the first room.",
      benefits: [
        "Lifetime founding member status",
        "Priority access at opening",
        "Preferred membership pricing",
        "Private founders’ group",
        "A voice in the club’s culture",
      ],
      cta: "Join the founding list",
      alt: "A private lounge in the evening.",
    },
    founders: {
      eyebrow: "Founders",
      title: "Built by traders. Designed as a club.",
      paragraphs: [
        "The Orchestra was founded by two traders with different paths and the same obsession: the markets.",
        "One is building toward consistent profitability. The other already trades a funded account.",
        "We could not find a serious place to discuss process, learn beyond trading and meet people who aim high. So we built it.",
      ],
      back: "Back to the club",
    },
    closing: {
      eyebrow: "Founding list",
      title: "The next step starts with the right people.",
      body: "Leave your details. You will be among the first to know when applications open.",
    },
    form: {
      name: "Name",
      email: "Email",
      city: "City",
      focus: "What you do",
      submit: "Join the list",
      error: "A name and a valid email are required.",
      note: "Nothing is sent for now: the list is not open yet and this does not confirm a place.",
      kept: "Kept on this device. Nothing was sent.",
      notOpen: "{name}, the founding list is not open yet. This does not confirm a place.",
    },
    footer: {
      line: "Beyond the markets. Beyond the ordinary.",
      contact: "Contact",
      founders: "Founders",
      club: "Montreal, Quebec",
      label: "Footer",
      legal: "The Orchestra does not provide financial, tax or investment advice, nor trading signals.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Join the founding list.",
      body: "Instagram, X, YouTube and Discord will be the club’s channels. These links go to the platforms; The Orchestra profiles are not active yet.",
    },
  },
};
