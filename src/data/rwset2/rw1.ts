import type { Question } from '../../types'

const WIC = 'Which choice completes the text with the most logical and precise word or phrase?'
const STD = 'Which choice completes the text so that it conforms to the conventions of Standard English?'
const TRANS = 'Which choice completes the text with the most logical transition?'
const INF = 'Which choice most logically completes the text?'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 's2-rw1-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Fireweed is often the first plant to appear on a hillside after a wildfire. Its seeds are so light that they drift far on the wind, which allows the plant to quickly ______ ground that the fire has cleared.",
    prompt: WIC,
    choices: ["abandon", "forget", "shrink", "occupy"], answer: 3,
    explanation: "The seeds travel far and the plant is \"the first\" to appear, so it moves into and takes over cleared ground; \"occupy\" fits. \"Abandon\" and \"forget\" describe leaving a place, which is the opposite of what the plant does, and \"shrink\" makes no sense for ground."
  },
  {
    id: 's2-rw1-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Before the community garden opened, residents of the Larkfield neighborhood knew only the people who lived next door. Now that the garden gives them a regular reason to talk, many have become ______ with people from blocks away.",
    prompt: WIC,
    choices: ["unfamiliar", "acquainted", "competitive", "suspicious"], answer: 1,
    explanation: "The garden gives residents a reason to talk, so they now know people they previously did not; \"acquainted\" fits. \"Unfamiliar\" reverses the change described, and nothing in the text suggests the residents have become competitive or suspicious."
  },
  {
    id: 's2-rw1-03', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "Early portrait photographers asked sitters to hold perfectly still for several seconds, and a smile is difficult to maintain for that long. As a result, many portraits from the 1840s show people with ______ expressions: calm, level, and almost entirely neutral.",
    prompt: WIC,
    choices: ["animated", "composed", "careless", "restless"], answer: 1,
    explanation: "The words after the colon (\"calm, level, and almost entirely neutral\") define the missing word, and \"composed\" means calm and self-controlled. \"Animated\" and \"restless\" suggest movement, which the long exposure ruled out, and \"careless\" is not supported."
  },
  {
    id: 's2-rw1-04', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'hard',
    passage: "The following text is adapted from a short story.\n\nBy the third hour of the journey, the conductor's announcements had become so ______ that Ilse no longer heard them as words. The stations, the delays, and the apologies all dissolved into a single low murmur, as steady and meaningless as the sound of the wheels.",
    prompt: WIC,
    choices: ["emphatic", "candid", "formulaic", "sporadic"], answer: 2,
    explanation: "The announcements blur into one \"steady and meaningless\" murmur because they repeat the same stock phrases, so \"formulaic\" is correct. \"Emphatic\" and \"candid\" would make the announcements easier to notice, and \"sporadic\" (occasional) does not explain why they merge into a continuous murmur."
  },
  {
    id: 's2-rw1-05', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'medium',
    passage: "The following text is adapted from a short story.\n\nAs the train slowed for the last bridge, Odessa folded the letter again, though she had memorized it long ago. Outside, the fields she had left at eighteen slid past, smaller than she remembered, the barn roofs patched in unfamiliar colors. She told herself that the fluttering in her chest was only the brakes. Across the aisle, a boy pressed his nose to the glass and announced every cow.",
    prompt: "Which choice best states the main purpose of the text?",
    choices: [
      "To convey a character's nervous anticipation as she returns to a place from her past",
      "To contrast the pace of life in the countryside with the pace of life in the city",
      "To describe how farming in a region has changed over several decades",
      "To show that children are more curious about travel than adults are"
    ], answer: 0,
    explanation: "Odessa rereads a memorized letter, notices how the fields have changed, and blames her racing heart on the brakes, all of which show nervous anticipation about coming home. Choices B and C are not developed, and the boy in choice D is a minor detail that contrasts with Odessa's mood rather than the point of the text."
  },
  {
    id: 's2-rw1-06', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'hard',
    passage: "Urban sociologists have long worried that busy residents withdraw from neighborhood life. Yet after two years of observing the Fennel Street blocks, sociologist Teodor Vance found a more complicated picture. Residents rarely attended formal meetings or block parties. But nearly every household took part in an informal network of favors, such as lending ladders, watching one another's children, and collecting one another's mail. Vance concludes that counting attendance at organized events overlooks the habits that actually bind neighbors together.",
    prompt: "Which choice best describes the function of the third sentence (\"Residents rarely attended formal meetings or block parties.\")?",
    choices: [
      "It offers evidence that completely disproves the concern stated in the first sentence.",
      "It states the main conclusion that Vance draws from his observations.",
      "It explains why Vance selected Fennel Street for his study.",
      "It reports a finding that seems to confirm the concern in the first sentence before a contrasting finding is introduced."
    ], answer: 3,
    explanation: "The third sentence reports low attendance, which at first supports the worry that residents withdraw; the next sentence, beginning with \"But,\" then introduces the informal network that complicates that picture. Choice A is wrong because the sentence does not disprove the worry, and choice B describes the final sentence, not the third."
  },
  {
    id: 's2-rw1-07', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'hard',
    passage: "Text 1\nHistorian Hollis Brandvold argues that the tintype put portraiture within reach of ordinary families. At roughly a quarter of the price of earlier portrait processes, the metal plates sold by the thousands, and working people who had never owned an image of themselves began to fill family albums.\n\nText 2\nCurator Soledad Imbert acknowledges that cheaper plates widened the clientele, but the sales ledgers of the three studios she examined show that most buyers were shopkeepers, clerks, and skilled tradesmen. Laborers and farmhands, whose weekly wages barely covered food and rent, appear only rarely.",
    prompt: "Based on the texts, how would Imbert (Text 2) most likely respond to Brandvold's claim in Text 1?",
    choices: [
      "By agreeing that tintypes reached more people than earlier portraits did while suggesting that \"ordinary families\" overstates how far they reached",
      "By denying that tintypes were cheaper than earlier portrait processes",
      "By arguing that studios deliberately refused to photograph laborers and farmhands",
      "By claiming that family albums were uncommon in the era of the tintype"
    ], answer: 0,
    explanation: "Imbert grants that cheaper plates widened the clientele but shows through ledgers that the poorest workers rarely bought them, so she would qualify Brandvold's claim rather than reject it. Choice B contradicts her acknowledgment, and choices C and D claim things her text never says."
  },

  // ---------- Information and Ideas ----------
  {
    id: 's2-rw1-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "The soil of a peat bog is acidic and contains very little nitrogen, a nutrient plants need to grow. Pitcher plants, which grow in such bogs, have leaves shaped like slippery tubes. Insects that land on the rim slide inside and drown in the fluid at the bottom, where enzymes break their bodies down. The plant then absorbs the nitrogen released from its prey.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Peat bogs are home to more insects than other kinds of habitat.",
      "Pitcher plants get from insects a nutrient that bog soil cannot supply.",
      "The acidity of bog soil is harmful to nearly all plant species.",
      "Enzymes in pitcher plants work more slowly than enzymes in other plants."
    ], answer: 1,
    explanation: "The text explains that bog soil lacks nitrogen and that pitcher plants make up for this by digesting insects and absorbing the nitrogen. The other choices make comparisons (more insects, nearly all species, slower enzymes) that the text never supports."
  },
  {
    id: 's2-rw1-09', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'medium',
    passage: "Sociologist Gregor Haas observed that the closing of the only laundromat in the Bellwood district did more than inconvenience residents. The laundromat had been a place where neighbors of different ages and incomes happened to meet while waiting for their machines. After it closed, residents washed clothes at home or elsewhere, and in a follow-up survey they reported knowing noticeably fewer people outside their own block. Haas argues that such ordinary gathering spots function as a kind of social infrastructure.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Laundromats are the most important gathering places in any neighborhood.",
      "Residents of Bellwood preferred washing their clothes at home to using a laundromat.",
      "Everyday places where neighbors cross paths can sustain community ties that fade when the places close.",
      "Follow-up surveys are the most reliable way to measure how many neighbors people know."
    ], answer: 2,
    explanation: "Haas links the laundromat's closing to residents knowing fewer people, and calls such places social infrastructure, so the central idea is that ordinary gathering spots support community ties. Choice A overgeneralizes to \"any neighborhood,\" and choices B and D focus on details the text does not emphasize."
  },
  {
    id: 's2-rw1-10', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'easy',
    passage: "Botanist Elena Marchetti hypothesizes that, among related plants, the species that grow in dimmer light produce heavier seeds, which give their seedlings more stored energy to use before the leaves can capture much sunlight. She weighed the seeds of four related species, each of which grows in a different amount of light.",
    figure: {
      kind: 'table', title: 'Habitat light and seed mass',
      headers: ['Species', 'Habitat light', 'Mean seed mass (mg)'],
      rows: [['Sunwort', 'Full sun', '2'], ['Fieldbell', 'Partial sun', '7'], ['Glenfern', 'Partial shade', '19'], ['Dusklily', 'Deep shade', '40']]
    },
    prompt: "Which choice most effectively uses data from the table to support Marchetti's hypothesis?",
    choices: [
      "Seed mass increases as habitat light decreases, from 2 mg for the full-sun species to 40 mg for the deep-shade species.",
      "Each of the four species produces seeds with a mean mass of more than 1 mg.",
      "Four related species were measured, and each grows in a different amount of light.",
      "The seeds of Glenfern, a partial-shade species, have a mean mass of 19 mg."
    ], answer: 0,
    explanation: "Marchetti's hypothesis links dimmer habitats to heavier seeds, and choice A shows seed mass rising as light falls. Choices B, C, and D are accurate but do not connect light level to seed mass across the species."
  },
  {
    id: 's2-rw1-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'medium',
    passage: "Sociologist Nils Everhart hypothesizes that a weekly street market helps residents get to know one another. He asked residents of four neighborhoods how many of their neighbors they could name. Two of the neighborhoods, Dunmore and Pell, hold a weekly street market; the other two, Ashby and Cobb, do not.",
    figure: {
      kind: 'bar', title: 'Neighbors that residents could name (average)', xLabel: 'Neighborhood', yLabel: 'Average number of neighbors named',
      points: [{ x: 'Ashby (no market)', y: 5 }, { x: 'Cobb (no market)', y: 6 }, { x: 'Dunmore (market)', y: 13 }, { x: 'Pell (market)', y: 15 }]
    },
    prompt: "Which choice most effectively uses data from the graph to support Everhart's hypothesis?",
    choices: [
      "Residents of the two neighborhoods with markets named an average of 13 and 15 neighbors, compared with 5 and 6 in the neighborhoods without markets.",
      "Residents of Pell named the most neighbors of any group, with an average of 15.",
      "Residents of Ashby named fewer neighbors, on average, than residents of Cobb did.",
      "Residents of the four neighborhoods named between 5 and 15 neighbors, on average."
    ], answer: 0,
    explanation: "The hypothesis compares neighborhoods with a market to those without, and only choice A reports both groups and shows that the market neighborhoods have far higher averages. Choices B, C, and D are accurate but do not set the market neighborhoods against the others."
  },
  {
    id: 's2-rw1-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Textual)', difficulty: 'medium',
    passage: "Historian Teodora Wickham argues that the stiff, motionless poses seen in early portrait photographs reflected the limits of the technology more than the social customs of the time.",
    prompt: "Which finding, if true, would most directly support Wickham's argument?",
    choices: [
      "Sitters in 1850s studios usually wore their best clothing.",
      "Surviving studio manuals from the 1850s tell operators to fix a metal brace behind each sitter's head, because exposures could last up to a minute and any movement blurred the image.",
      "Painted portraits of the same decade also showed their subjects in formal, upright poses.",
      "Portrait studios became increasingly common in towns and cities during the 1850s."
    ], answer: 1,
    explanation: "Choice B ties the stiff poses directly to the equipment, since long exposures made stillness a technical necessity. Choice C would suggest that social custom, not technology, explains formal poses, and choices A and D do not address why the poses were stiff."
  },
  {
    id: 's2-rw1-13', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Ecologist Ravi Tolliver's team planted identical oak seedlings in two forest plots with matching soil and rainfall. In one plot they raked away the layer of fallen leaves; in the other they left it in place. During a wet first year, seedlings in the raked plot grew faster. After a dry summer, however, 60% of the seedlings in the raked plot had died, compared with 15% in the plot where the leaves remained. Tolliver's team concluded that the benefit of the leaf layer to young oaks ______",
    prompt: INF,
    choices: [
      "outweighs its cost only in forests where oak seedlings grow more slowly than other species.",
      "is greatest in the first year, when the seedlings grow fastest.",
      "depends mainly on how many leaves fall in a given autumn.",
      "may appear mainly under stressful conditions such as drought, even if it does not speed growth in good conditions."
    ], answer: 3,
    explanation: "The leaf layer did not help growth in the wet year (seedlings grew faster without it) but sharply improved survival in the dry summer, so its benefit shows up under stress. Choice B reverses the pattern, and choices A and C bring in ideas about other species and leaf quantity that the results do not address."
  },
  {
    id: 's2-rw1-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Two streets in the Marlow district were built by the same developer in the same year, with identical houses, lot sizes, and rents. Sociologist Anneke Lindahl found that residents of Alder Street, where each house has a front porch facing the sidewalk, reported chatting with neighbors on most days. Residents of Birch Street, where each house has its porch at the back, reported doing so only a few times a month. Because the streets are so similar in other respects, Lindahl's findings suggest that ______",
    prompt: INF,
    choices: [
      "differences in rent largely determine how often neighbors talk to one another.",
      "porch design is the only factor that shapes how often neighbors talk.",
      "porches that face the street may make casual encounters between neighbors more likely.",
      "residents of Birch Street are generally less friendly than residents of Alder Street."
    ], answer: 2,
    explanation: "The streets match in houses, lots, and rents, and differ in porch placement, so porches facing the street plausibly create more chances for casual conversation. Choice A is ruled out because the rents are identical, choice B overstates with \"the only factor,\" and choice D attributes the difference to personality, which the evidence does not show."
  },

  // ---------- Standard English Conventions ----------
  {
    id: 's2-rw1-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Photographer Dagny Holm packed three items for the expedition ______ a folding camera, a tripod, and a box of glass plates.",
    prompt: STD,
    choices: [":", ";", ", which", ", because"], answer: 0,
    explanation: "A colon correctly follows the complete clause \"Dagny Holm packed three items for the expedition\" to introduce the list that names them. A semicolon must join two independent clauses, and \", which\" and \", because\" create sentences that do not make sense with the list."
  },
  {
    id: 's2-rw1-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "The station's clock, a brass-faced relic from the 1890s ______ still keeps perfect time.",
    prompt: STD,
    choices: [";", ":", ",", ", and"], answer: 2,
    explanation: "The phrase \"a brass-faced relic from the 1890s\" is an interrupting description that began with a comma, so a second comma is needed to close it before the verb. A semicolon, colon, or \", and\" would break the sentence between its subject and verb."
  },
  {
    id: 's2-rw1-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "The block association's first project was modest ______ residents repainted a faded crosswalk and planted six trees along the curb.",
    prompt: STD,
    choices: [",", ":", "that", "; and"], answer: 1,
    explanation: "The second clause explains what the modest project was, so a colon is appropriate after the complete first clause. A comma alone would create a comma splice, \"that\" makes the sentence ungrammatical, and \"; and\" pairs a semicolon with a conjunction incorrectly."
  },
  {
    id: 's2-rw1-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'hard',
    passage: "Botanist Wen Haverford's survey of the island's ferns—which required three seasons of fieldwork, a borrowed boat, and considerable patience ______ identified two species previously unrecorded in the region.",
    prompt: STD,
    choices: [",", ";", ":", "—"], answer: 3,
    explanation: "The interrupting phrase that begins with a dash after \"ferns\" must end with a matching dash, even though the phrase contains commas. A comma, semicolon, or colon would leave the dash unmatched and separate the subject \"survey\" from its verb \"identified.\""
  },
  {
    id: 's2-rw1-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'easy',
    passage: "The volunteers who organize the neighborhood's monthly cleanups ______ gathering at the park at nine o'clock each Saturday.",
    prompt: STD,
    choices: ["is", "was", "has been", "are"], answer: 3,
    explanation: "The subject is the plural noun \"volunteers,\" so the plural verb \"are\" is required. The singular verbs \"is,\" \"was,\" and \"has been\" would agree with a single volunteer instead."
  },
  {
    id: 's2-rw1-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "Developing the glass plate in a makeshift darkroom, ______",
    prompt: STD,
    choices: [
      "the image slowly appeared before Anselm's eyes.",
      "a faint image appeared to Anselm.",
      "Anselm watched a faint image slowly emerge.",
      "it was a faint image that Anselm watched emerge."
    ], answer: 2,
    explanation: "The opening phrase \"Developing the glass plate\" must modify the person doing the developing, so the next word must name that person: \"Anselm.\" In choices A, B, and D the phrase wrongly attaches to \"image\" or \"it,\" which cannot develop a plate."
  },
  {
    id: 's2-rw1-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "Sociologist Mirela Tran reports that the number of residents who have lived in the Eastgate district for more than twenty years ______ to roughly a third of its 1990 level.",
    prompt: STD,
    choices: ["have fallen", "are falling", "has fallen", "were fallen"], answer: 2,
    explanation: "The subject is the singular noun \"number,\" not the plural \"residents\" inside the modifying clause, so a singular verb is needed; \"has fallen\" also fits the present-tense report and the completed comparison with 1990. Choices A and B are plural, and choice D is not a correct verb form."
  },

  // ---------- Expression of Ideas ----------
  {
    id: 's2-rw1-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "Tomato plants need at least six hours of direct sunlight each day to produce fruit well. ______ gardeners should plant them in the brightest part of the yard.",
    prompt: TRANS,
    choices: ["Therefore,", "However,", "For instance,", "Similarly,"], answer: 0,
    explanation: "The second sentence is a recommendation that follows from the plants' need for sunlight, so \"Therefore\" is the logical transition. \"However\" signals a contrast, \"For instance\" an example, and \"Similarly\" a comparison, none of which fits."
  },
  {
    id: 's2-rw1-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "Early cameras needed long exposures, so moving crowds on busy streets dissolved into blur and vanished from the picture. ______ a photograph of a bustling 1850s boulevard may show only an empty street and a single man who stood still while having his boots polished.",
    prompt: TRANS,
    choices: ["In contrast,", "As a result,", "Nevertheless,", "Meanwhile,"], answer: 1,
    explanation: "The empty street is the consequence of the long exposures that erased moving people, so \"As a result\" is correct. \"In contrast\" and \"Nevertheless\" signal opposition, and \"Meanwhile\" signals simultaneous events, none of which relates cause and effect."
  },
  {
    id: 's2-rw1-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'hard',
    passage: "Photographic studios of the 1850s offered sitters elaborate props such as painted backdrops, plaster columns, and velvet chairs. These props did make modest studios look grand. ______ their main function was practical: a chair back or a column gave sitters something to rest an arm against, which helped them stay motionless during the exposure.",
    prompt: TRANS,
    choices: ["Similarly,", "For this reason,", "Even so,", "In other words,"], answer: 2,
    explanation: "The passage grants that props made studios look grand and then says their main function was something else, a concession followed by a contrast, which \"Even so\" signals. \"Similarly,\" \"For this reason,\" and \"In other words\" would suggest agreement, cause, or restatement, but the practical function is a different point."
  },
  {
    id: 's2-rw1-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'easy',
    passage: "While researching a topic, a student has taken the following notes:\n\n• Many bamboo species flower only once every 30 to 120 years.\n• All the plants of one species in a region often flower in the same year.\n• After flowering and setting seed, the plants die.\n• The seeds are a sudden, abundant food supply for rodents.\n• In some regions, rodent populations have surged after mass bamboo flowering.",
    prompt: "The student wants to explain to readers how the flowering of bamboo can affect other species. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Because many bamboo species flower together only once every several decades and then die, the sudden abundance of seeds can cause nearby rodent populations to surge.",
      "Many bamboo species flower only once every 30 to 120 years, and the plants die after flowering.",
      "The seeds of bamboo are a food supply for rodents, which eat many kinds of seeds.",
      "Bamboo plants of the same species in a region often flower in the same year."
    ], answer: 0,
    explanation: "Only choice A connects bamboo's synchronized flowering and seeding to its effect on another species, the rodents. Choices B and D describe the plants alone, and choice C mentions rodents but not the flowering event or any effect on their numbers."
  },
  {
    id: 's2-rw1-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: "While researching a topic, a student has taken the following notes:\n\n• The Wexley Tool Library opened in 2018 in a former garage in the Marlow district.\n• Members borrow tools such as drills, ladders, and saws for a small annual fee.\n• The library holds about 600 tools.\n• In a 2022 survey of members, 71% said they had met at least one neighbor through the library.\n• Volunteers staff the library on weekends.",
    prompt: "The student wants to emphasize a way the tool library affects community life beyond lending tools. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Opened in 2018 in a former garage, the Wexley Tool Library holds about 600 tools.",
      "Volunteers staff the Wexley Tool Library on weekends, when many members visit.",
      "Members of the Wexley Tool Library borrow drills, ladders, and saws for a small annual fee.",
      "In a 2022 survey, 71% of Wexley Tool Library members said they had met at least one neighbor through it."
    ], answer: 3,
    explanation: "The goal is a benefit beyond lending tools, and the survey result shows members forming neighborly connections. Choices A, B, and C describe the library's history, staffing, and lending, which are about the tool service itself, and choice B adds a claim about weekend visits that the notes do not support."
  },
  {
    id: 's2-rw1-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n\n• The daguerreotype, introduced in 1839, produced a single image on a polished, silver-coated plate.\n• The calotype, patented in 1841, produced a paper negative.\n• A calotype negative could be used to make many positive prints.\n• Daguerreotypes were prized for their sharp detail.\n• Calotype prints were softer in detail because light scattered in the paper's fibers.",
    prompt: "The student wants to explain a trade-off between the two early photographic processes. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "The daguerreotype was introduced in 1839, and the calotype was patented two years later, in 1841.",
      "Calotype negatives could be used to make many positive prints, which a single daguerreotype plate could not do.",
      "Daguerreotypes were prized for their sharp detail, and calotype prints were softer in detail because light scattered in the paper's fibers.",
      "Daguerreotypes offered sharper detail but produced only a single image, whereas calotype negatives, though softer in detail, could be used to make many prints."
    ], answer: 3,
    explanation: "A trade-off means each process gains something and loses something, and choice D gives both sides: sharp detail but one image for the daguerreotype, and many prints but softer detail for the calotype. Choices B and C each present only one side of the comparison, and choice A gives dates without any trade-off."
  },
] satisfies Question[]
