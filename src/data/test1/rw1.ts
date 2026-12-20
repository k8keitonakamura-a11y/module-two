import type { Question } from '../../types'

const WIC = 'Which choice completes the text with the most logical and precise word or phrase?'
const STD = 'Which choice completes the text so that it conforms to the conventions of Standard English?'
const TRANS = 'Which choice completes the text with the most logical transition?'
const INF = 'Which choice most logically completes the text?'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 't1-rw1-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Deep-sea anglerfish live in waters so dark that sunlight never reaches them. To hunt in this darkness, many species have evolved a glowing lure that dangles above the mouth and ______ small fish and crustaceans toward it.",
    prompt: WIC,
    choices: ["repels", "attracts", "ignores", "conceals"], answer: 1,
    explanation: "The lure is a hunting tool, so it must draw prey close; \"attracts\" fits. \"Repels\" would defeat the purpose of hunting, and \"ignores\" and \"conceals\" do not describe what a glowing lure does to prey."
  },
  {
    id: 't1-rw1-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "The following text is adapted from a novel.\n\nWhen the storm finally broke, the villagers, who had spent three days shuttered indoors listening to the shutters rattle, ______ into the streets, eager to see what the wind had left standing.",
    prompt: WIC,
    choices: ["shrank", "retreated", "hesitated", "poured"], answer: 3,
    explanation: "The villagers are \"eager\" after three days inside, so a word of energetic movement is needed; \"poured\" captures a crowd rushing out. \"Retreated,\" \"shrank,\" and \"hesitated\" all suggest reluctance, which contradicts \"eager.\""
  },
  {
    id: 't1-rw1-03', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "In the workshops of Renaissance Italy, apprentices began as teenagers grinding pigments and sweeping floors. They were rarely allowed to ______ their masters' methods; instead, they spent years faithfully imitating them before developing individual styles.",
    prompt: WIC,
    choices: ["challenge", "transcribe", "admire", "inherit"], answer: 0,
    explanation: "\"Instead\" signals a contrast with faithful imitation, so the blank must name the opposite of imitating: \"challenge.\" \"Admire\" is not contrasted by imitating, and \"transcribe\" and \"inherit\" do not set up the contrast."
  },
  {
    id: 't1-rw1-04', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'medium',
    passage: "Historians of labor often concentrate on strikes, but Dr. Lena Ruiz argues that this emphasis distorts the record. In her study of cotton mills in the early twentieth century, she found that workers more often resisted poor conditions through quieter means, such as slowing their pace or leaving together for rival mills. Strikes, being dramatic and well documented, simply left more evidence behind.",
    prompt: "Which choice best states the main purpose of the text?",
    choices: [
      "To argue that strikes were ineffective as a means of improving conditions",
      "To describe the daily routines of workers in early twentieth-century mills",
      "To present a historian's argument that a common focus in labor history gives an incomplete picture",
      "To compare working conditions in cotton mills with those in other industries"
    ], answer: 2,
    explanation: "The text introduces a common focus (strikes) and then reports Ruiz's claim that it distorts the record because quieter forms of resistance were more common. Choice A overstates: nothing says strikes were ineffective. Choices B and D describe topics the text does not develop."
  },
  {
    id: 't1-rw1-05', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'medium',
    passage: "Text 1\nUrban planner Kwame Adjei contends that cities should replace surface parking lots near rail stations with apartment buildings. Because the land is already owned, already served by transit, and already paved, he argues, building there is faster and cheaper than any other way of adding homes.\n\nText 2\nCivil engineer Ines Marchetti agrees that housing near stations is valuable but cautions that removing parking can backfire. In the three commuter towns she studied, riders who lost their parking spaces often switched to driving the whole way into the city, and station ridership fell.",
    prompt: "Based on the texts, how would Marchetti (Text 2) most likely respond to Adjei's proposal in Text 1?",
    choices: [
      "She would reject the proposal because she does not believe housing near stations is worthwhile.",
      "She would support the goal but warn that eliminating parking without other measures might reduce the transit ridership the plan depends on.",
      "She would argue that building on station parking lots is more expensive than Adjei claims.",
      "She would recommend building more parking lots near stations instead of apartments."
    ], answer: 1,
    explanation: "Marchetti says housing near stations is valuable, so she accepts the goal, but her findings show that removing parking lowered ridership. Choice A contradicts her agreement, and choices C and D claim things neither text supports."
  },
  {
    id: 't1-rw1-06', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'hard',
    passage: "For decades, linguists assumed that creole languages, which arise when speakers of different languages must communicate with one another, were simplified, makeshift versions of their source languages. Recent research has shown that assumption to be ______: creoles possess grammatical systems as intricate and regular as those of any other language.",
    prompt: WIC,
    choices: ["defensible", "unremarkable", "unavoidable", "untenable"], answer: 3,
    explanation: "The colon introduces evidence that creoles are not simple, so the earlier assumption cannot be maintained: \"untenable.\" \"Defensible\" means the opposite. \"Unremarkable\" and \"unavoidable\" do not describe an assumption refuted by evidence."
  },
  {
    id: 't1-rw1-07', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'hard',
    passage: "The following text is from an original poem.\n\nThe ferry leaves at six, as it has always done, and the gulls, who keep no schedule, rise ahead of it like a rumor of weather. I stand on the dock's wet planks with a bag too small for what I'm leaving, counting the pilings as though the number might be a kind of ticket.",
    prompt: "Which choice best describes the function of the second sentence in the text as a whole?",
    choices: [
      "It reveals the speaker's unease by showing an attempt to find comfort in an arbitrary task.",
      "It contrasts the ferry's punctuality with the unpredictability of the gulls.",
      "It introduces a character who is seeing the speaker off at the dock.",
      "It explains the practical reason the speaker has chosen to leave."
    ], answer: 0,
    explanation: "The speaker's too-small bag and counting of pilings \"as though\" the number were a ticket show nervous, almost superstitious comfort-seeking. The ferry and gulls contrast appears in the first sentence (B), and the sentence names no other character (C) or reason for leaving (D)."
  },

  // ---------- Information and Ideas ----------
  {
    id: 't1-rw1-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "Sea otters eat large numbers of sea urchins, and sea urchins in turn graze on kelp. In regions where otters were hunted nearly to extinction, urchin populations surged and the kelp forests were stripped bare. When otters were later reintroduced, urchin numbers fell and the kelp recovered, which is why ecologists consider the otter a keystone species.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Sea urchins are the most important species in kelp forests.",
      "Hunting of sea otters ended once kelp forests had collapsed.",
      "Sea otters help sustain kelp forests by eating the urchins that would otherwise destroy them.",
      "Kelp forests can grow only in regions where sea otters live."
    ], answer: 2,
    explanation: "The text traces how otters limit urchins and thereby protect kelp. Choice A reverses the importance of the species, B adds a claim about when hunting ended, and D overgeneralizes."
  },
  {
    id: 't1-rw1-09', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'easy',
    passage: "Astronomer Dilip Rao measured the rotation periods of four asteroids and proposed that, among small asteroids, the larger the asteroid, the more slowly it rotates.",
    figure: {
      kind: 'table', title: 'Asteroid size and rotation period',
      headers: ['Asteroid', 'Diameter (km)', 'Rotation period (hours)'],
      rows: [['A-12', '5', '2.4'], ['B-31', '18', '5.0'], ['C-47', '40', '9.6'], ['D-58', '90', '16.2']]
    },
    prompt: "Which choice most effectively uses data from the table to support Rao's proposal?",
    choices: [
      "The smallest asteroid has the longest rotation period.",
      "Rotation period increases with diameter, from 2.4 hours for the 5 km asteroid to 16.2 hours for the 90 km asteroid.",
      "Three of the four asteroids rotate in fewer than 10 hours.",
      "All four asteroids have a rotation period of at least 2 hours."
    ], answer: 1,
    explanation: "Rao's proposal links larger size to slower rotation, and choice B shows periods lengthening as diameter grows. Choice A is false. Choices C and D are true but say nothing about the relationship between size and rotation."
  },
  {
    id: 't1-rw1-10', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'medium',
    passage: "Many people picture Renaissance masterpieces as the work of a single genius, but art historian Dara Whitfield notes that most large paintings of the period came out of workshops. A master typically designed the composition and painted the faces, while assistants ground pigments, prepared panels, and filled in drapery and backgrounds. Whitfield suggests that attributing a painting to one name is better read as a sign of the workshop's reputation than as a claim of sole authorship.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Attributing Renaissance paintings to individual artists oversimplifies how the works were actually produced in collaborative workshops.",
      "Assistants in Renaissance workshops were generally more skilled than the masters they served.",
      "Most Renaissance paintings were painted entirely by assistants, with masters only approving the results.",
      "Preparing pigments and panels was the most demanding part of making a Renaissance painting."
    ], answer: 0,
    explanation: "Whitfield argues that single-name attributions hide the collaborative workshop process. Choice C contradicts the text, which says the master often painted the faces, and B and D introduce claims about skill and difficulty that the text never makes."
  },
  {
    id: 't1-rw1-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'medium',
    passage: "Urban planner Rosa Delgado hypothesizes that adding protected bike lanes increases the share of residents who commute to work by bicycle. She gathered data from four neighborhoods, each with a different length of protected bike lanes.",
    figure: {
      kind: 'bar', title: 'Residents commuting by bicycle', xLabel: 'Neighborhood (km of protected bike lanes)', yLabel: 'Percent of residents',
      points: [{ x: 'Harbor (0 km)', y: 4 }, { x: 'Eastgate (2 km)', y: 9 }, { x: 'Millbrook (5 km)', y: 15 }, { x: 'Ridgeview (8 km)', y: 22 }]
    },
    prompt: "Which choice most effectively uses data from the graph to support Delgado's hypothesis?",
    choices: [
      "Ridgeview has the highest share of bicycle commuters, at 22%.",
      "No neighborhood has more than 25% of its residents commuting by bicycle.",
      "Eastgate and Millbrook have bicycle commuting shares of 9% and 15%, respectively.",
      "The share of residents biking to work rises with lane length, from 4% where there are no protected lanes to 22% where there are 8 km."
    ], answer: 3,
    explanation: "Delgado's hypothesis connects lane length to bicycle commuting, and only choice D reports both variables and shows the share rising as lanes lengthen. Choices A, B, and C cite accurate figures but do not link them to the length of the lanes."
  },
  {
    id: 't1-rw1-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Textual)', difficulty: 'medium',
    passage: "Historian Ruth Abernathy argues that the nineteenth-century movement for shorter workdays was motivated as much by workers' desire for time to educate themselves as by concerns about their health.",
    prompt: "Which finding, if true, would most directly support Abernathy's argument?",
    choices: [
      "Many petitions for shorter hours cited exhaustion and illness as workers' main complaints.",
      "Employers who shortened the workday generally saw their factories' output remain steady.",
      "Workers' petitions from the period frequently asked for evening hours free for study and lectures.",
      "Newspapers of the period ran many articles about factory safety."
    ], answer: 2,
    explanation: "Abernathy claims that education was a motive comparable to health. Petitions asking for free evenings for study provide direct evidence of the educational motive. Choice A supports only the health motive, and B and D do not address workers' motives for education."
  },
  {
    id: 't1-rw1-13', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "In a study of a town where two regional dialects meet, linguist Hana Vesely found that speakers shifted their pronunciation noticeably depending on which dialect their listener used, yet they consistently used the same words, such as their term for a sidewalk, regardless of who was listening. Vesely's findings suggest that, for these speakers, ______",
    prompt: INF,
    choices: [
      "vocabulary adjusts to a listener more readily than pronunciation does.",
      "pronunciation adjusts to a listener more readily than vocabulary does.",
      "neither pronunciation nor vocabulary is affected by who is listening.",
      "listeners notice differences in vocabulary more than differences in pronunciation."
    ], answer: 1,
    explanation: "Pronunciation changed with the listener while word choice stayed constant, so pronunciation is the more adaptable feature. Choice A reverses this, C ignores the pronunciation shifts, and D concerns listeners' perceptions, which the study did not measure."
  },
  {
    id: 't1-rw1-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Ecologist Mara Ilunga and her colleagues surveyed two coral reefs that were similar in depth and in the coral species growing on them during a marine heat wave. One reef lies beside a channel that regularly flushes cooler deep water over it; that reef lost 12% of its coral to bleaching. The other reef, which has no such channel, lost 47%. Given the similarities between the reefs, the team's results suggest that ______",
    prompt: INF,
    choices: [
      "the regular flow of cooler water over the first reef likely reduced the heat stress that causes bleaching.",
      "reefs with a greater variety of coral species are less likely to bleach.",
      "marine heat waves last for a shorter time near channels of deep water.",
      "bleaching is caused mainly by the depth at which coral grows."
    ], answer: 0,
    explanation: "Depth and species were similar, so the main difference left is the cooling channel, making choice A the best-supported inference. Choices B and D contradict the stated similarities, and C introduces a claim about heat-wave duration the survey did not examine."
  },

  // ---------- Standard English Conventions ----------
  {
    id: 't1-rw1-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Before leaving for the hike, Maya checked her pack one last time. She had packed three essential items ______ a map, a flashlight, and a water bottle.",
    prompt: STD,
    choices: ["items,", "items;", "items", "items:"], answer: 3,
    explanation: "A colon can follow a complete sentence to introduce a list. A comma or semicolon would be incorrect, and with no punctuation the list is not properly introduced."
  },
  {
    id: 't1-rw1-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "The harbor district was once the center of the city's shipping industry ______ today it is better known for its restaurants, galleries, and weekend markets.",
    prompt: STD,
    choices: ["industry, today it is", "industry today it is", "industry, but today it is", "industry but, today it is"], answer: 2,
    explanation: "Two independent clauses joined by \"but\" need a comma before the conjunction. Choice A is a comma splice, B is a run-on, and D places the comma in the wrong spot."
  },
  {
    id: 't1-rw1-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'easy',
    passage: "The collection of meteorites donated to the university's observatory ______ displayed in the lobby, where visitors can examine fragments from three continents.",
    prompt: STD,
    choices: ["is", "are", "were", "have been"], answer: 0,
    explanation: "The subject is the singular \"collection,\" not \"meteorites,\" so the singular verb \"is\" is required. The other choices are plural."
  },
  {
    id: 't1-rw1-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "Renaissance painters usually mixed their own pigments from minerals, plants, and even insects ______ a brilliant blue made from ground lapis lazuli was among the costliest materials in any workshop.",
    prompt: STD,
    choices: ["insects, a brilliant blue", "insects; a brilliant blue", "insects a brilliant blue", "insects, however a brilliant blue"], answer: 1,
    explanation: "Two independent clauses can be joined by a semicolon. Choice A is a comma splice, C is a run-on, and D joins the clauses with only a comma and the adverb \"however,\" which is also a splice."
  },
  {
    id: 't1-rw1-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "Imani had not slept, so she left the apartment before sunrise. Walking along the harbor at dawn, ______",
    prompt: STD,
    choices: [
      "the fishing boats appeared to Imani to be rocking gently at their moorings.",
      "the rocking of the fishing boats at their moorings caught Imani's eye.",
      "Imani's attention was drawn to the fishing boats rocking gently at their moorings.",
      "Imani watched the fishing boats rocking gently at their moorings."
    ], answer: 3,
    explanation: "The opening modifier \"Walking along the harbor\" must be followed by the person who is walking, so the subject must be \"Imani.\" In A and B the boats and the rocking seem to be walking, and in C the subject is \"attention.\""
  },
  {
    id: 't1-rw1-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'hard',
    passage: "The first edition of the great dictionary, which volunteers helped to compile over seven decades by mailing in millions of handwritten slips from across the country ______ remains a landmark of English lexicography.",
    prompt: STD,
    choices: ["country;", "country:", "country,", "country"], answer: 2,
    explanation: "The nonessential clause beginning \"which volunteers helped\" was opened with a comma after \"dictionary,\" so it must close with a matching comma before the verb \"remains.\" Any other mark, or none, leaves the interruption unpaired or separates subject and verb incorrectly."
  },
  {
    id: 't1-rw1-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "The telescope team has not yet published its full analysis. Among the discoveries it has reported ______ evidence that the star's brightness dips at regular intervals, as though something were passing in front of it.",
    prompt: STD,
    choices: ["are", "is", "were", "have been"], answer: 1,
    explanation: "In this inverted sentence the subject, \"evidence,\" follows the verb and is singular, so \"is\" is correct. The plural noun \"discoveries\" in the introductory phrase tempts the plural verbs in A, C, and D."
  },

  // ---------- Expression of Ideas ----------
  {
    id: 't1-rw1-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "Mercury orbits closer to the Sun than any other planet in the solar system. ______ Venus, not Mercury, is the hottest planet, because its thick atmosphere of carbon dioxide traps heat.",
    prompt: TRANS,
    choices: ["Nevertheless,", "For example,", "Similarly,", "Therefore,"], answer: 0,
    explanation: "The second sentence runs against what the first leads us to expect (the closest planet is the hottest), so a contrast transition is needed. The other choices signal an example, a similarity, or a result."
  },
  {
    id: 't1-rw1-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'easy',
    passage: "While researching a topic, a student has taken the following notes:\n• In the early 1800s, factory workers commonly worked twelve to sixteen hours a day.\n• Labor unions organized strikes and parades to demand shorter hours.\n• Many workers wanted time for family, rest, and education.\n• During the twentieth century, the eight-hour workday became standard in many countries.",
    prompt: "The student wants to emphasize how the length of the typical workday changed over time. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Labor unions organized strikes and parades to demand shorter hours.",
      "Many workers wanted time for family, rest, and education.",
      "Unions and workers hoped for time for family, rest, and education.",
      "Factory workers who commonly worked twelve to sixteen hours a day in the early 1800s saw the eight-hour workday become standard in many countries during the twentieth century."
    ], answer: 3,
    explanation: "Only choice D places the early and later workday lengths side by side, showing the change over time. Choices A, B, and C focus on how or why workers sought change rather than on the change itself."
  },
  {
    id: 't1-rw1-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "Ultramarine, a deep blue pigment made from ground lapis lazuli, was among the most expensive materials a Renaissance painter could buy. ______ patrons' contracts often specified exactly how much of it the artist could use, and where.",
    prompt: TRANS,
    choices: ["In contrast,", "Likewise,", "Consequently,", "Regardless,"], answer: 2,
    explanation: "The high cost of ultramarine explains why contracts limited its use, so a cause-and-effect transition fits. \"In contrast,\" \"Likewise,\" and \"Regardless,\" do not express that relationship."
  },
  {
    id: 't1-rw1-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'hard',
    passage: "Many commuters assume that adding lanes to a congested highway will shorten their trips. ______ studies of several metropolitan areas show that new lanes tend to fill with additional drivers within a few years, leaving travel times little improved.",
    prompt: TRANS,
    choices: ["In practice,", "In addition,", "Accordingly,", "Likewise,"], answer: 0,
    explanation: "The first sentence states what people assume and the second reports what actually happens, so \"In practice\" marks the shift from expectation to reality. \"In addition\" and \"Likewise\" add or equate ideas, and \"Accordingly\" implies the study results follow from the assumption."
  },
  {
    id: 't1-rw1-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n• Kalmish is a language spoken by fewer than 2,000 people in northern mountain valleys.\n• Linguist Petra Holm recorded about 300 hours of Kalmish speech.\n• Kalmish has 14 verb endings that show whether the speaker personally witnessed an event.\n• Marking how a speaker knows something is rare among European languages.\n• Holm's recordings are now stored in a public archive.",
    prompt: "The student wants to explain a grammatical feature that makes Kalmish notable to linguists. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Linguist Petra Holm recorded about 300 hours of Kalmish speech, which is now stored in a public archive.",
      "Kalmish verbs have endings that show whether the speaker personally witnessed an event, a feature that is rare among European languages.",
      "Kalmish is spoken by fewer than 2,000 people in mountain valleys, where Holm recorded 300 hours of speech.",
      "Kalmish has 14 verb endings, which is a large number for a language spoken by so few people."
    ], answer: 1,
    explanation: "Choice B names the grammatical feature, explains what it does, and says why it stands out. Choices A and C describe where and how the language was documented, and D gives the number of endings without saying what they do or why that is notable."
  },
  {
    id: 't1-rw1-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n• In 2019, the city of Valdora closed twelve downtown streets to cars.\n• By 2022, pedestrian counts on the closed streets were 40% higher than in 2019.\n• Retail sales on the closed streets rose 8%, compared with a 3% rise citywide.\n• Car traffic on side streets near the closed streets rose 5%.",
    prompt: "The student wants to acknowledge both a benefit and a drawback of the street closures. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "By 2022, pedestrian counts on the twelve streets Valdora closed to cars in 2019 were 40% higher.",
      "Retail sales on the closed streets rose 8% while citywide sales rose 3%, making the closures a clear success.",
      "Car traffic on side streets near the closed streets rose 5%, a result suggesting that the closures should not have been made.",
      "Although pedestrian counts on the twelve streets Valdora closed to cars in 2019 were 40% higher by 2022, car traffic on nearby side streets rose 5%."
    ], answer: 3,
    explanation: "Choice D pairs a benefit (more pedestrians) with a drawback (more traffic on nearby streets). Choices A and B mention only benefits, and C mentions only the drawback and adds an unsupported conclusion."
  },
] satisfies Question[]
