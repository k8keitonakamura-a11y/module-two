import type { Question } from '../../types'

const WIC = 'Which choice completes the text with the most logical and precise word or phrase?'
const STD = 'Which choice completes the text so that it conforms to the conventions of Standard English?'
const TRANS = 'Which choice completes the text with the most logical transition?'
const INF = 'Which choice most logically completes the text?'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 's4-rw2h-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Psychologists distinguish between recognition, in which a person identifies something encountered before, and recall, in which the person must ______ the information with no cue to help. Most people find recall much harder than recognition.",
    prompt: WIC,
    choices: ["discard", "identify", "delay", "retrieve"], answer: 3,
    explanation: "Recall means bringing stored information back without a cue, so \"retrieve\" fits. \"Identify\" describes recognition, the process the sentence contrasts with recall, while \"discard\" and \"delay\" do not describe recalling information."
  },
  {
    id: 's4-rw2h-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "A well-designed concert poster uses type of several sizes. The band's name is set in very large letters so that it is ______ at a glance, while smaller lines give the date and venue to those who stop to read.",
    prompt: WIC,
    choices: ["prominent", "hidden", "uncertain", "identical"], answer: 0,
    explanation: "Very large letters make the name stand out immediately, so \"prominent\" is correct. \"Hidden\" is the opposite of the effect large type creates, and \"uncertain\" and \"identical\" make no sense in describing how visible the name is."
  },
  {
    id: 's4-rw2h-03', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "In 1851, the physician Edmund Harrowgate argued that the fever wards of Calder Infirmary were ______ the very disease they were meant to treat: because patients lay crowded together with almost no ventilation, the wards hastened the illness's spread rather than containing it.",
    prompt: WIC,
    choices: ["disguising", "aggravating", "documenting", "outlasting"], answer: 1,
    explanation: "The wards \"hastened\" the spread of the disease, so they were making it worse: \"aggravating.\" \"Disguising\" and \"documenting\" do not describe an effect on the disease's spread, and \"outlasting\" does not fit a claim about hastening it."
  },
  {
    id: 's4-rw2h-04', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'hard',
    passage: "The following text is adapted from a short story.\n\nWhenever Tobias described his plan to convert the barn into a studio, Ilse's replies were so ______ that he could never tell whether she approved. \"Perhaps,\" she would say, or \"If you think it wise,\" and then she would turn back to her washing-up.",
    prompt: WIC,
    choices: ["emphatic", "equivocal", "dismissive", "forthright"], answer: 1,
    explanation: "Tobias cannot tell whether Ilse approves because her replies (\"Perhaps,\" \"If you think it wise\") commit to nothing, which is what \"equivocal\" means. \"Dismissive\" is tempting but would make her view clear to him, and \"emphatic\" and \"forthright\" describe the opposite of her hedged answers."
  },
  {
    id: 's4-rw2h-05', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'hard',
    passage: "Historians often credit physician Aurelio Venn's 1868 quarantine ordinance with ending the cholera outbreaks that plagued the port city of Sarnow. Yet municipal records show that cases had already begun to fall two years earlier, soon after the city completed a covered sewer. Venn's ordinance may therefore have been less a cure than a matter of timing, though by keeping infected ships from docking it probably did speed the decline.",
    prompt: "Which choice best describes the overall structure of the text?",
    choices: [
      "It outlines a medical theory and then lists the evidence that supports it.",
      "It describes a popular belief, rejects it entirely, and proposes a replacement.",
      "It presents a common attribution, introduces evidence that complicates it, and then offers a qualified reassessment.",
      "It compares two historians' interpretations of the same ordinance and declares one of them correct."
    ], answer: 2,
    explanation: "The text begins with a common credit to Venn, adds records showing the decline started earlier, and ends by granting that the ordinance probably helped somewhat. Choice B is wrong because the ordinance is not rejected entirely, and choices A and D describe structures (a theory with support, a comparison of two historians) that the text lacks."
  },
  {
    id: 's4-rw2h-06', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'hard',
    passage: "The following text is adapted from a short story.\n\nMarit had always believed that the argument about the boat would end when their father's will was read. It did not. Her brother Anselm folded the paper into a neat square, set it beside his plate, and said, in the mild voice he saved for the worst news, that he would sell his half by spring. Across the table Marit laughed once, sharply, as though he had told a poor joke, and then, seeing his face, stopped.",
    prompt: "Which choice best describes the function of the last sentence in the text?",
    choices: [
      "It reveals that Marit finds her brother's announcement genuinely amusing.",
      "It shows Marit changing her mind about who should keep the boat.",
      "It suggests that Anselm is unaware of how his sister is reacting.",
      "It shows Marit's initial disbelief giving way to the recognition that Anselm is serious."
    ], answer: 3,
    explanation: "Marit laughs as if Anselm were joking, but when she sees his face she stops, which shows her realizing he means it. Choice A takes the laugh at face value, B attributes to her a change of mind about the boat that the text never mentions, and C is contradicted by the fact that she stops because she sees his face."
  },
  {
    id: 's4-rw2h-07', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'hard',
    passage: "Text 1\nPsychologist Nadia Folkestad argues that the \"testing effect,\" the finding that people retain material better after trying to retrieve it than after rereading it, arises because each act of retrieval strengthens the memory itself.\n\nText 2\nCognitive scientist Owen Baptiste proposes that retrieval practice works chiefly because it shows learners which items they have not yet mastered, so that they restudy those items more effectively. In his experiments, the benefit of testing shrank substantially when participants were not given a chance to restudy afterward.",
    prompt: "Based on the texts, how would Baptiste (Text 2) most likely respond to Folkestad's explanation in Text 1?",
    choices: [
      "He would argue that retrieval alone cannot fully account for the benefit, since the benefit depends on what learners do after testing.",
      "He would argue that rereading is just as effective as retrieval for long-term retention.",
      "He would agree that retrieval strengthens memory and add that restudying is therefore unnecessary.",
      "He would deny that testing improves retention at all."
    ], answer: 0,
    explanation: "Baptiste finds that the testing benefit shrinks without restudy, which suggests that strengthening through retrieval alone is not the whole story. Choice C reverses his finding, B contradicts his claim that retrieval helps, and D goes further than his view, since he accepts that testing improves retention and disputes only the reason."
  },

  // ---------- Information and Ideas ----------
  {
    id: 's4-rw2h-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'medium',
    passage: "Typographers have long debated whether serif or sans-serif typefaces are easier to read at length. Designer Corinna Valtieri reviewed the experiments on the question and found that their results conflicted from one study to the next. What mattered consistently was not the style of the letterforms but factors such as line spacing, line length, and the reader's familiarity with the typeface. Readers, she concluded, tend to find easiest whatever they have seen most often.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Reading ease depends less on whether a typeface has serifs than on layout factors and the reader's familiarity.",
      "Sans-serif typefaces are easier to read than serif typefaces when text runs for many pages.",
      "Experiments on typeface readability are too unreliable to be worth conducting.",
      "Familiarity is the only factor that affects how easily a typeface can be read."
    ], answer: 0,
    explanation: "Valtieri found that serif versus sans-serif did not matter consistently, while spacing, line length, and familiarity did. Choice D overstates by saying familiarity is the \"only\" factor, and B and C make claims (about sans-serif superiority and the worth of experiments) that the text does not support."
  },
  {
    id: 's4-rw2h-09', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'hard',
    passage: "Accounts of nineteenth-century public health often cast the sanitary reformer as a lone visionary battling a hostile establishment. Historian Corvin Aldersey complicates this picture. Studying the letters of Dr. Philippa Strand, who campaigned for clean water in the city of Merrow, he finds that her proposals were adopted only after tradesmen's guilds, whose businesses depended on clean water, lent them their backing. Aldersey does not question Strand's expertise; he argues instead that her ideas succeeded because they aligned with interests already organized to act on them.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Strand's medical expertise was less impressive than later accounts have suggested.",
      "The tradesmen's guilds of Merrow opposed Strand's proposals until she gained official support.",
      "Strand fits the familiar image of a lone visionary who triumphed over a hostile establishment.",
      "Aldersey contends that Strand's reforms prevailed less through her solitary expertise than through the support of groups with a stake in the outcome."
    ], answer: 3,
    explanation: "The text says the proposals were adopted only after the guilds, who had a stake in clean water, backed them, and that this alignment of interests explains their success. Choice A contradicts the statement that Aldersey does not question her expertise, B reverses the order of events, and C is the view Aldersey is complicating."
  },
  {
    id: 's4-rw2h-10', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'medium',
    passage: "Psychologist Elan Moritz hypothesized that sleeping during the hours after learning improves memory more than staying awake for the same period. In his study, participants memorized 40 word pairs and were then tested after different conditions.",
    figure: {
      kind: 'table', title: 'Word pairs recalled (out of 40)',
      headers: ['Condition', 'Time before test', 'Mean pairs recalled'],
      rows: [['Slept after learning', '12 hours', '31'], ['Stayed awake after learning', '12 hours', '24'], ['No delay', '0 hours', '37']]
    },
    prompt: "Which choice most effectively uses data from the table to support Moritz's hypothesis?",
    choices: [
      "After the same 12-hour interval, participants who slept recalled a mean of 31 pairs, compared with 24 for those who stayed awake.",
      "Participants tested with no delay recalled a mean of 37 of the 40 pairs.",
      "In both of the 12-hour conditions, participants recalled fewer than 40 pairs on average.",
      "Participants who stayed awake for 12 hours recalled a mean of 24 pairs."
    ], answer: 0,
    explanation: "The hypothesis compares sleeping with staying awake over the same period, and choice A gives that comparison with both values. Choice D reports only the awake group, B concerns the no-delay group, and C is true but says nothing about the difference between sleeping and staying awake."
  },
  {
    id: 's4-rw2h-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'hard',
    passage: "Physician Teodor Brandvold hypothesized that the handwashing rule introduced at Lindquist Maternity Hospital in January 1850 caused a sharp drop in deaths among mothers, and that the drop was not merely the continuation of a gradual earlier decline.",
    figure: {
      kind: 'line', title: 'Maternal deaths at Lindquist Maternity Hospital', xLabel: 'Year', yLabel: 'Deaths per 1,000 births',
      points: [{ x: '1846', y: 98 }, { x: '1847', y: 101 }, { x: '1848', y: 96 }, { x: '1849', y: 94 }, { x: '1850', y: 31 }, { x: '1851', y: 28 }, { x: '1852', y: 30 }]
    },
    prompt: "Which choice most effectively uses data from the graph to support Brandvold's hypothesis?",
    choices: [
      "Deaths declined slightly from 101 per 1,000 births in 1847 to 94 per 1,000 in 1849.",
      "Deaths per 1,000 births were lower in 1851, at 28, than in any other year shown.",
      "Deaths stayed between 94 and 101 per 1,000 births from 1846 through 1849 and then fell to 31 per 1,000 in 1850, the year the rule began.",
      "Deaths fell from 98 per 1,000 births in 1846 to 30 per 1,000 in 1852."
    ], answer: 2,
    explanation: "Brandvold's hypothesis has two parts, an abrupt drop after the rule and no earlier downward trend, and choice C supplies both: a flat range through 1849 and a fall in 1850. Choice D spans the whole period without showing when the drop occurred, B notes the lowest year without tying it to the rule, and A describes the slight earlier decline that would weaken the hypothesis."
  },
  {
    id: 's4-rw2h-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Textual)', difficulty: 'hard',
    passage: "Type designer Ilsabet Rooke claims that what keeps a typeface legible on highway signs at speed is not the width of its letters but the openness of their counters, the enclosed or partly enclosed spaces inside letters such as \"e\" and \"a.\" Wide letters with tiny counters, she argues, blur into dark shapes as a driver approaches.",
    prompt: "Which finding, if true, would most directly support Rooke's claim?",
    choices: [
      "Drivers identified signs set in a wide typeface from farther away than signs set in a narrow typeface.",
      "Drivers identified signs set in a typeface with large counters from farther away than signs set in a typeface of the same width with small counters.",
      "Drivers said they preferred the appearance of a typeface with large counters to that of a typeface with small counters.",
      "Signs on highways generally use larger letters than signs on city streets."
    ], answer: 1,
    explanation: "To show that counters rather than width drive legibility, the comparison must hold width constant and vary counter size, which is what choice B does. Choice A supports the role of width, the very factor Rooke downplays, while C reports preference rather than legibility and D is unrelated to counters."
  },
  {
    id: 's4-rw2h-13', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Research on the misinformation effect shows that a witness who is asked a leading question about an event, such as how fast two cars were going when they \"smashed\" into each other, later tends to report details consistent with the question's wording, even details that never occurred. Cognitive scientist Reva Lindahl's team found that this distortion was much weaker when participants were warned beforehand that some questions might contain inaccurate assumptions. This result suggests that the misinformation effect arises in part because people ______",
    prompt: INF,
    choices: [
      "have poor memories for every event they witness",
      "cannot be influenced by any warning once a question has been asked",
      "ordinarily accept the assumptions built into a question without checking them against what they remember",
      "forget the original event more quickly when they are questioned about it at all"
    ], answer: 2,
    explanation: "A warning to watch for inaccurate assumptions reduced the distortion, which implies that without the warning people take a question's assumptions at face value. Choice B is contradicted by the warning's success, and A and D go beyond the evidence by making claims about memory for all events or about the rate of forgetting."
  },
  {
    id: 's4-rw2h-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "In 1893, Dr. Odalys Penhallow noted that diphtheria cases in the mining town of Kestrel Gap clustered not around the town well, as the prevailing water theory predicted, but around the schoolhouse and the families whose children attended it. Adults with no contact with schoolchildren were rarely affected. Penhallow concluded that the water theory could not explain this outbreak, since contaminated water drawn by the whole town would be expected to produce cases ______",
    prompt: INF,
    choices: [
      "chiefly in the households nearest the schoolhouse",
      "in households throughout the town, whether or not their children attended the school",
      "only among adults who had no contact with children",
      "mainly among residents who avoided the well"
    ], answer: 1,
    explanation: "If the whole town drank the same contaminated water, illness should have appeared across households regardless of any link to the school, which is not what Penhallow saw. Choices A and C describe the pattern she actually observed or something unrelated to the water theory, and D would not follow from a contaminated well."
  },

  // ---------- Standard English Conventions ----------
  {
    id: 's4-rw2h-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Typographers use the word \"leading\" for a single ______ vertical space between lines of text.",
    prompt: STD,
    choices: ["thing the", "thing; the", "thing and the", "thing: the"], answer: 3,
    explanation: "A colon correctly follows the complete clause to introduce the explanation of what \"leading\" means. A semicolon would have to join two independent clauses, and omitting punctuation or adding \"and\" leaves the explanation attached incorrectly."
  },
  {
    id: 's4-rw2h-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "Dr. Mourne's report on the town's drinking water\u2014which ran to nearly four hundred ______ was read by almost no one on the council.",
    prompt: STD,
    choices: ["pages,", "pages;", "pages:", "pages\u2014"], answer: 3,
    explanation: "The interrupting phrase begins with a dash, so it must end with a matching dash. A comma, semicolon, or colon would leave the interruption unevenly marked."
  },
  {
    id: 's4-rw2h-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "The following text is adapted from a short story.\n\nMaren had already packed the good ______, Lars had not yet agreed to sell the cottage.",
    prompt: STD,
    choices: ["china; however,", "china, however,", "china; however", "china however,"], answer: 0,
    explanation: "A conjunctive adverb joining two independent clauses takes a semicolon before it and a comma after it. Choice B is a comma splice, and C and D omit one of the required marks."
  },
  {
    id: 's4-rw2h-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'hard',
    passage: "The museum's exhibit is divided into three rooms. The first covers woodblock printing, in which artisans carved plates from cherry ______ movable type, in which founders cast individual metal letters; and the third covers the digital typeface, in which designers draw outlines on screen.",
    prompt: STD,
    choices: ["wood, the second covers", "wood and the second covers", "wood: the second covers", "wood; the second covers"], answer: 3,
    explanation: "The three items in this series already contain commas, so semicolons are needed to separate them clearly, and the later \"; and the third\" confirms the pattern. A comma would blur the boundary between items, \"and\" without a semicolon runs two clauses together, and a colon does not introduce an explanation here."
  },
  {
    id: 's4-rw2h-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "The following text is adapted from a short story.\n\nNeither Maren nor her brother ______ willing to yield the argument about the cottage, so the lawyer's letter sat unopened on the hall table for a week.",
    prompt: STD,
    choices: ["were", "are", "was", "have been"], answer: 2,
    explanation: "With \"neither...nor,\" the verb agrees with the subject closest to it, \"brother,\" which is singular, and the past-tense context calls for \"was.\" \"Were\" is tempting because two people are mentioned, but it does not agree with the nearer subject."
  },
  {
    id: 's4-rw2h-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "By the time physician Alma Revsbech published her findings in 1904, the disease that she ______ for two decades had already begun to retreat from the region.",
    prompt: STD,
    choices: ["studies", "was studying", "had been studying", "has studied"], answer: 2,
    explanation: "The studying began and continued up to an earlier point in the past (1904), so the past perfect progressive \"had been studying\" is needed. \"Was studying\" does not suit the duration \"for two decades\" before a past reference point, and the present forms do not fit a past context."
  },
  {
    id: 's4-rw2h-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "Each of the typefaces in the foundry's collection, along with its italic and bold variants and the several sets of numerals designed to accompany it, ______ licensed separately.",
    prompt: STD,
    choices: ["are", "is", "have been", "were"], answer: 1,
    explanation: "The subject is the singular \"Each,\" and the phrase beginning \"along with\" is an interruption that does not change the number of the subject. Plural verbs like \"are,\" \"have been,\" and \"were\" wrongly agree with the nearby plural nouns."
  },

  // ---------- Expression of Ideas ----------
  {
    id: 's4-rw2h-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "Patients with severe amnesia often cannot recall what they did an hour earlier. ______ many of them can learn new physical skills, such as tracing a shape while looking in a mirror, and they improve with practice.",
    prompt: TRANS,
    choices: ["Therefore,", "For instance,", "Even so,", "Similarly,"], answer: 2,
    explanation: "The second sentence offers a surprising ability that stands against the first sentence's description of impaired recall, so a concessive transition such as \"Even so\" fits. \"Therefore\" and \"Similarly\" suggest a result or a likeness that the sentences do not show, and \"For instance\" would present the skills as an example of failing to recall."
  },
  {
    id: 's4-rw2h-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "During outbreaks of plague in the fourteenth and fifteenth centuries, ships arriving at Venice were held at anchor for forty days before their passengers were allowed to land. ______ the word \"quarantine\" comes from the Italian for \"forty days.\"",
    prompt: TRANS,
    choices: ["Consequently,", "However,", "Meanwhile,", "In contrast,"], answer: 0,
    explanation: "The forty-day waiting period led to the word's origin, so a transition showing result, \"Consequently,\" fits. \"However\" and \"In contrast\" signal opposition that does not exist, and \"Meanwhile\" suggests simultaneous events rather than a cause and its effect."
  },
  {
    id: 's4-rw2h-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'hard',
    passage: "Wide letter spacing can make a line of capital letters look more elegant and easier to read at small sizes. ______ the same spacing applied to lowercase text slows readers down, because it breaks up the familiar shapes of whole words.",
    prompt: TRANS,
    choices: ["Likewise,", "By contrast,", "In other words,", "Accordingly,"], answer: 1,
    explanation: "The first sentence says wide spacing helps capitals, and the second says it harms lowercase text, so the sentences are in opposition and \"By contrast\" is correct. \"Likewise\" and \"Accordingly\" imply agreement or consequence, and \"In other words\" would suggest a restatement."
  },
  {
    id: 's4-rw2h-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: "While researching a topic, a student has taken the following notes:\n\n• Corvo Sans is a typeface designed by Elin Corvo in 1958.\n• It was commissioned for the signs of a regional rail network.\n• Its letters are wide and open so they can be read at a glance from moving trains.\n• It was released for general use in 1974.\n• Today it appears on websites, packaging, and books.",
    prompt: "The student wants to explain the original purpose of the typeface to an audience unfamiliar with it. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Designed by Elin Corvo in 1958, Corvo Sans was released for general use in 1974.",
      "Commissioned for a regional rail network's signs, Corvo Sans was designed with wide, open letters that could be read at a glance from moving trains.",
      "Today Corvo Sans appears on websites, packaging, and books.",
      "Elin Corvo's wide, open letters have since been used on websites, packaging, and books."
    ], answer: 1,
    explanation: "The goal is the typeface's original purpose, and choice B states it: signs for a rail network, with letters made to be read from moving trains. Choices A, C, and D give dates, later uses, or a mix of the two without explaining what the typeface was originally for."
  },
  {
    id: 's4-rw2h-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: "While researching a topic, a student has taken the following notes:\n\n• Psychologist Joran Whitcombe tested a memory technique called the method of loci.\n• Participants tried to memorize a list of 30 words.\n• One group imagined walking through a familiar house and placing each word in a room.\n• A second group simply repeated the words to themselves.\n• The first group recalled a mean of 24 words, and the second group recalled a mean of 15.",
    prompt: "The student wants to emphasize how effective the technique was compared with simple repetition. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "In Whitcombe's study, participants who used the method of loci, placing each word in a room of an imagined familiar house, recalled a mean of 24 words, compared with 15 for those who simply repeated the words.",
      "Whitcombe's participants tried to memorize 30 words, with one group imagining a house and another group repeating the words.",
      "The method of loci involves imagining a familiar house and placing each word to be remembered in one of its rooms.",
      "Whitcombe's study compared two groups of participants and found a difference between them in the number of words recalled."
    ], answer: 0,
    explanation: "Only choice A pairs the technique with the specific recall results for both groups, which shows how effective it was relative to repetition. Choices B and C describe the method without results, and D mentions a difference but gives neither its size nor its direction."
  },
  {
    id: 's4-rw2h-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n\n• In the 1860s, Dr. Aldous Venable treated fever patients at Harrow Quay Hospital by bleeding and purging.\n• Bleeding and purging were standard treatments at the time.\n• Dr. Mirabel Okoye, at a neighboring hospital, emphasized fresh air, clean linen, and good nutrition.\n• Venable's ward recorded a death rate of 18 percent.\n• Okoye's ward recorded a death rate of 7 percent.\n• Okoye's approach became standard after 1870.",
    prompt: "The student wants to contrast the two physicians' treatment methods and their results. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Venable's ward recorded a death rate of 18 percent, while Okoye's ward recorded a death rate of 7 percent.",
      "Venable used bleeding and purging, and Okoye used fresh air, clean linen, and good nutrition.",
      "While Venable bled and purged fever patients and recorded an 18 percent death rate, Okoye emphasized fresh air, clean linen, and good nutrition, and her ward's rate was 7 percent.",
      "Okoye's approach, which became standard after 1870, differed from the bleeding and purging that were typical of the period."
    ], answer: 2,
    explanation: "The goal has two parts, methods and results, and only choice C contrasts both. Choice A gives results without methods, B gives methods without results, and D mentions the difference in approach and a later date but leaves out the results."
  },
] satisfies Question[]
