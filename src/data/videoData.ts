import type { FoundationId } from "@/context/CourseProgressContext";

export const VIDEO_META = {
  id: "3TwN3P0QDhQ",
  url: "https://www.youtube.com/watch?v=3TwN3P0QDhQ",
  title: "Why Liberals and Conservatives See a Different Reality",
  channel: "RuminationNation",
  channelUrl: "https://www.youtube.com/@RuminationNation",
  duration: "30:19",
  uploadDate: "Dec 17, 2026",
  book: "The Righteous Mind: Why Good People Are Divided by Politics and Religion — Jonathan Haidt",
} as const;

export function youtubeTimestampUrl(seconds: number): string {
  return `https://www.youtube.com/watch?v=${VIDEO_META.id}&t=${seconds}s`;
}

export interface ChapterItem {
  number: number;
  timestamp: string;
  seconds: number;
  act: 1 | 2 | 3;
  title: string;
  takeaway: string;
  keywords: string[];
}

export const CHAPTERS: ChapterItem[] = [
  {
    number: 1,
    timestamp: "00:00",
    seconds: 0,
    act: 1,
    title: "The Moral Dilemma: Is Disgust the Same as Wrong?",
    takeaway:
      "The story of Sal the dog shows we judge acts as wrong instantaneously, even when harm-based logic struggles to explain why, mirroring modern political polarization.",
    keywords: ["Sal the dog", "disgust", "polarization", "polls"],
  },
  {
    number: 2,
    timestamp: "02:46",
    seconds: 166,
    act: 1,
    title: "Do We Learn Morality Through Reason?",
    takeaway:
      "Elliot Turiel separated school-uniform conventions from playground harm rules, convincing 20th-century rationalists that harm was the universal foundation of morality.",
    keywords: ["Elliot Turiel", "uniform", "swing", "rationalist"],
  },
  {
    number: 3,
    timestamp: "04:10",
    seconds: 250,
    act: 1,
    title: "How Culture Shapes Right and Wrong",
    takeaway:
      "Richard Shweder found roughly 96% of psychology studied Westerners. In sociocentric Orissa, India, threats to community fabric or purity count as deep moral violations.",
    keywords: ["Richard Shweder", "Orissa", "Chicago", "sociocentric", "96%"],
  },
  {
    number: 4,
    timestamp: "06:09",
    seconds: 369,
    act: 1,
    title: "Moral Dumbfounding: When We Can't Explain Our Judgment",
    takeaway:
      "In Haidt's US and Brazil tests of harmless taboos (dog, chicken, flag), participants stuck to their gut verdict and invented victims even after every harm was ruled out.",
    keywords: ["dumbfounding", "chicken", "flag", "Brazil", "class"],
  },
  {
    number: 5,
    timestamp: "07:41",
    seconds: 461,
    act: 1,
    title: "The Elephant and the Rider: Intuition Comes First",
    takeaway:
      "The elephant (automatic intuition) drives 99% of moral life while the rider (reason) explains afterward, backed by Damasio, Todorov, fart spray, and hypnosis studies.",
    keywords: ["elephant", "rider", "Damasio", "Todorov", "affective primacy", "disgust"],
  },
  {
    number: 6,
    timestamp: "10:43",
    seconds: 643,
    act: 1,
    title: "Why We Reason to Look Right, Not Find Truth",
    takeaway:
      "Echoing Glaucon, Philip Tetlock showed accountability triggers confirmatory thought: our minds act less like truth-seeking judges and more like press secretaries.",
    keywords: ["Glaucon", "Philip Tetlock", "accountability", "confirmatory", "exploratory"],
  },
  {
    number: 7,
    timestamp: "12:01",
    seconds: 721,
    act: 1,
    title: "Confirmation Bias: Why Intelligence Doesn't Protect Us",
    takeaway:
      "David Perkins found high-IQ participants excelled at building my-side arguments but were no better than average at finding reasons for the opposing view.",
    keywords: ["David Perkins", "IQ", "my-side bias", "confirmation bias"],
  },
  {
    number: 8,
    timestamp: "13:09",
    seconds: 789,
    act: 2,
    title: "WEIRD Morality: Beyond Care and Fairness",
    takeaway:
      "Western, Educated, Industrialized, Rich, Democratic cultures are global outliers focused on Autonomy, often blind to the Community and Divinity ethics.",
    keywords: ["WEIRD", "Autonomy", "Community", "Divinity", "first draft"],
  },
  {
    number: 9,
    timestamp: "14:58",
    seconds: 898,
    act: 2,
    title: "The Five Moral Foundations Explained",
    takeaway:
      "Care, Fairness, Loyalty, Authority, and Sanctity each evolved from distinct survival challenges, acting like innate taste receptors revised by culture.",
    keywords: ["Care", "Fairness", "Loyalty", "Authority", "Sanctity", "taking a knee"],
  },
  {
    number: 10,
    timestamp: "17:43",
    seconds: 1063,
    act: 2,
    title: "How Liberals and Conservatives Weigh Morality",
    takeaway:
      "YourMorals.org data shows liberals cook mainly with Care and Fairness, whereas conservatives season across all five foundations relatively equally.",
    keywords: ["YourMorals.org", "restaurant", "taste receptors"],
  },
  {
    number: 11,
    timestamp: "18:25",
    seconds: 1105,
    act: 2,
    title: "Mill vs. Durkheim: Two Visions of Society",
    takeaway:
      "John Stuart Mill saw society as a contract among free atoms; Émile Durkheim saw a fragile Jenga tower where eroding traditions risks normless collapse (anomie).",
    keywords: ["Mill", "Durkheim", "Jenga tower", "anomie"],
  },
  {
    number: 12,
    timestamp: "19:37",
    seconds: 1177,
    act: 2,
    title: "Liberty, Oppression, and Competing Ideas of Fairness",
    takeaway:
      "Haidt added Liberty vs. Oppression (prized most by libertarians) and separated liberal equality of outcomes from conservative proportional fairness (karma).",
    keywords: ["Liberty", "oppression", "proportionality", "equality", "libertarians"],
  },
  {
    number: 13,
    timestamp: "20:37",
    seconds: 1237,
    act: 2,
    title: "Political Messaging: Bush vs. Kerry",
    takeaway:
      "In 2004, Kerry leaned on detailed Care and equality plans, while Bush spoke directly to the elephant across Loyalty, Authority, and proportional fairness.",
    keywords: ["2004", "Bush", "Kerry", "flip-flopper"],
  },
  {
    number: 14,
    timestamp: "21:37",
    seconds: 1297,
    act: 3,
    title: "Human Nature: 90% Chimp, 10% Bee",
    takeaway:
      "Individual selection makes us selfish chimps; group selection and shared intentions (why two chimps never carry a log) give us a bee-like homo duplex capacity.",
    keywords: ["90% chimp", "10% bee", "group selection", "homo duplex", "log"],
  },
  {
    number: 15,
    timestamp: "24:13",
    seconds: 1453,
    act: 3,
    title: "The Hive Switch: Awe, Patriotism, and Shared Rituals",
    takeaway:
      "Crises like 9/11, awe at the Grand Canyon, and synchronized movement (choirs, drills, raves) dissolve the petty ego into Durkheim's collective effervescence.",
    keywords: ["hive switch", "9/11", "awe", "Grand Canyon", "collective effervescence"],
  },
  {
    number: 16,
    timestamp: "25:29",
    seconds: 1529,
    act: 3,
    title: "Religion as a Moral Exoskeleton",
    takeaway:
      "Contra New Atheists calling religion a mind virus, Durkheim saw rituals as a crab-like moral exoskeleton suppressing selfish chimp impulses to build trust.",
    keywords: ["religion", "moral exoskeleton", "New Atheists", "crab"],
  },
  {
    number: 17,
    timestamp: "26:40",
    seconds: 1600,
    act: 3,
    title: "Morality Binds and Blinds: Understanding the Other Side",
    takeaway:
      "In the simulation study, independents guessed best, conservatives close behind, and liberals worst because they lacked the binding spices in their kitchen.",
    keywords: ["binds and blinds", "simulation", "independents", "spices"],
  },
  {
    number: 18,
    timestamp: "28:31",
    seconds: 1711,
    act: 3,
    title: "How to Have Better Political Conversations",
    takeaway:
      "Pause the press secretary, spot which taste receptor is firing, appreciate one concern inside it, and remember liberals hold unlabeled Sanctity and Loyalty triggers too.",
    keywords: ["Thanksgiving", "press secretary", "environmentalism", "unlabeled"],
  },
  {
    number: 19,
    timestamp: "30:04",
    seconds: 1804,
    act: 3,
    title: "Final Thoughts and What's Next",
    takeaway:
      "Recognizing our own elephant and blind spots is the foundation for upcoming conversations on partisanship and my-side bias.",
    keywords: ["bias", "reflection", "next steps"],
  },
];

