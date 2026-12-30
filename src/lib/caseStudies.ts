import type { Pair } from "../context/LanguageContext";

export interface CaseStudy {
  /** The page lives at /work/<slug>. */
  slug: string;
  title: string;
  headline: Pair;
  media: { src: string; video?: string; alt: Pair };
  problem: Pair;
  choices: { what: Pair; why: Pair }[];
  results: { figure: Pair; text: Pair }[];
  limits: Pair;
  links: { label: Pair; href: string }[];
}

const GITHUB: Pair = ["Code", "Code"];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "openproxyai",
    title: "OpenProxyAI",
    headline: ["One controlled door to every AI model", "Une seule porte, contrôlée, vers tous les modèles d'IA"],
    media: { src: "/projects/openproxyai-console.webp", alt: ["The console: each model with the data it may receive", "La console : chaque modèle et les données qu'il peut recevoir"] },
    problem: [
      "Teams send company data to several AI providers, each with its own key and its own logs. When someone asks who sent what, or why a private number left the company, nobody can answer.",
      "Les équipes envoient des données de l'entreprise à plusieurs fournisseurs d'IA, chacun avec sa clé et ses journaux. Quand on demande qui a envoyé quoi, ou pourquoi un numéro privé est sorti, personne ne peut répondre.",
    ],
    choices: [
      { what: ["Same API as OpenAI", "La même API qu'OpenAI"], why: ["An app changes one address and keeps its code. A tool that asks for a rewrite does not get adopted.", "Une application change une adresse et garde son code. Un outil qui demande tout réécrire n'est pas adopté."] },
      { what: ["Refuse, never fall back quietly", "Refuser, jamais de repli silencieux"], why: ["If no model is cleared for confidential data, the request stops before any provider sees it. A silent switch to another model would be the leak itself.", "Si aucun modèle n'est autorisé pour des données confidentielles, la requête s'arrête avant d'atteindre un fournisseur. Passer à un autre modèle sans le dire serait la fuite elle-même."] },
      { what: ["Separate customers in the database", "Séparer les clients dans la base de données"], why: ["PostgreSQL itself hides one customer's rows from another, so one forgotten filter in my code does not expose them.", "PostgreSQL cache lui-même les lignes d'un client aux autres : un filtre oublié dans mon code ne les expose pas."] },
      { what: ["Lock the tools that agents use", "Verrouiller les outils des agents"], why: ["A tool that changes after it was approved is refused, because its new description can carry hidden instructions.", "Un outil modifié après son approbation est refusé, car sa nouvelle description peut cacher des instructions."] },
    ],
    results: [
      { figure: ["0 calls", "0 appel"], text: ["reach the provider when a request holds a Social Security number. The block is logged with its reason.", "au fournisseur quand une requête contient un numéro de sécurité sociale. Le blocage est journalisé avec sa raison."] },
      { figure: ["1,900+", "1 900+"], text: ["backend tests, some of them on a real PostgreSQL to prove the separation.", "tests côté serveur, dont certains sur un vrai PostgreSQL pour prouver la séparation."] },
      { figure: ["1 command", "1 commande"], text: ["starts the full demo, with no key and no cost. The same walkthrough runs in the automatic checks.", "lance la démo complète, sans clé ni frais. Le même parcours tourne dans les vérifications automatiques."] },
    ],
    limits: [
      "Spotting hidden instructions relies on patterns and can flag harmless text, so by default it reports and does not block.",
      "La détection d'instructions cachées repose sur des motifs et peut signaler un texte inoffensif : par défaut, elle signale sans bloquer.",
    ],
    links: [
      { label: ["Site", "Site"], href: "https://openproxyai.com" },
      { label: GITHUB, href: "https://github.com/Rayyan-Oumlil/openproxyai" },
    ],
  },
  {
    slug: "risk-engine",
    title: "RiskEngine-CPP",
    headline: ["When can you trust an option price?", "Quand peut-on croire le prix d'une option ?"],
    media: { src: "/projects/riskengine-demo.webp", video: "/projects/riskengine-demo.mp4", alt: ["The live page: one option priced by several methods", "La page en ligne : une option évaluée par plusieurs méthodes"] },
    problem: [
      "The same option can be priced by a formula, a tree or a simulation, and its risk measured in several ways. They often agree. I wanted to know exactly when they stop, and by how much.",
      "La même option peut être évaluée par une formule, un arbre ou une simulation, et son risque mesuré de plusieurs façons. Souvent, tout concorde. Je voulais savoir exactement quand cela cesse, et de combien.",
    ],
    choices: [
      { what: ["Several methods on purpose", "Plusieurs méthodes, exprès"], why: ["Where an exact formula exists, it checks the others. Where it does not, their disagreement is the finding.", "Là où une formule exacte existe, elle vérifie les autres. Là où elle n'existe pas, leur désaccord est le résultat."] },
      { what: ["The same bits on any machine setting", "Les mêmes bits, quel que soit le réglage"], why: ["Results do not change with the number of threads or the processor instructions used. Without that, a faster version cannot be proven correct.", "Les résultats ne changent ni avec le nombre de fils d'exécution ni avec les instructions du processeur. Sans cela, on ne peut pas prouver qu'une version plus rapide est juste."] },
      { what: ["Real data to finish", "Des données réelles pour finir"], why: ["Models look good on their own examples. I replayed past crashes and fitted one model to 104 real option prices.", "Un modèle paraît bon sur ses propres exemples. J'ai rejoué des krachs passés et ajusté un modèle à 104 vrais prix d'options."] },
    ],
    results: [
      { figure: ["0, then 25.6", "0, puis 25,6"], text: ["The simplest risk measure sees no risk in a hedged position. Black Monday, replayed on it, loses 25.6, over five times the 4.6 received.", "La mesure de risque la plus simple ne voit aucun risque dans une position couverte. Le lundi noir, rejoué dessus, perd 25,6, plus de cinq fois les 4,6 reçus."] },
      { figure: ["360 → 44 ms", "360 → 44 ms"], text: ["to price an American option, with identical results to the last bit.", "pour évaluer une option américaine, avec des résultats identiques au bit près."] },
      { figure: ["0.6 or 2.4 points", "0,6 ou 2,4 points"], text: ["is how far the Heston model typically is from real prices: close at one year, wrong at two weeks.", "d'écart typique entre le modèle de Heston et les vrais prix : proche à un an, faux à deux semaines."] },
    ],
    limits: [
      "The real option prices come from a single day in 2002, and the risk study covers one kind of position on one index. It is an engineering project, not investment advice.",
      "Les vrais prix d'options viennent d'un seul jour de 2002, et l'étude du risque porte sur un type de position et un indice. C'est un projet d'ingénierie, pas un conseil en placement.",
    ],
    links: [
      { label: ["Try it", "Essayer"], href: "https://risk.rayyanoumlil.com" },
      { label: ["Report", "Rapport"], href: "https://github.com/Rayyan-Oumlil/risk-engine-cpp/blob/master/docs/model_risk_report.md" },
      { label: GITHUB, href: "https://github.com/Rayyan-Oumlil/risk-engine-cpp" },
    ],
  },
  {
    slug: "quintette",
    title: "Quintette",
    headline: ["A table of five or six, every week", "Une table de cinq ou six, chaque semaine"],
    media: { src: "/projects/quintette-demo.webp", video: "/projects/quintette-demo.mp4", alt: ["The demo on a phone, with invented people", "La démo sur téléphone, avec des personnes inventées"] },
    problem: [
      "A student who is new in Montréal can find events and group chats, but still has to walk in alone. Quintette gives a small group, a time and a public place. You only have to show up.",
      "Une personne qui arrive à Montréal pour étudier trouve des événements et des discussions de groupe, mais doit quand même y aller seule. Quintette donne un petit groupe, une heure et un lieu public. Il suffit de venir.",
    ],
    choices: [
      { what: ["Groups, never pairs", "Des groupes, jamais des duos"], why: ["No photos, no profiles to browse, no private messages. It keeps the app from turning into dating, and one absence does not end the evening.", "Pas de photos, pas de profils à parcourir, pas de messages privés. L'app ne devient pas un site de rencontre, et une absence n'annule pas la soirée."] },
      { what: ["A person approves every group", "Une personne approuve chaque groupe"], why: ["A weekly job proposes the tables, but no invitation leaves until someone has read the group and the place. Strangers are meeting: that check is worth an hour.", "Une tâche hebdomadaire propose les tables, mais aucune invitation ne part avant que quelqu'un ait relu le groupe et le lieu. Des inconnus se rencontrent : cette vérification en vaut la peine."] },
      { what: ["Rules in the database, not in the app", "Les règles dans la base, pas dans l'app"], why: ["Anyone can modify an app on their own phone. The database checks who is asking every time.", "N'importe qui peut modifier une app sur son téléphone. La base vérifie à chaque fois qui demande."] },
      { what: ["Forget on a schedule", "Oublier à date fixe"], why: ["Chats are erased 30 days after the meetup. Data that no longer exists cannot leak.", "Les discussions sont effacées 30 jours après la rencontre. Une donnée qui n'existe plus ne peut pas fuir."] },
    ],
    results: [
      { figure: ["Built", "Construit"], text: ["for iPhone, Android and the web, in French and English, with a separate page for the team.", "pour iPhone, Android et le web, en français et en anglais, avec une page à part pour l'équipe."] },
      { figure: ["Not launched", "Pas lancé"], text: ["Sign-ups are closed and nobody has joined. The demo uses invented people.", "Les inscriptions sont fermées et personne ne s'est inscrit. La démo utilise des personnes inventées."] },
    ],
    limits: [
      "I do not know yet if students want it. The next step is a small test in Montréal, not more code.",
      "Je ne sais pas encore si les étudiants en veulent. La prochaine étape est un petit essai à Montréal, pas plus de code.",
    ],
    links: [
      { label: ["Try the demo", "Essayer la démo"], href: "https://quintette.rayyanoumlil.com" },
      { label: GITHUB, href: "https://github.com/Rayyan-Oumlil/quintette" },
    ],
  },
  {
    slug: "keepup",
    title: "Keepup",
    headline: ["Say what to change. Only that changes.", "Dites quoi changer. Seul cela change."],
    media: { src: "/projects/keepup-demo.webp", video: "/projects/keepup-demo.mp4", alt: ["A landing page is described, drawn on screen and changed part by part", "Une page d'accueil est décrite, dessinée à l'écran, puis modifiée partie par partie"] },
    problem: [
      "Drawing a screen from a sentence is the easy part. Then you want one button bigger, without the rest of the page being redrawn behind your back. I wanted to point at a part and know that nothing else can change.",
      "Dessiner un écran à partir d'une phrase est la partie facile. Ensuite, on veut un bouton plus grand, sans que le reste de la page soit redessiné en douce. Je voulais désigner une partie et savoir que rien d'autre ne peut changer.",
    ],
    choices: [
      { what: ["Change only what you point at", "Ne changer que ce qu'on désigne"], why: ["You click a part and say what should be different. A reply that touches anything outside it is refused.", "On clique sur une partie et on dit ce qui doit changer. Une réponse qui touche à autre chose est refusée."] },
      { what: ["Draw while the model answers", "Dessiner pendant que le modèle répond"], why: ["The screen appears element by element, so you do not wait in front of an empty page.", "L'écran apparaît élément par élément : on n'attend pas devant une page vide."] },
      { what: ["Never trust the model's HTML", "Ne jamais faire confiance au HTML du modèle"], why: ["The screen is rebuilt from a list of allowed tags, inside an isolated frame that cannot reach the app, the key or the network.", "L'écran est reconstruit à partir d'une liste de balises permises, dans un cadre isolé qui n'atteint ni l'app, ni la clé, ni le réseau."] },
      { what: ["Free to try, with a counted limit", "Gratuit à essayer, avec une limite comptée"], why: ["No account needed: 20 drawings a day, 100 with one. The database keeps the count, and a drawing that fails is given back.", "Sans compte : 20 dessins par jour, 100 avec un compte. La base tient le compte, et un dessin raté est rendu."] },
    ],
    results: [
      { figure: ["36 of 40", "36 sur 40"], text: ["short change requests landed on what was meant and nowhere else, on a set I had not tuned against.", "courtes demandes de changement ont touché la bonne partie et rien d'autre, sur un lot qui n'avait pas servi aux réglages."] },
      { figure: ["2.4 s", "2,4 s"], text: ["is the median wait before the first change shows, on the same set.", "d'attente médiane avant que le premier changement apparaisse, sur ce même lot."] },
      { figure: ["It builds", "Ça compile"], text: ["The React project exported from each of the four demo screens installs, type-checks and builds.", "Le projet React exporté de chacun des quatre écrans de démonstration s'installe, passe la vérification des types et compile."] },
    ],
    limits: [
      "The preview shows layout and style only: it runs no JavaScript, so menus do not open and the exported components have no logic. The times above were measured on my computer, not on the online site.",
      "L'aperçu montre la mise en page et le style seulement : aucun JavaScript ne s'exécute, donc les menus ne s'ouvrent pas et les composants exportés n'ont pas de logique. Les temps ci-dessus ont été mesurés sur mon ordinateur, pas sur le site en ligne.",
    ],
    links: [
      { label: ["Try it", "Essayer"], href: "https://keepup.rayyanoumlil.com" },
      { label: GITHUB, href: "https://github.com/Rayyan-Oumlil/keepup" },
    ],
  },
  {
    slug: "agent-jit",
    title: "agent-jit",
    headline: ["When an agent repeats itself, compile it", "Quand un agent se répète, on le compile"],
    media: { src: "/projects/agent-jit-demo.webp", video: "/projects/agent-jit-demo.mp4", alt: ["A toy demo: two runs with the model, a compiled run with no model calls, then fallbacks", "Une petite démo : deux exécutions avec le modèle, une exécution compilée sans appel au modèle, puis les replis"] },
    problem: [
      "An AI agent asks the model what to do at every step, even for the hundredth refund of the day. agent-jit, a Python library, watches which tasks of several steps repeat and turns them into ordinary code that runs them without those questions.",
      "Un agent IA demande au modèle quoi faire à chaque étape, même au centième remboursement de la journée. agent-jit, une bibliothèque Python, repère les tâches à plusieurs étapes qui se répètent et en fait du code ordinaire, qui les exécute sans ces questions.",
    ],
    choices: [
      { what: ["No model writes the code", "Aucun modèle n'écrit le code"], why: ["The compiler is plain, predictable code, so compiling costs no tokens.", "Le compilateur est un programme ordinaire et prévisible : compiler ne coûte aucun jeton."] },
      { what: ["Refuse what it cannot trace", "Refuser ce qu'on ne peut pas retracer"], why: ["Each value given to a tool must come from the request, an earlier answer or a constant seen several times. Otherwise nothing is compiled.", "Chaque valeur donnée à un outil doit venir de la demande, d'une réponse précédente ou d'une constante vue plusieurs fois. Sinon, rien n'est compilé."] },
      { what: ["Guards, then back to the agent", "Des gardes, puis retour à l'agent"], why: ["What held in every successful run is checked while the code runs. If a check fails, the agent takes over and sees what was already done.", "Ce qui était vrai dans chaque exécution réussie est vérifié pendant que le code tourne. Si une vérification échoue, l'agent reprend et voit ce qui a déjà été fait."] },
      { what: ["Write it down before doing it", "Noter avant de faire"], why: ["Every change is logged before it runs, so it is not repeated in the same run. Tools marked irreversible are never compiled.", "Chaque modification est journalisée avant d'être exécutée, pour ne pas la répéter pendant la même exécution. Les outils marqués irréversibles ne sont jamais compilés."] },
    ],
    results: [
      { figure: ["24% fewer tokens", "24 % de jetons en moins"], text: ["on a test support desk with Claude Haiku, with the same accuracy, 108 of 108. The bill only drops by about 6%.", "sur un service d'aide de test avec Claude Haiku, à précision égale, 108 sur 108. La facture ne baisse que d'environ 6 %."] },
      { figure: ["12 of 12", "12 sur 12"], text: ["invalid writes were stopped by the guards. With the guards switched off, all 12 went through.", "écritures invalides bloquées par les gardes. Sans les gardes, les 12 sont passées."] },
      { figure: ["No saving", "Aucune économie"], text: ["on AppWorld, a public test whose tasks do not repeat: nothing was compiled.", "sur AppWorld, un test public dont les tâches ne se répètent pas : rien n'a été compilé."] },
    ],
    limits: [
      "The support desk was built so that requests repeat: it shows what the tool does then, not how often that happens in a real system. It does not guarantee that a write happens exactly once: after a crash, a person has to check.",
      "Le service d'aide de test a été construit pour que les demandes se répètent : il montre ce que fait l'outil dans ce cas, pas à quelle fréquence cela arrive dans un vrai système. Il ne garantit pas qu'une écriture n'ait lieu qu'une fois : après un plantage, une personne doit vérifier.",
    ],
    links: [
      { label: ["PyPI", "PyPI"], href: "https://pypi.org/project/agent-jit-runtime/" },
      { label: ["Write-up", "Article"], href: "https://rayyan-oumlil.github.io/agent-jit/blog-post" },
      { label: GITHUB, href: "https://github.com/Rayyan-Oumlil/agent-jit" },
    ],
  },
];

export const caseStudyAt = (pathname: string) =>
  CASE_STUDIES.find(({ slug }) => pathname.replace(/\/$/, "") === `/work/${slug}`);
