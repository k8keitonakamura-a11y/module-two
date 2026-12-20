import type { Question } from '../../types'

const WIC = 'Which choice completes the text with the most logical and precise word or phrase?'
const STD = 'Which choice completes the text so that it conforms to the conventions of Standard English?'
const TRANS = 'Which choice completes the text with the most logical transition?'
const INF = 'Which choice most logically completes the text?'
const SYN = 'Which choice most effectively uses relevant information from the notes to accomplish this goal?'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 's2-rw2h-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Chemists have long known that adding carbon to iron makes steel harder, but too much carbon makes the metal brittle. The best steels therefore ______ a careful balance: enough carbon to resist wear, but not so much that the metal cracks under stress.",
    prompt: WIC,
    choices: ["abandon", "overlook", "exaggerate", "maintain"], answer: 3,
    explanation: "The passage describes a balance between too little and too much carbon, and the best steels keep that balance, so \"maintain\" fits. \"Abandon\" and \"overlook\" would mean the steels ignore the balance, and \"exaggerate\" does not make sense with \"balance.\""
  },
  {
    id: 's2-rw2h-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "In the town of Harrowmere, the charter of 1871 gave an annual assembly of ratepayers authority over the budget, yet in practice the assembly almost never altered the figures that the council ______ before it; most ratepayers simply approved the proposals as presented.",
    prompt: WIC,
    choices: ["retracted", "submitted", "disputed", "rewrote"], answer: 1,
    explanation: "The council puts budget figures before the assembly, and the assembly then approves them \"as presented,\" so \"submitted\" is the logical word. \"Retracted,\" \"disputed,\" and \"rewrote\" would all imply that the assembly was changing or resisting the figures, which the passage says it almost never did."
  },
  {
    id: 's2-rw2h-03', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'hard',
    passage: "Though the cooperative's founders often described their charter as a radical break with the past, its provisions on water rights were strikingly ______, reproducing nearly word for word the customs that village elders had observed for generations.",
    prompt: WIC,
    choices: ["unprecedented", "perfunctory", "ephemeral", "derivative"], answer: 3,
    explanation: "\"Though\" signals that the provisions did not live up to the founders' description of a radical break; they copied older customs, so \"derivative\" is correct. \"Unprecedented\" is exactly what the founders claimed and what the passage contradicts. \"Perfunctory\" and \"ephemeral\" say nothing about copying earlier customs."
  },
  {
    id: 's2-rw2h-04', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'hard',
    passage: "Film historians credit the 1931 picture The Lantern Keeper's Daughter with a quiet innovation: by letting a single, ______ shot of an empty harbor linger for nearly a minute, director Anselm Voss trusted audiences to supply the emotion that earlier melodramas had spelled out through dialogue and music.",
    prompt: WIC,
    choices: ["sumptuous", "sentimental", "perfunctory", "spare"], answer: 3,
    explanation: "The shot is contrasted with melodramas that spelled everything out, and it works because it leaves the emotion to the viewer; a \"spare\" (plain, unadorned) shot fits. \"Sentimental\" and \"sumptuous\" describe the heavy emotional or visual excess the director avoided, and \"perfunctory\" (done without care) contradicts the idea of a shot that deliberately lingers."
  },
  {
    id: 's2-rw2h-05', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'medium',
    passage: "In 2014, chemist Ilse Moravec's laboratory set out to make a ceramic that would not shatter. Ceramics are hard and heat-resistant, but a single crack can race through them in an instant. Moravec's team layered thin ceramic sheets with a flexible polymer, so that a crack reaching a polymer layer is blunted and stops. The resulting composite, modeled on the structure of mother-of-pearl in mollusk shells, withstood impacts that destroyed ordinary ceramic tiles.",
    prompt: "Which choice best states the main purpose of the text?",
    choices: [
      "To describe how a research team addressed a weakness of a material by imitating a structure found in nature",
      "To argue that natural materials are generally stronger than anything produced in a laboratory",
      "To compare the heat resistance of ceramics with that of flexible polymers",
      "To explain why mollusk shells form layered structures as they grow"
    ], answer: 0,
    explanation: "The text names a problem (brittle ceramics), describes the team's solution, and notes that the solution copies mother-of-pearl, which is what choice A says. Choice B makes a general claim the text never makes, and choices C and D describe topics that are mentioned in passing but not developed."
  },
  {
    id: 's2-rw2h-06', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'hard',
    passage: "When the borough of Tarnwick was incorporated in 1832, its charter vested all authority in a council of twelve, chosen by the town's two hundred wealthiest householders. Reformers condemned the arrangement as an oligarchy deaf to ordinary residents. Yet the council's minute books show that it repeatedly funded schools and drains that the poorest districts demanded, usually after petitions from the very residents it excluded from the vote. This pattern suggests that exclusion from the franchise did not prevent influence over policy.",
    prompt: "Which choice best describes the function of the third sentence (beginning \"Yet the council's minute books\") in the overall structure of the text?",
    choices: [
      "It restates the reformers' criticism of the council with additional detail.",
      "It introduces a new argument that is unrelated to the charter's provisions.",
      "It presents evidence from the council's records that complicates the reformers' characterization and leads to the conclusion in the final sentence.",
      "It explains why the charter limited the council to twelve members."
    ], answer: 2,
    explanation: "\"Yet\" marks a turn away from the reformers' charge, and the minute-book evidence about responses to petitions is what the last sentence generalizes from. Choice A reverses the sentence's direction, since it challenges the criticism instead of repeating it. Choices B and D describe functions the sentence does not serve."
  },
  {
    id: 's2-rw2h-07', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'hard',
    passage: "Text 1\nHistorian Dagny Ellsworth maintains that the town meeting at Bellwick, open to every adult male resident, gave ordinary farmers real control over local taxation. As evidence she cites the meeting's minutes, which record that motions proposed from the floor were adopted on more than half of the occasions they were made.\n\nText 2\nHistorian Tomas Quill accepts that Bellwick's meetings were formally open, but he notes that the same minutes show that the great majority of motions adopted from the floor were introduced by one of seven men who held the town's largest farms. Formal openness, he suggests, is not the same as control by ordinary farmers.",
    prompt: "Based on the texts, how would Quill (Text 2) most likely respond to the evidence Ellsworth cites in Text 1?",
    choices: [
      "He would deny that the minutes are an accurate record of what happened at the meetings.",
      "He would argue that the rate at which floor motions were adopted does not by itself show that ordinary farmers controlled taxation, because most of those motions came from a few large landowners.",
      "He would agree that ordinary farmers controlled taxation and add that the seven largest landowners supported them.",
      "He would claim that ordinary farmers were legally barred from attending the meetings."
    ], answer: 1,
    explanation: "Quill uses the same minutes but shows who introduced the successful motions, so he would say the adoption rate alone proves little about ordinary farmers' control. Choice A is wrong because he relies on the minutes himself, and choice D contradicts his statement that the meetings were formally open."
  },

  // ---------- Information and Ideas ----------
  {
    id: 's2-rw2h-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "In the early 1900s, films were short and were often shown as part of a larger program of live acts. Projectionists frequently chose the order of the reels themselves, and some added their own spoken commentary, so audiences in different towns might see quite different versions of the same picture. Only when studios began distributing standardized prints with printed title cards did the experience become uniform.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Projectionists were the most skilled artists in early cinema.",
      "Early films were too short to hold the attention of audiences.",
      "Studios of the period opposed any spoken commentary during screenings.",
      "Early film screenings varied from place to place until standardized distribution made them uniform."
    ], answer: 3,
    explanation: "The text explains that projectionists shaped each showing, so screenings differed, until standardized prints ended the variation. Choices A, B, and C are not stated: the text does not rank projectionists' skill, does not say that audiences lost interest, and does not say studios opposed commentary."
  },
  {
    id: 's2-rw2h-09', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'medium',
    passage: "Self-healing materials are usually imagined as living tissue, in which a cut closes by itself. Chemist Rafaela Duquesne's group built a polymer that does something similar without biology. Its chains carry hydrogen-bonding groups that detach when the material is cut and reattach when the two faces are pressed together, restoring most of the original strength within an hour at room temperature. The group stresses, however, that the repair works only on clean cuts; ragged tears leave surfaces too distorted to meet.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Living tissue remains the only reliable model for designing materials that repair themselves.",
      "Hydrogen bonds are always weaker than the bonds that hold ordinary polymers together.",
      "A polymer whose chains reconnect through reversible bonds can repair clean cuts without biological processes, though the repair has limits.",
      "Self-healing polymers are unlikely to be useful because most damage consists of ragged tears."
    ], answer: 2,
    explanation: "The passage describes a non-biological polymer that repairs clean cuts through reattaching bonds and then notes a limit on that ability, which is choice C. Choice A is contradicted by the polymer itself, and choices B and D go beyond the passage: it never compares bond strengths or claims that most damage is ragged."
  },
  {
    id: 's2-rw2h-10', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'medium',
    passage: "Chemist Ngozi Halloran hypothesized that a new concrete additive improves durability mainly by reducing how much water the concrete absorbs, not by making it stronger. She tested a standard mix and two mixes containing the additive.",
    figure: {
      kind: 'table', title: 'Properties of three concrete mixes after 28 days',
      headers: ['Mix', 'Compressive strength (MPa)', 'Water absorbed (percent by mass)'],
      rows: [['Standard', '40', '6.1'], ['2% additive', '41', '3.9'], ['4% additive', '41', '2.8']]
    },
    prompt: "Which choice best describes data from the table that support Halloran's hypothesis?",
    choices: [
      "Both additive mixes were stronger than the standard mix, at 41 MPa compared with 40 MPa.",
      "The 4% additive mix absorbed less water than the 2% additive mix, at 2.8 percent compared with 3.9 percent.",
      "Both additive mixes absorbed far less water than the standard mix, while their strength differed from the standard mix by only 1 MPa.",
      "The standard mix had a strength of 40 MPa and absorbed 6.1 percent of its mass in water."
    ], answer: 2,
    explanation: "The hypothesis has two parts: the additive sharply cuts water absorption, and it does little for strength. Choice C shows both. Choice A treats the 1 MPa gain as a strength benefit, which works against the hypothesis, and choices B and D do not compare the additive mixes with the standard mix on both measures."
  },
  {
    id: 's2-rw2h-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'hard',
    passage: "Film historian Corinne Abara proposes that the arrival of sound did not shrink film production in the fictional country of Valdria so much as concentrate it in fewer, larger studios. She compiled counts of feature films released and of studios actively producing them.",
    figure: {
      kind: 'table', title: 'Valdrian film production, selected years',
      headers: ['Year', 'Feature films released', 'Active studios'],
      rows: [['1927', '84', '31'], ['1929', '82', '26'], ['1931', '79', '17'], ['1933', '81', '9']]
    },
    prompt: "Which choice most effectively uses data from the table to support Abara's proposal?",
    choices: [
      "Releases fell from 84 in 1927 to 79 in 1931, which shows that sound reduced the number of films made.",
      "Annual releases stayed between 79 and 84 across the four years shown, while the number of active studios fell from 31 to 9.",
      "Active studios fell in every period shown, from 31 in 1927 to 9 in 1933.",
      "Releases were highest in 1927, when the number of active studios was also highest."
    ], answer: 1,
    explanation: "Abara's claim is that output held up while the number of producers fell, and only choice B reports both facts. Choice A uses the dip in releases to argue the opposite of her claim, choice C shows only that studios declined without showing that output held steady, and choice D notes a coincidence that says nothing about concentration."
  },
  {
    id: 's2-rw2h-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'hard',
    passage: "Historian Edda Lindqvist claims that the 1888 reform of the Corvale town council, which replaced appointed aldermen with elected ones, made the council more responsive to ordinary residents. Skeptics reply that elections alone do not guarantee responsiveness.",
    prompt: "Which finding, if true, would most directly support Lindqvist's claim?",
    choices: [
      "In the ten years after the reform, the share of petitions from working-class neighborhoods that the council acted on rose from about one in five to about two in three.",
      "After the reform, the council met more often than it had before the reform.",
      "Several of the aldermen elected in 1888 had previously served as appointed aldermen.",
      "The reform passed the provincial legislature by a narrow margin."
    ], answer: 0,
    explanation: "Responsiveness to ordinary residents is shown most directly by the council acting on their petitions more often after the reform, as choice A reports. Choice B concerns how frequently the council met, not whom it served, and choices C and D describe the council's membership and the reform's passage, which say nothing about how it treated residents."
  },
  {
    id: 's2-rw2h-13', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Chemist Pavel Orsolya's team found that a perovskite film of the kind used in experimental solar cells degraded within weeks in humid air, while films covered with a thin layer of a water-repelling polymer lasted for months. Yet under a microscope, the coating on every protected film showed tiny pinholes through which water could in principle reach the perovskite. The team therefore concluded that the coating most likely protects the film not by sealing it completely but by ______",
    prompt: INF,
    choices: [
      "increasing the amount of sunlight that the film absorbs.",
      "reacting chemically with the perovskite to repair any damage.",
      "greatly slowing the rate at which moisture reaches the perovskite, even though it does not exclude moisture entirely.",
      "preventing pinholes from forming in the perovskite crystals themselves."
    ], answer: 2,
    explanation: "Coated films last far longer even though water can get through the pinholes, so the coating must slow moisture's arrival rather than block it. Choice A and choice B introduce functions for which the passage offers no evidence, and choice D is wrong because the pinholes are in the coating, not in the perovskite."
  },
  {
    id: 's2-rw2h-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Political scientist Maren Yoder compared two counties that adopted the same law letting residents petition for a local referendum. In Dunmoor, where a petition needed signatures from 5 percent of voters, referendums were held about once a year; in Calder End, where it needed 20 percent, they were held about once a decade. Yoder notes, however, that the share of referendums that passed was about the same in the two counties. Her findings suggest that the signature threshold affects mainly ______",
    prompt: INF,
    choices: [
      "whether voters approve of the measures that eventually reach the ballot.",
      "how often proposals reach the ballot rather than how likely they are to win once there.",
      "how many residents are eligible to sign petitions in the first place.",
      "whether the referendum law applies to a county at all."
    ], answer: 1,
    explanation: "The threshold differed and the frequency of referendums differed sharply, but the passing rate stayed about the same, so the threshold shapes access to the ballot and not outcomes. Choice A is contradicted by the equal passing rates, and choices C and D concern eligibility and applicability, which the passage never links to the threshold."
  },

  // ---------- Standard English Conventions ----------
  {
    id: 's2-rw2h-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Every spring, the residents of Pell gather in the old schoolhouse to elect three ______ trustees then oversee the village roads and the water supply.",
    prompt: STD,
    choices: ["trustees, the", "trustees the", "trustees; and the", "trustees; the"], answer: 3,
    explanation: "Two complete sentences are joined here, so they need a semicolon (or a period, or a comma with a conjunction). Choice A is a comma splice, choice B is a run-on, and choice C incorrectly combines a semicolon with \"and.\""
  },
  {
    id: 's2-rw2h-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "The coating that chemist Priyanka Vance's laboratory developed contains three ______ a silicone resin, a ceramic powder, and a small amount of copper.",
    prompt: STD,
    choices: ["ingredients", "ingredients,", "ingredients;", "ingredients:"], answer: 3,
    explanation: "A colon correctly follows a complete clause and introduces the list that explains \"three ingredients.\" Without punctuation (A) the list is attached abruptly, a comma (B) would make the list read as an appositive that does not fit, and a semicolon (C) must join two independent clauses."
  },
  {
    id: 's2-rw2h-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "Marguerite Tolliver's first feature, a drama about a failing ferry ______ was shot in nine days on a borrowed budget.",
    prompt: STD,
    choices: ["service;", "service:", "service,", "service"], answer: 2,
    explanation: "The phrase \"a drama about a failing ferry service\" is a nonessential appositive. It opens with a comma after \"feature,\" so it must close with a matching comma. A semicolon or colon would separate the subject from its verb, and omitting the comma leaves the appositive half-punctuated."
  },
  {
    id: 's2-rw2h-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "The Wexcombe parish council had no power to levy taxes of its ______ could only ask the county to raise money on its behalf.",
    prompt: STD,
    choices: ["own, however it", "own however, it", "own; however, it", "own, however, it"], answer: 2,
    explanation: "\"However\" is a conjunctive adverb joining two independent clauses, so it needs a semicolon before it and a comma after it. Choices A and D create comma splices, and choice B places the punctuation in the wrong positions."
  },
  {
    id: 's2-rw2h-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "Among the few records that survive from the Wexcombe council's first decade ______ a minute book, two bundles of petitions, and a single ledger of fees.",
    prompt: STD,
    choices: ["are", "is", "was", "has been"], answer: 0,
    explanation: "The sentence is inverted: the subject is the compound \"a minute book, two bundles of petitions, and a single ledger of fees,\" which is plural and needs \"are.\" The singular verbs in choices B, C, and D would agree only with \"a minute book,\" the nearest noun."
  },
  {
    id: 's2-rw2h-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "Founded in 1851 as a cooperative of oyster fishers, ______",
    prompt: STD,
    choices: [
      "Merrow still elects its council at an open meeting each spring.",
      "the council of Merrow still meets openly each spring to be elected.",
      "an open meeting is still held each spring to elect Merrow's council.",
      "residents of Merrow still elect their council at an open meeting each spring."
    ], answer: 0,
    explanation: "The opening phrase must modify the noun that immediately follows it, and only the town of Merrow was founded as a cooperative. Choice A puts \"Merrow\" in that position. In the other choices the phrase illogically modifies a council, a meeting, or the residents."
  },
  {
    id: 's2-rw2h-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "Because its atoms sit in a looser, more irregular arrangement than those of a crystal, the thermal conductivity of the new glass-ceramic is lower than ______ of any metal in the survey.",
    prompt: STD,
    choices: ["those", "that", "it", "what"], answer: 1,
    explanation: "The sentence compares one thermal conductivity with another, so the pronoun must stand for the singular noun \"conductivity\"; \"that\" does this. \"Those\" is plural, \"it\" cannot be followed by \"of any metal,\" and \"what\" does not refer back to a specific noun."
  },

  // ---------- Expression of Ideas ----------
  {
    id: 's2-rw2h-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "Many early sound films look static to modern viewers, with actors standing still and cameras barely moving. ______ the technology of the period offered filmmakers little choice: noisy cameras had to be sealed inside soundproof booths, and actors had to stay near hidden microphones.",
    prompt: TRANS,
    choices: ["Therefore,", "Similarly,", "For example,", "Yet"], answer: 3,
    explanation: "The first sentence presents the films as static, and the second says the stillness was forced on filmmakers, which is a contrast that \"Yet\" signals. \"Therefore\" and \"Similarly\" imply a consequence or likeness that is not present, and the second sentence is not an example of static filming."
  },
  {
    id: 's2-rw2h-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "Adding small amounts of other metals can make copper far harder and more suitable for structural use. ______ this hardening usually comes at a price: the resulting alloy conducts electricity less efficiently than pure copper does.",
    prompt: TRANS,
    choices: ["Similarly,", "Therefore,", "However,", "Specifically,"], answer: 2,
    explanation: "The first sentence gives a benefit of alloying and the second gives a drawback, so a contrast marker such as \"However\" is needed. \"Similarly\" and \"Therefore\" suggest agreement or a result, and \"Specifically\" would introduce a detail of the benefit rather than a cost."
  },
  {
    id: 's2-rw2h-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "The Rural Councils Act of 1894 allowed any parish to form its own elected council. ______ only about a third of eligible parishes had done so by 1900, largely because few residents were willing to serve.",
    prompt: TRANS,
    choices: ["Accordingly,", "Even so,", "In other words,", "Likewise,"], answer: 1,
    explanation: "The law made councils possible, yet the take-up was low, so the second sentence runs against what the first leads us to expect; \"Even so\" marks that concession. \"Accordingly\" and \"Likewise\" suggest a result or similarity, and \"In other words\" would introduce a restatement of the first sentence."
  },
  {
    id: 's2-rw2h-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n• Aerogels are solids made mostly of air; some are more than 95 percent air by volume.\n• Silica aerogel was first made in the 1930s.\n• Its tiny pores trap air so effectively that heat passes through it very slowly.\n• As a result, a thin aerogel blanket can insulate as well as a much thicker layer of conventional insulation.\n• Aerogel is brittle and expensive to manufacture.",
    prompt: "The student wants to explain why a thin aerogel blanket can replace thicker insulation. " + SYN,
    choices: [
      "Because aerogel's tiny pores trap air so effectively that heat passes through it very slowly, a thin aerogel blanket can insulate as well as a much thicker layer of conventional insulation.",
      "Silica aerogel, first made in the 1930s, is brittle and expensive to manufacture, which limits its use.",
      "Some aerogels are more than 95 percent air by volume, which makes them solids of unusual composition.",
      "A thin aerogel blanket can insulate as well as conventional insulation, although aerogel is brittle and costly to produce."
    ], answer: 0,
    explanation: "The goal is to explain why a thin blanket can substitute for a thicker layer, and choice A gives the cause (pores trapping air, slow heat flow) along with the result. Choice D states the result and a drawback but not the reason, and choices B and C do not address the goal."
  },
  {
    id: 's2-rw2h-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n• The Cinematograph Hall of Brindle opened in 1912 and seated 300 people.\n• By 1925 Brindle had four cinemas.\n• The Hall was the only one of the four with a live orchestra in 1925.\n• In 1931 the Hall converted to sound film and dismissed its orchestra.\n• Attendance at the Hall rose by 40 percent in the year after the conversion.",
    prompt: "The student wants to describe how the Hall's musical offerings changed between 1925 and 1931. " + SYN,
    choices: [
      "Opened in 1912, the Cinematograph Hall of Brindle seated 300 people and was one of four cinemas in the town by 1925.",
      "In 1925 the Cinematograph Hall was the only one of Brindle's four cinemas with a live orchestra, but it dismissed the orchestra when it converted to sound film in 1931.",
      "After the Cinematograph Hall converted to sound film in 1931, its attendance rose by 40 percent.",
      "By 1931 the Cinematograph Hall had converted to sound film, as had the other three cinemas in Brindle."
    ], answer: 1,
    explanation: "The goal concerns the change in the Hall's music, so the answer must contrast the 1925 orchestra with its dismissal in 1931, as choice B does. Choice A describes the Hall's size and setting, choice C reports attendance, and choice D claims the other cinemas converted, which the notes do not say."
  },
  {
    id: 's2-rw2h-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n• The town of Marlowe Cross adopted a participatory budget in 2016.\n• Residents propose projects and then vote on which ones receive funding.\n• In the first year, 1,100 residents voted, about 9 percent of the town's adults.\n• In 2022, 4,300 residents voted, about 35 percent of the town's adults.\n• Winning projects have included a pedestrian bridge and a community kitchen.",
    prompt: "The student wants to emphasize how much participation grew relative to the size of the town's adult population. " + SYN,
    choices: [
      "The share of Marlowe Cross's adults voting on how to spend part of the town budget rose from about 9 percent in 2016 to about 35 percent in 2022.",
      "Marlowe Cross residents who vote on proposed projects have funded a pedestrian bridge and a community kitchen.",
      "Participation in Marlowe Cross's budget vote rose from 1,100 residents in its first year to 4,300 residents in 2022.",
      "Marlowe Cross adopted a participatory budget in 2016, letting residents propose projects and vote on which to fund."
    ], answer: 0,
    explanation: "Growth \"relative to the size of the adult population\" calls for percentages of adults, which choice A gives. Choice C reports the raw numbers of voters, which does not express the relation to the town's population, and choices B and D discuss the projects and the program's design rather than participation growth."
  },
] satisfies Question[]