export interface ActSummary {
  act: 1 | 2 | 3;
  route: string;
  label: string;
  title: string;
  range: string;
  chapters: string;
  hook: string;
  summary: string;
  keyIdeas: string[];
}

export const ACT_SUMMARIES: ActSummary[] = [
  {
    act: 1,
    route: "/act-1",
    label: "Act I",
    title: "Intuition First, Reason Second",
    range: "00:00–13:09",
    chapters: "Chapters 1–7",
    hook: "Your inner lawyer almost never changes the jury's verdict. It just writes a better closing statement.",
    summary:
      "Using Sal the dog, Turiel's playground rules, Shweder's cross-cultural research, and moral dumbfounding, Act I overturns the myth that morality starts with cool logic. Haidt's Elephant and Rider metaphor, backed by Damasio, Todorov, Tetlock, and Perkins, shows gut feeling fires first and higher IQ mostly strengthens my-side rationalization.",
    keyIdeas: [
      "Affective primacy: gut flashes precede conscious reasoning.",
      "Moral dumbfounding: people stick to verdicts even when every invented harm fails.",
      "Confirmatory thought: accountability and IQ sharpen spin, not neutrality.",
    ],
  },
  {
    act: 2,
    route: "/act-2",
    label: "Act II",
    title: "The Six Moral Taste Receptors",
    range: "13:09–21:37",
    chapters: "Chapters 8–13",
    hook: "Same restaurant, same ingredients, completely different palates.",
    summary:
      "Western psychology is WEIRD: unusually individualistic and focused on Autonomy. Act II explores Shweder's three ethics and Haidt's six innate moral foundations—Care, Fairness, Loyalty, Authority, Sanctity, and Liberty. Conservatives cook with a broader moral palette, viewing society like Durkheim's fragile Jenga tower rather than Mill's contract among free atoms.",
    keyIdeas: [
      "WEIRD societies under-index Community and Divinity ethics.",
      "Fairness splits between equality of outcomes and proportional karma.",
      "2004 messaging: Bush spoke to more intuitive receptors than Kerry's policy lists.",
    ],
  },
  {
    act: 3,
    route: "/act-3",
    label: "Act III",
    title: "Tribalism, the Hive Switch & Bridging the Divide",
    range: "21:37–30:19",
    chapters: "Chapters 14–19",
    hook: "We are 90% selfish chimp, 10% team-first bee, and one hundred percent prone to moral blind spots.",
    summary:
      "Group selection explains why humans build shared intentions, flip the hive switch during awe or crises like 9/11, and wrap societies in religion's moral exoskeleton. Yet the same moral matrix that binds us also blinds us, explaining why liberals struggled most to simulate conservatives. Better dialogue starts by spotting your own elephant first.",
    keyIdeas: [
      "Homo duplex: ordinary individual mode versus sacred hive mode.",
      "Moral exoskeleton: synchronized rituals restrain selfish chimp instincts.",
      "Better conversations: pause, name the receptor, find one thing to appreciate.",
    ],
  },
];

