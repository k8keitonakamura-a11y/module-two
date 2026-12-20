import type { Question } from '../../types'

const WIC = 'Which choice completes the text with the most logical and precise word or phrase?'
const STD = 'Which choice completes the text so that it conforms to the conventions of Standard English?'
const TRANS = 'Which choice completes the text with the most logical transition?'
const INF = 'Which choice most logically completes the text?'
const NOTES = 'While researching a topic, a student has taken the following notes:\n\n'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 's3-rw1-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Sleep researchers have long observed that newborns spend far more of the day asleep than adults do. The pattern suggests that infant brains need ______ amounts of rest while they build the connections that will support later learning.",
    prompt: WIC,
    choices: ["negligible", "random", "unpredictable", "substantial"], answer: 3,
    explanation: "Newborns sleep far more than adults, and the sleep supports brain development, so the brain needs large amounts of rest: \"substantial.\" \"Negligible\" means tiny, which contradicts the observation, and \"random\" and \"unpredictable\" do not describe an amount of needed rest."
  },
  {
    id: 's3-rw1-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "The following text is adapted from a short story.\n\nAt the school science fair, Dara's volcano of baking soda and vinegar was ______ by the judges, who walked straight past it to a table where a boy had built a working water filter from sand and charcoal.",
    prompt: WIC,
    choices: ["overlooked", "admired", "borrowed", "dismantled"], answer: 0,
    explanation: "The judges \"walked straight past\" the volcano, so they did not notice or pay attention to it: \"overlooked.\" \"Admired\" is the opposite of walking past, and nothing suggests the volcano was borrowed or taken apart."
  },
  {
    id: 's3-rw1-03', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "The striped patterns on shawls from the highland village of Tamsere are so ______ to each family that a trained eye can identify a weaver's household from a single stripe.",
    prompt: WIC,
    choices: ["peculiar", "foreign", "obvious", "incidental"], answer: 0,
    explanation: "Being able to name a household from one stripe means each pattern is characteristic of, or belongs distinctively to, one family: \"peculiar\" (to). \"Foreign\" and \"incidental\" would not make the patterns identifying, and \"obvious\" does not fit the structure \"______ to each family.\""
  },
  {
    id: 's3-rw1-04', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'medium',
    passage: "In the early sixteenth century, the printer Jorun Haldane introduced a mold for casting identical metal letters. Until then, printers in his region had carved whole pages from single blocks of wood, so one slip of the knife could ruin hours of work. With Haldane's mold, a worker could replace a single flawed letter without recarving anything. The change did not make printing faster so much as it made mistakes cheap to fix.",
    prompt: "Which choice best states the main purpose of the text?",
    choices: [
      "To argue that modern printing methods are superior to those of earlier centuries",
      "To criticize printers who relied on carved wooden blocks",
      "To describe a printing innovation and explain what problem it solved",
      "To compare the speed of printing with wooden blocks to printing with metal letters"
    ], answer: 2,
    explanation: "The text introduces Haldane's mold and then explains the problem it addressed, the cost of errors. Choice D is tempting because speed is mentioned, but the last sentence says speed was not the main change. Choices A and B express opinions the text never offers."
  },
  {
    id: 's3-rw1-05', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'medium',
    passage: "Text 1\nTextile historian Imelda Torvik argues that the geometric borders on Sarkal ceremonial blankets are purely decorative. She notes that no surviving written record assigns any meaning to the borders and that museum catalogs describe them only as ornament.\n\nText 2\nAnthropologist Kofi Mensing interviewed elderly Sarkal weavers in the 1980s. Each weaver, he reports, linked particular borders to particular rivers of the region and described them as maps that a family could \"read\" aloud during ceremonies.",
    prompt: "Based on the texts, how would Mensing (Text 2) most likely respond to Torvik's argument in Text 1?",
    choices: [
      "By pointing out that the lack of written records does not show the borders were meaningless, since weavers' spoken accounts give them meaning",
      "By agreeing that the borders are decorative and adding that rivers were a popular decorative subject",
      "By arguing that museum catalogs are the most reliable source on Sarkal weaving",
      "By claiming that the Sarkal blankets were never used in ceremonies"
    ], answer: 0,
    explanation: "Torvik's case rests on the absence of written records; Mensing supplies oral evidence that weavers did assign meaning to the borders. Choice B contradicts his report, and choices C and D make claims neither text supports."
  },
  {
    id: 's3-rw1-06', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'hard',
    passage: "Sleep researcher Ilse Varnhagen cautions that the popular metaphor of sleep as a filing clerk who \"stores\" the day's memories is ______. In her lab's recordings, sleeping brains do not merely copy experiences; they reorganize them, strengthening some details, letting others fade, and sometimes linking events that seemed unrelated.",
    prompt: WIC,
    choices: ["unassailable", "provisional", "unorthodox", "reductive"], answer: 3,
    explanation: "Varnhagen's evidence shows that memory processing in sleep is more complex than storing, so the metaphor oversimplifies: \"reductive.\" \"Unassailable\" would mean the metaphor cannot be challenged, \"provisional\" means temporary, and \"unorthodox\" means unconventional, but the text calls the metaphor popular."
  },
  {
    id: 's3-rw1-07', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'hard',
    passage: "Historians often credit the rise of the bicycle to the chain drive, which let riders sit low on wheels of equal size. Yet the chain was practical only because of an earlier, less celebrated advance in metalworking. By the 1870s, workshops like the one run by toolmaker Odell Whitmarsh had learned to stamp small, uniform steel links cheaply. Before that, a chain long enough to drive a wheel would have cost more than the rest of the bicycle.",
    prompt: "Which choice best describes the overall structure of the text?",
    choices: [
      "It describes a problem in bicycle design and then traces the steps by which one inventor solved it.",
      "It states a common explanation and then qualifies it by identifying an earlier development on which that explanation depends.",
      "It rejects a widely held view and replaces it with a competing explanation.",
      "It compares the methods of two workshops and concludes that one was more efficient."
    ], answer: 1,
    explanation: "The text opens with the usual credit given to the chain drive, then adds that the chain depended on cheap, uniform links. It does not call the usual view false (choice C), it never follows one inventor's solution (A), and it compares no workshops (D)."
  },

  // ---------- Information and Ideas ----------
  {
    id: 's3-rw1-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "During adolescence, the body's internal clock shifts later, so many teenagers do not feel sleepy until late at night. Yet most high schools start early in the morning, forcing students to wake before their bodies are ready. Researchers say this mismatch helps explain why so many teenagers are chronically short on sleep.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Teenagers should go to bed earlier than they currently do.",
      "A mismatch between teenagers' biological rhythms and school schedules may contribute to their sleep loss.",
      "Adolescents need less sleep than younger children do.",
      "Most high schools have recently moved to earlier start times."
    ], answer: 1,
    explanation: "The text says teenagers' clocks shift later while schools start early, and that this mismatch helps explain sleep shortages. Choice A gives advice the text does not offer, and choices C and D state claims the text never makes."
  },
  {
    id: 's3-rw1-09', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'easy',
    passage: "Researcher Imogen Pruitt had 120 college students learn a list of unfamiliar words and then sleep for different lengths of time before a recall test. She claims that recall improves with additional sleep up to about seven hours but gains little after that.",
    prompt: "Which choice best describes data from the table that support Pruitt's claim?",
    figure: {
      kind: 'table', title: 'Mean recall score by hours slept (30 students per group)',
      headers: ['Hours slept', 'Mean recall score'],
      rows: [['5', '52'], ['6', '61'], ['7', '74'], ['8', '75']]
    },
    choices: [
      "Students who slept 8 hours had the highest mean score, 75.",
      "Students who slept 5 hours had the lowest mean score, 52.",
      "Mean scores rose from 52 to 74 between 5 and 7 hours of sleep but changed by only 1 point between 7 and 8 hours.",
      "Mean scores at 6 hours of sleep, 61, were lower than mean scores at 8 hours, 75."
    ], answer: 2,
    explanation: "Pruitt's claim has two parts: a rise up to about seven hours and little gain afterward. Only choice C reports both the large rise (52 to 74) and the tiny change (74 to 75). The other choices are accurate but do not show the leveling off."
  },
  {
    id: 's3-rw1-10', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'medium',
    passage: "Indigo dyeing can look like magic: cloth lifted from the vat is a greenish yellow, then turns blue within minutes as it meets the air. In the oxygen-free vat the dye is pale and dissolved; exposure to air converts it into an insoluble blue pigment that clings to the fibers. Because each dip deposits only a thin layer, dyers in the Marenka cooperative dip and air their cloth a dozen times to reach their deepest shades.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Indigo is more difficult to use than any other natural dye.",
      "Indigo's blue develops through a chemical change on contact with air, so deep shades require repeated dipping.",
      "Cloth left in an oxygen-free vat gradually loses its color.",
      "The Marenka cooperative invented the technique of dyeing with indigo."
    ], answer: 1,
    explanation: "The text explains that the dye turns blue when exposed to air and that each dip adds only a thin layer, which is why dyers dip repeatedly. Choice A makes a comparison the text never makes, choice C reverses the process, and choice D claims an invention the text does not mention."
  },
  {
    id: 's3-rw1-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'medium',
    passage: "Historian Odile Brandvik claims that the arrival of steam-powered presses in the town of Wexmoor in the late 1840s caused a sudden jump in the number of titles printed there, rather than a gradual rise.",
    prompt: "Which choice best describes data from the graph that support Brandvik's claim?",
    figure: {
      kind: 'bar', title: 'Titles printed in Wexmoor, selected years',
      xLabel: 'Year', yLabel: 'Titles printed',
      points: [{ x: '1820', y: 40 }, { x: '1830', y: 44 }, { x: '1840', y: 51 }, { x: '1850', y: 118 }, { x: '1860', y: 125 }]
    },
    choices: [
      "Output rose only slightly from 1820 to 1840, from 40 to 51 titles, but more than doubled between 1840 and 1850, to 118 titles.",
      "Output in 1860, 125 titles, was more than three times output in 1820, 40 titles.",
      "Output was higher in each year shown than in the year before it.",
      "Output rose by only 4 titles between 1820 and 1830."
    ], answer: 0,
    explanation: "A sudden jump requires small changes before the late 1840s and a large change around then, and choice A reports both. Choices B and C are true but would also fit a gradual rise, and choice D describes only one early interval."
  },
  {
    id: 's3-rw1-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Textual)', difficulty: 'hard',
    passage: "Neuroscientist Amara Deveaux hypothesizes that the brain clears metabolic waste more efficiently during sleep than during wakefulness because the narrow spaces between brain cells widen when an animal falls asleep, allowing fluid to flow through the tissue more freely.",
    prompt: "Which finding, if true, would most directly support Deveaux's hypothesis?",
    choices: [
      "Sleeping mice have a lower body temperature than mice that are awake.",
      "Mice kept awake for several hours gain more weight than mice that are allowed to sleep.",
      "People with chronic insomnia report more difficulty concentrating than people who sleep well.",
      "A tracer dye injected into the brains of sleeping mice drains away faster than the same dye injected into awake mice, and imaging shows wider gaps between cells in the sleeping mice."
    ], answer: 3,
    explanation: "The hypothesis links faster waste clearance in sleep to wider spaces between cells. Only choice D shows both pieces: faster drainage of a tracer and visibly wider gaps. Choices A, B, and C describe sleep-related effects that do not bear on waste clearance or cell spacing."
  },
  {
    id: 's3-rw1-13', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Textile archaeologist Birgit Olander examined spindle whorls, the small weights that determine how fine a thread can be spun, at the Dunmere settlement. Heavy whorls, used for coarse yarn, appeared in every household. Light whorls, used for fine thread, appeared in only one household. Yet scraps of cloth woven from fine thread were recovered across the whole settlement. Olander concluded that fine thread at Dunmere was ______.",
    prompt: INF,
    choices: [
      "spun by every household in the same way that coarse yarn was",
      "imported from outside the settlement and traded to a single household",
      "valued less highly than coarse yarn by most residents",
      "spun in one household and then shared with the rest of the settlement"
    ], answer: 3,
    explanation: "Only one household had the tools for fine thread, yet fine cloth appeared everywhere, so the thread must have been made there and distributed. Choice A conflicts with the whorl evidence, and choice B contradicts the presence of light whorls in the settlement. Nothing supports choice C."
  },
  {
    id: 's3-rw1-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Sleep researchers recorded the brains of rats that had spent a day learning a new maze. During the following sleep, a region important for memory showed bursts of activity that replayed the route the rats had run. When the researchers disrupted these bursts, the rats performed worse on the maze they had just learned but performed normally on a maze they had learned several weeks earlier. This pattern suggests that the bursts are ______",
    prompt: INF,
    choices: [
      "important for consolidating recently acquired memories but not required for retrieving older ones",
      "necessary for every kind of memory, whether recent or old",
      "produced only when an animal encounters an unfamiliar environment",
      "unrelated to learning, since the rats' older memories were unaffected"
    ], answer: 0,
    explanation: "Disrupting the bursts hurt the new maze but not the old one, so the bursts matter for recent learning and not for recalling older memories. Choice B contradicts the normal performance on the older maze, and choice D ignores the impairment on the new maze. Nothing in the text supports choice C."
  },

  // ---------- Standard English Conventions ----------
  {
    id: 's3-rw1-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Penelope's science fair experiment required only three ______, a lamp, and a tray of bean seeds.",
    prompt: STD,
    choices: ["materials, a ruler,", "materials; a ruler,", "materials a ruler,", "materials: a ruler,"], answer: 3,
    explanation: "A colon correctly follows a complete sentence to introduce a list that explains it. A comma or no punctuation would leave the list unattached, and a semicolon must join two independent clauses, which \"a ruler, a lamp, and a tray of bean seeds\" is not."
  },
  {
    id: 's3-rw1-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'easy',
    passage: "The weavers' guild, which includes more than forty members from villages across the valley, ______ its annual market every October.",
    prompt: STD,
    choices: ["hold", "holds", "are holding", "have held"], answer: 1,
    explanation: "The subject is the singular \"guild,\" so the verb must be singular: \"holds.\" The plural \"members\" and \"villages\" sit inside the interrupting clause and do not control the verb."
  },
  {
    id: 's3-rw1-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "The students presented their projects in the gym, where parents walked slowly between the tables and read each ______ with interest.",
    prompt: STD,
    choices: ["teams results", "teams' results", "team's results", "teams's results"], answer: 2,
    explanation: "\"Each\" signals a single team, so the singular possessive \"team's\" is needed. \"Teams results\" lacks a possessive, \"teams'\" is plural possessive, and \"teams's\" is not standard."
  },
  {
    id: 's3-rw1-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "Early clockmakers worked entirely by hand, filing each gear tooth ______ was so slow that a single tower clock could take years to finish.",
    prompt: STD,
    choices: ["individually, the process", "individually the process", "individually: and the process", "individually; the process"], answer: 3,
    explanation: "Two independent clauses are joined here, so a semicolon is needed. A comma alone (A) creates a splice, no punctuation (B) creates a run-on, and choice C wrongly places a colon before the conjunction \"and,\" which cannot introduce what follows a colon."
  },
  {
    id: 's3-rw1-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "Ilona's grandmother had taught her the diamond pattern when she was nine. Having practiced the pattern for years, ______",
    prompt: STD,
    choices: [
      "the pattern became easy for Ilona to weave.",
      "Ilona's hands wove the shawl quickly.",
      "Ilona wove the shawl without needing the chart.",
      "the shawl was woven by Ilona without a chart."
    ], answer: 2,
    explanation: "The opening phrase must modify the person who practiced, so \"Ilona\" must follow the comma. Choices A, B, and D place \"the pattern,\" \"Ilona's hands,\" or \"the shawl\" next to the phrase, creating dangling modifiers."
  },
  {
    id: 's3-rw1-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'hard',
    passage: "The cooperative's three looms—one inherited from a founder, one bought secondhand, and one built by the members ______ weigh over two hundred kilograms.",
    prompt: STD,
    choices: ["themselves, all", "themselves—all", "themselves; all", "themselves: all"], answer: 1,
    explanation: "The dash after \"looms\" opens an interruption that lists the three looms, so a matching dash must close it before the verb phrase \"all weigh.\" A comma, semicolon, or colon would leave the opening dash unmatched."
  },
  {
    id: 's3-rw1-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "Dr. Amelia Foss's interest in how birds sleep during long migrations, together with several unanswered questions from earlier studies, ______ her to design a flight-recording tag small enough for a sparrow to carry.",
    prompt: STD,
    choices: ["have led", "were leading", "lead", "has led"], answer: 3,
    explanation: "The subject is the singular \"interest.\" The phrase \"together with several unanswered questions\" is an interruption and does not make the subject plural, so the singular \"has led\" is correct."
  },

  // ---------- Expression of Ideas ----------
  {
    id: 's3-rw1-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "Early mechanical clocks relied on heavy falling weights, so they had to be large and stay in one place. ______ the later invention of the coiled mainspring let clockmakers build timepieces small enough to carry.",
    prompt: TRANS,
    choices: ["For instance,", "Therefore,", "Eventually,", "Likewise,"], answer: 2,
    explanation: "The second sentence describes a later development that changed the limits described in the first, so a time-based transition, \"Eventually,\" fits. \"Therefore\" and \"likewise\" suggest result or similarity, and \"for instance\" would introduce an example."
  },
  {
    id: 's3-rw1-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "Many people believe that adults need less sleep as they age. ______ studies suggest that older adults need about as much sleep as younger adults, though they may find it harder to get.",
    prompt: TRANS,
    choices: ["Similarly,", "However,", "Therefore,", "Specifically,"], answer: 1,
    explanation: "The second sentence contradicts the common belief in the first, so a contrast transition, \"However,\" is needed. \"Similarly\" signals agreement, \"therefore\" signals a result, and \"specifically\" signals detail."
  },
  {
    id: 's3-rw1-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "The heirloom coverlet looks simple from across the room, with only two colors in a plain grid. ______ the weave contains more than four hundred distinct pattern repeats.",
    prompt: TRANS,
    choices: ["Meanwhile,", "In fact,", "Therefore,", "Similarly,"], answer: 1,
    explanation: "The second sentence shows that the coverlet is more complex than its first appearance suggests, which \"In fact,\" introduces by stressing the actual situation. \"Meanwhile\" is about time, \"therefore\" implies cause, and \"similarly\" implies a likeness that is not present."
  },
  {
    id: 's3-rw1-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: NOTES + "• Inventor Joss Tarrant built a new bicycle in 1879 in the town of Hendry Falls.\n• Earlier bicycles had a very large front wheel that seated the rider high above the ground.\n• Falls from these tall bicycles often caused serious injuries.\n• Tarrant's design placed the rider low between two wheels of equal size.\n• Tarrant's workshop sold about 300 bicycles in 1880.",
    prompt: "The student wants to explain why Tarrant's design was an improvement over earlier bicycles. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Joss Tarrant's workshop in Hendry Falls sold about 300 bicycles in 1880.",
      "In 1879, in the town of Hendry Falls, Joss Tarrant built a new bicycle.",
      "Earlier bicycles seated riders high above a huge front wheel, and falls often caused serious injuries; Tarrant's design placed the rider low between two equal wheels.",
      "Tarrant's bicycle was built in 1879, and it sold well in 1880, unlike the tall bicycles of earlier years."
    ], answer: 2,
    explanation: "Choice C contrasts the danger of tall earlier bicycles with Tarrant's lower seating, which directly explains the improvement. Choices A and B give sales and location details without explaining why the design was better, and choice D claims earlier bicycles sold poorly, which the notes do not say."
  },
  {
    id: 's3-rw1-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: NOTES + "• Backstrap looms are used in many weaving traditions, including that of the Calvari people.\n• On a backstrap loom, one end of the warp is tied to a post or tree and the other to a strap around the weaver's waist.\n• The weaver controls tension by leaning back or forward.\n• Treadle looms use foot pedals to lift groups of warp threads.\n• Treadle looms are bulky and fixed in place, but they let a weaver work much faster.\n• Skilled weavers can produce intricate patterns on either kind of loom.",
    prompt: "The student wants to contrast the practical advantages of the two kinds of loom. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Backstrap looms, which the Calvari people use, are tied to a post or tree at one end and to the weaver's waist at the other.",
      "Skilled weavers can produce intricate patterns on either a backstrap loom or a treadle loom.",
      "A backstrap loom is portable because it can be tied to any post or tree, whereas a treadle loom is bulky and fixed in place but lets a weaver work much faster.",
      "A treadle loom, which uses foot pedals to lift groups of warp threads, is portable and lets a weaver control tension by leaning back."
    ], answer: 2,
    explanation: "Choice C sets the backstrap loom's portability against the treadle loom's bulk and greater speed, which contrasts their practical advantages. Choice A describes only one loom, choice B notes a similarity rather than a contrast, and choice D wrongly gives the treadle loom the backstrap loom's features."
  },
  {
    id: 's3-rw1-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: NOTES + "• A research team led by Ruben Aaltonen studied 60 adults between the ages of 18 and 30.\n• Each participant practiced a sequence of finger taps until accurate.\n• Half of the participants then napped for 90 minutes; the other half watched a video for 90 minutes.\n• Afterward, the nappers performed the sequence 20 percent faster than before the break.\n• The video group improved by 4 percent.\n• Nappers also showed more sleep spindles, brief bursts of brain activity, than the video group.",
    prompt: "The student wants to emphasize the study's results while briefly describing its design. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "In a study of 60 adults who practiced a finger-tapping sequence, those who then napped for 90 minutes improved their speed by 20 percent, compared with 4 percent for those who watched a video.",
      "Ruben Aaltonen's team studied 60 adults between 18 and 30, who practiced finger taps until accurate and then either napped or watched a video for 90 minutes.",
      "Participants who napped showed more sleep spindles, which are brief bursts of brain activity, than participants who watched a video.",
      "The study proved that napping improves skill learning more than a full night of sleep does."
    ], answer: 0,
    explanation: "Choice A briefly sketches the design (60 adults, finger taps, nap versus video) and gives the key comparison of 20 percent versus 4 percent. Choice B describes only the design, choice C reports only a side finding, and choice D claims a comparison with night sleep that the notes never make."
  },
] satisfies Question[]