export interface FoundationInfo {
  id: FoundationId;
  name: string;
  pair: string;
  category: "Individualizing" | "Binding" | "Liberty";
  ethic: "Autonomy" | "Community" | "Divinity";
  origin: string;
  originalTrigger: string;
  modernTrigger: string;
  liberalLens: string;
  conservativeLens: string;
  videoExample: string;
  color: string;
}

export const FOUNDATIONS: FoundationInfo[] = [
  {
    id: "care",
    name: "Care",
    pair: "Care / Harm",
    category: "Individualizing",
    ethic: "Autonomy",
    origin: "Protecting helpless human infants over years of intensive care.",
    originalTrigger: "Sights and sounds of a distressed infant.",
    modernTrigger: "Cute puppies, innocent victims of war, even cartoon characters.",
    liberalLens: "Central moral compass; protects vulnerable and marginalized groups.",
    conservativeLens: "Valued strongly, though balanced against order, family, and effort.",
    videoExample: "John Kerry's 2004 focus on safety-net plans and relieving suffering.",
    color: "#1A6B66",
  },
  {
    id: "fairness",
    name: "Fairness",
    pair: "Fairness / Cheating",
    category: "Individualizing",
    ethic: "Autonomy",
    origin: "Reciprocal cooperation like sharing meat from a hunt without free riders.",
    originalTrigger: "Cheaters, scammers, and partners who fail to hold up their bargain.",
    modernTrigger: "Economic inequality, tax policy, workplace effort, and rule-breakers.",
    liberalLens: "Often emphasizes equality of outcomes so everyone finishes closer together.",
    conservativeLens: "Emphasizes proportionality (karma): the hardworking ant vs. lazy grasshopper.",
    videoExample: "Debate over whether welfare programs express care or violate earned karma.",
    color: "#2C7E78",
  },
  {
    id: "loyalty",
    name: "Loyalty",
    pair: "Loyalty / Betrayal",
    category: "Binding",
    ethic: "Community",
    origin: "Forming tight coalitions so cohesive tribes out-survive fractured rivals.",
    originalTrigger: "Threats to the tribe and traitors undermining the group from within.",
    modernTrigger: "Sports teams, alma maters, national anthems, political movements.",
    liberalLens: "Often distrusted as exclusionary, though quietly applied to ideology or causes.",
    conservativeLens: "Core virtue expressed through patriotism, civic duty, and team solidarity.",
    videoExample: "Taking a knee during the national anthem: protest vs. sacred disrespect.",
    color: "#B58534",
  },
  {
    id: "authority",
    name: "Authority",
    pair: "Authority / Subversion",
    category: "Binding",
    ethic: "Community",
    origin: "Living in primate dominance hierarchies adapted for order and role accountability.",
    originalTrigger: "Deference to elders, leaders, and clear social roles that reduce chaos.",
    modernTrigger: "Police, military, courts, parents, traditions, and institutional norms.",
    liberalLens: "Often viewed with suspicion and equated with raw tyrannical power.",
    conservativeLens: "Seen as a Jenga-tower stabilizer that prevents social unraveling (anomie).",
    videoExample: "Durkheim's warning that pulling out traditional blocks risks collapse.",
    color: "#8E692A",
  },
  {
    id: "sanctity",
    name: "Sanctity",
    pair: "Sanctity / Degradation",
    category: "Binding",
    ethic: "Divinity",
    origin: "The omnivore's dilemma: spotting safe food vs. pathogens and parasites.",
    originalTrigger: "Spoiled food, bodily contaminants, and disgust cues.",
    modernTrigger: "Sacred symbols, bodily dignity, purity norms, and environmental stewardship.",
    liberalLens: "Rarely labeled sanctity, yet strongly felt around unspoiled nature and clean food.",
    conservativeLens: "Explicitly protects religious traditions, flags, and moral boundaries.",
    videoExample: "Tearing up an old flag or a widow eating 'hot' food in Orissa, India.",
    color: "#5C7D76",
  },
  {
    id: "liberty",
    name: "Liberty",
    pair: "Liberty / Oppression",
    category: "Liberty",
    ethic: "Autonomy",
    origin: "Natural human resistance to bullies, tyrants, and alpha males abusing power.",
    originalTrigger: "Overbearing dominators threatening individual or group autonomy.",
    modernTrigger: "Government mandates, corporate overreach, censorship, and civil rights.",
    liberalLens: "Focuses on liberating people from social and economic power imbalances.",
    conservativeLens: "Focuses on keeping government, regulators, and taxes from bullying citizens.",
    videoExample: "Added as the 6th foundation; elevated above all others by libertarians.",
    color: "#9B3B26",
  },
];

export interface JengaBlock {
  id: string;
  label: string;
  foundation: "Loyalty" | "Authority" | "Sanctity" | "Trust";
  description: string;
  weight: number;
}

export const JENGA_BLOCKS: JengaBlock[] = [
  {
    id: "shared-rituals",
    label: "Shared Civic Rituals",
    foundation: "Loyalty",
    description: "Anthems, holidays, and neighborhood traditions that remind strangers they share a team.",
    weight: 22,
  },
  {
    id: "elder-respect",
    label: "Respect for Elders & Roles",
    foundation: "Authority",
    description: "Clear expectations around parents, teachers, and civic accountability.",
    weight: 20,
  },
  {
    id: "sacred-symbols",
    label: "Shared Sacred Boundaries",
    foundation: "Sanctity",
    description: "Norms treating certain places, vows, and principles as off-limits to cynicism.",
    weight: 20,
  },
  {
    id: "law-order",
    label: "Legitimate Institutions",
    foundation: "Authority",
    description: "Courts, rules, and norms accepted even when your own side loses an election.",
    weight: 22,
  },
  {
    id: "mutual-trust",
    label: "Proportional Fairness Norms",
    foundation: "Trust",
    description: "Confidence that hardworking neighbors are rewarded rather than exploited by free riders.",
    weight: 16,
  },
];

export interface TabooScenario {
  id: "dog" | "chicken" | "flag";
  title: string;
  chapter: string;
  timestamp: number;
  summary: string;
  whyHarmless: string;
  commonInvention: string;
  refutation: string;
  dumbfoundingNote: string;
}

export const TABOO_SCENARIOS: TabooScenario[] = [
  {
    id: "dog",
    title: "Sal the Family Dog",
    chapter: "Ch 1 & Ch 4",
    timestamp: 0,
    summary:
      "A loving family's dog dies peacefully of natural causes. To honor him, the family cooks him carefully and buries the remaining bones under a painted rock.",
    whyHarmless:
      "Sal felt zero pain, died naturally, was thoroughly cooked to safe temperature, nobody got sick, and everyone agreed.",
    commonInvention: "The family might catch a disease or suffer psychological trauma later.",
    refutation: "The story stipulates safe cooking temperatures and zero illness or regret.",
    dumbfoundingNote:
      "Participants often pause, repeat 'I just know it's wrong,' and keep searching for a victim because disgust rang the alarm first.",
  },
  {
    id: "chicken",
    title: "The Grocery Store Chicken",
    chapter: "Ch 4",
    timestamp: 388,
    summary:
      "A man buys a dead chicken from the supermarket and engages in an intimate taboo act with it alone at home before thoroughly cooking and eating it.",
    whyHarmless:
      "The bird was already dead, nobody saw it, nobody was injured, and safe cooking eliminated every pathogen.",
    commonInvention: "It could spread salmonella or encourage worse crimes in public.",
    refutation: "The scenario confirms zero bacteria survived cooking and it happened once in complete privacy.",
    dumbfoundingNote:
      "Haidt designed this to decouple disgust completely from harm. Upper-class Westerners often called it disgusting but permissible; sociocentric groups called it morally wrong.",
  },
  {
    id: "flag",
    title: "The Old Flag as a Rag",
    chapter: "Ch 4",
    timestamp: 396,
    summary:
      "A woman finds an old American flag in her closet, cuts it into strips, and uses the cloth privately to scrub her bathroom toilet.",
    whyHarmless:
      "She owns the flag, nobody watches her do it, and the action causes zero physical injury to any person.",
    commonInvention: "A strip of cloth might clog the toilet, overflow, and flood the apartment building.",
    refutation: "Researchers clarify she throws the strips straight into the trash—no flooding happens.",
    dumbfoundingNote:
      "Even when every invented property-damage excuse collapses, moral intuition insists a sacred symbol was violated.",
  },
];
