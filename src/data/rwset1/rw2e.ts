import type { Question } from '../../types'

const WIC = 'Which choice completes the text with the most logical and precise word or phrase?'
const STD = 'Which choice completes the text so that it conforms to the conventions of Standard English?'
const TRANS = 'Which choice completes the text with the most logical transition?'
const INF = 'Which choice most logically completes the text?'
const SYN = 'While researching a topic, a student has taken the following notes:'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 's1-rw2e-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "After the eruption, a thick layer of ash settled over the valley, ______ the crops so completely that farmers could see no trace of green.",
    prompt: WIC,
    choices: ["burying", "reviving", "dividing", "polishing"], answer: 0,
    explanation: "The farmers can see \"no trace of green,\" so the ash must have covered the crops; \"burying\" fits. \"Reviving\" would mean the crops were healthy and visible, and \"dividing\" and \"polishing\" do not describe what a layer of ash does."
  },
  {
    id: 's1-rw2e-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "The following text is from an original poem.\n\nAll night the rain tapped softly at the glass,\nand toward the dawn it eased, then ______ away;\nthe gutters ran a while, then ceased, and grass\nlay bright and bowed beneath the early gray.",
    prompt: WIC,
    choices: ["rushed", "flared", "bloomed", "faded"], answer: 3,
    explanation: "The rain \"eased\" and the gutters \"ceased\" to run, so the rain is dying down; \"faded away\" matches. \"Rushed\" and \"flared\" suggest growing intensity, which contradicts \"eased,\" and \"bloomed\" does not describe rain."
  },
  {
    id: 's1-rw2e-03', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "Critics noted that the composer's early piano pieces were ______ in style: they avoided elaborate ornament and relied on a single clear melody.",
    prompt: WIC,
    choices: ["ornate", "restrained", "chaotic", "theatrical"], answer: 1,
    explanation: "The colon introduces a description of the style: no elaborate ornament and one clear melody. That is \"restrained.\" \"Ornate\" is the opposite of avoiding ornament, and \"chaotic\" and \"theatrical\" conflict with a simple, clear melody."
  },
  {
    id: 's1-rw2e-04', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'hard',
    passage: "Linguist Elan Okoro finds the proposed origin of the word appealing but ______: the theory rests on a single undated manuscript, and no independent source corroborates it.",
    prompt: WIC,
    choices: ["erroneous", "derivative", "unfalsifiable", "tenuous"], answer: 3,
    explanation: "A theory resting on one undated manuscript with no corroboration is weakly supported, which is what \"tenuous\" means. \"Erroneous\" is too strong because nothing shows the theory is wrong, \"derivative\" is about borrowing ideas, and \"unfalsifiable\" is about whether a claim can be tested, not how thin the evidence is."
  },
  {
    id: 's1-rw2e-05', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'easy',
    passage: "Pumice is a volcanic rock so full of tiny gas bubbles that some pieces float on water. When a volcano erupts underwater, great rafts of pumice can drift across the ocean for years, carrying small organisms to distant shores.",
    prompt: "Which choice best states the main purpose of the text?",
    choices: [
      "To argue that pumice is the most common volcanic rock on Earth",
      "To describe how underwater eruptions are detected",
      "To compare pumice with other kinds of volcanic rock",
      "To explain how a lightweight volcanic rock can help carry living things across oceans"
    ], answer: 3,
    explanation: "The text explains why pumice floats and then shows that floating pumice can carry organisms to distant shores. Choices A, B, and C name topics (how common pumice is, how eruptions are detected, comparisons with other rocks) that the text never discusses."
  },
  {
    id: 's1-rw2e-06', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'medium',
    passage: "Many people assume that a language grows \"impure\" when it borrows words from others. Yet Japanese has taken in thousands of words from Chinese over fifteen centuries, and it remains unmistakably itself. Borrowing, in other words, is better understood as a sign of contact than of decline.",
    prompt: "Which choice best describes the function of the second sentence in the text?",
    choices: [
      "It restates the assumption introduced in the first sentence in more specific terms.",
      "It offers an example that challenges the assumption described in the first sentence.",
      "It presents a counterexample that the author goes on to dismiss as unrepresentative.",
      "It defines a technical term that is used in the third sentence."
    ], answer: 1,
    explanation: "The second sentence begins with \"Yet\" and gives Japanese as a language that borrowed heavily without being weakened, which undercuts the assumption in the first sentence. The author does not dismiss the example (C); the third sentence in fact builds on it."
  },
  {
    id: 's1-rw2e-07', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'medium',
    passage: "Text 1\nMusic historian Corin Faulk argues that the symphonies of the composer Anselm Brandt owe their popularity to the public concert halls that opened across Europe in the 1780s. These halls, Faulk says, created large paying audiences who wanted grand, dramatic works.\n\nText 2\nHistorian Noor Haddad accepts that concert halls mattered but notes that Brandt's symphonies were already being performed in private salons several years before the first halls opened, suggesting that the music's appeal had other sources as well.",
    prompt: "Based on the texts, how would Haddad (Text 2) most likely respond to Faulk's claim in Text 1?",
    choices: [
      "She would reject the claim because concert halls had no influence on the music that was performed in them.",
      "She would argue that Brandt's symphonies were unpopular until the 1780s.",
      "She would grant that concert halls played a role but contend that they cannot fully explain the symphonies' popularity.",
      "She would insist that private salons, not concert halls, were the only places where Brandt's music was heard."
    ], answer: 2,
    explanation: "Haddad \"accepts that concert halls mattered\" but points to earlier salon performances, so she sees halls as one factor among several. Choice A is too extreme, and choices B and D claim things Haddad's text does not say."
  },

  // ---------- Information and Ideas ----------
  {
    id: 's1-rw2e-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "Geologists can often tell how a volcanic rock formed by looking at its crystals. Lava that cools within minutes on the surface leaves crystals too small to see, and in the case of obsidian, no crystals at all. Magma that cools slowly deep underground has thousands of years to grow large, visible crystals.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "The size of crystals in volcanic rock reflects how quickly the molten material cooled.",
      "Obsidian is the only volcanic rock that contains no crystals.",
      "Magma deep underground cools faster than lava on the surface.",
      "Large crystals are more valuable to geologists than small ones."
    ], answer: 0,
    explanation: "The text contrasts fast-cooling lava (tiny or no crystals) with slow-cooling magma (large crystals), so crystal size reveals cooling speed. Choice C reverses the relationship, and choices B and D go beyond what the text states."
  },
  {
    id: 's1-rw2e-09', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "The following text is from an original poem.\n\nSummer does not leave all at once. It lingers\nin the warm stone of the garden wall at dusk,\nin the late bees drowsing over thistle,\nin the long gold light that stays past supper,\neven as the first cold mornings arrive.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "The speaker regrets that the garden has been neglected.",
      "The speaker predicts that the bees will soon leave the garden.",
      "The speaker prefers the cold mornings of autumn to the warmth of summer.",
      "The speaker notices that signs of summer persist even as autumn begins."
    ], answer: 3,
    explanation: "Each detail (warm stone, drowsing bees, long light) is a trace of summer that remains \"even as the first cold mornings arrive.\" Nothing in the lines shows regret, a prediction about the bees, or a preference for autumn."
  },
  {
    id: 's1-rw2e-10', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'easy',
    passage: "Volcanologist Dana Whitcombe monitored small earthquakes beneath Mount Tavisk in the six days before it erupted. She claims that earthquake activity beneath the volcano rose sharply as the eruption approached.",
    prompt: "Which choice most effectively uses data from the graph to support Whitcombe's claim?",
    figure: {
      kind: 'bar', title: 'Earthquakes recorded beneath Mount Tavisk before eruption',
      xLabel: 'Days before eruption', yLabel: 'Earthquakes recorded that day',
      points: [
        { x: '6', y: 3 }, { x: '5', y: 4 }, { x: '4', y: 6 },
        { x: '3', y: 15 }, { x: '2', y: 38 }, { x: '1', y: 84 }
      ]
    },
    choices: [
      "The count rose from 3 earthquakes six days before the eruption to 84 earthquakes the day before.",
      "Three earthquakes were recorded six days before the eruption, and four were recorded five days before.",
      "The count fell from 38 earthquakes three days before the eruption to 15 earthquakes two days before.",
      "A total of 150 earthquakes were recorded over the six days before the eruption."
    ], answer: 0,
    explanation: "Only choice A shows the count climbing steeply from the first day to the last, which supports a sharp rise. Choice B is accurate but shows almost no change, choice C misreads the graph (15 was three days before and 38 two days before), and choice D gives a total without showing a trend."
  },
  {
    id: 's1-rw2e-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'medium',
    passage: "Musicologist Rafaela Quist catalogued the published works of the nineteenth-century composer Bellamy Rhodes. She argues that over the course of Rhodes's career, piano music made up a steadily growing share of his output.",
    prompt: "Which choice most effectively uses data from the table to support Quist's argument?",
    figure: {
      kind: 'table', title: 'Published works by Bellamy Rhodes',
      headers: ["Decade", "Total works", "Works for piano"],
      rows: [["1810s", "20", "4"], ["1820s", "25", "11"], ["1830s", "30", "21"]]
    },
    choices: [
      "Rhodes published 30 works in the 1830s, more than in either of the two earlier decades.",
      "Piano works were 20 percent of his output in the 1810s, 44 percent in the 1820s, and 70 percent in the 1830s.",
      "Rhodes published more piano works in the 1820s than in any other decade.",
      "His total output rose from 20 works in the 1810s to 25 works in the 1820s."
    ], answer: 1,
    explanation: "Quist's claim concerns the share of piano works: 4 of 20 is 20 percent, 11 of 25 is 44 percent, and 21 of 30 is 70 percent, a steady rise. Choices A and D discuss total output rather than share, and choice C is false because the 1830s had the most piano works."
  },
  {
    id: 's1-rw2e-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'medium',
    passage: "Linguist Sung-min Park surveyed residents of a river town about a new way of pronouncing the town's name. She hypothesizes that the new pronunciation is spreading outward from the youngest speakers, so that use of it falls off steadily with age.",
    prompt: "Which choice most effectively uses data from the table to support Park's hypothesis?",
    figure: {
      kind: 'table', title: 'Residents using the new pronunciation, by age group',
      headers: ["Age group", "Percent using new pronunciation"],
      rows: [["18-30", "88%"], ["31-50", "61%"], ["51-70", "34%"], ["71 and older", "12%"]]
    },
    choices: [
      "Of the residents aged 31 to 50, 61 percent used the new pronunciation.",
      "Of the residents aged 71 and older, 88 percent used the new pronunciation, compared with 12 percent of those aged 18 to 30.",
      "Use of the new pronunciation declined with each older age group, from 88 percent of residents aged 18 to 30 to 12 percent of those aged 71 and older.",
      "The survey divided the residents into four age groups."
    ], answer: 2,
    explanation: "Park predicts a steady decline with age, and only choice C reports the decline across the age groups with accurate endpoints. Choice A gives one group with no comparison, choice B reverses the percentages, and choice D describes the survey's design without any result."
  },
  {
    id: 's1-rw2e-13', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'medium',
    passage: "Composer Lucia Marchand wrote her first three string quartets for a well-known ensemble whose members sent her detailed notes after every rehearsal. Her fourth quartet, written for a student group that sent no notes, shows far more revisions in her own handwriting than the first three do. This suggests that Marchand ______",
    prompt: INF,
    choices: [
      "may have made on her own the kinds of changes that the first ensemble's notes had prompted in earlier quartets.",
      "disliked working with student musicians and revised her fourth quartet out of frustration.",
      "stopped writing for professional ensembles after her third quartet.",
      "ignored the first ensemble's notes when she revised her earlier quartets."
    ], answer: 0,
    explanation: "When outside notes were absent, Marchand's own revisions increased, which implies she supplied the changes herself that the notes had previously prompted. Choices B, C, and D add motives or events that the passage gives no basis for."
  },
  {
    id: 's1-rw2e-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Ash from a single volcanic eruption settles across a wide region within days, so the same ash layer found in two different places marks the same moment in time. Volcanologist Peter Oyelaran found one such layer in a lake bed and in a glacier's ice core. Counting annual layers upward from the ash gave 2,310 years in the lake bed and 2,290 years in the ice core. Because the ash fell at essentially the same moment in both places, the difference between the counts indicates that ______",
    prompt: INF,
    choices: [
      "at least one of the two layer counts is off by roughly two decades.",
      "the ash reached the lake about twenty years before it reached the glacier.",
      "the eruption that produced the ash lasted about twenty years.",
      "the ice core's count is accurate and the lake bed's count is not."
    ], answer: 0,
    explanation: "Since both ash layers date to the same moment, the two counts should agree; a 20-year gap means one or both counting methods have an error of about that size. Choices B and C contradict the statement that the ash settled within days, and choice D claims to know which count is wrong, which the passage cannot establish."
  },

  // ---------- Standard English Conventions ----------
  {
    id: 's1-rw2e-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Volcanic soil is rich in ______ farmers on the island plant vineyards on its slopes.",
    prompt: STD,
    choices: ["minerals so", "minerals, so", "minerals so,", "minerals; so"], answer: 1,
    explanation: "Two independent clauses are joined by the conjunction \"so,\" which needs a comma before it. Choice A has no punctuation, choice C puts the comma after \"so,\" and choice D uses a semicolon where a comma is required before the conjunction."
  },
  {
    id: 's1-rw2e-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "The two ______ letters were published together, revealing a friendship that lasted more than forty years.",
    prompt: STD,
    choices: ["composers", "composer's", "composers'", "composers's"], answer: 2,
    explanation: "The letters belong to two composers, so the plural possessive \"composers'\" is needed. \"Composers\" has no possessive marker, \"composer's\" would mean one composer, and \"composers's\" is not a correct form."
  },
  {
    id: 's1-rw2e-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "The lava flow reached the village in under an ______, warned by the morning tremors, had already left.",
    prompt: STD,
    choices: ["hour, fortunately, residents", "hour fortunately residents", "hour; fortunately, residents", "hour, fortunately; residents"], answer: 2,
    explanation: "Two complete sentences are joined, and \"fortunately\" is a transition that needs a semicolon before it and a comma after it. Choices A and D leave a comma splice or misplace the semicolon, and choice B has no punctuation at all."
  },
  {
    id: 's1-rw2e-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "Gabriela Torrens's second symphony, composed during a long ______ widely considered her most intimate work.",
    prompt: STD,
    choices: ["illness is", "illness; is", "illness: is", "illness, is"], answer: 3,
    explanation: "\"Composed during a long illness\" is a nonessential phrase opened by a comma after \"symphony,\" so a matching comma must close it before the verb. The other choices leave the phrase unclosed or insert a semicolon or colon between a subject and its verb."
  },
  {
    id: 's1-rw2e-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'easy',
    passage: "The layers of ash in the cliff face ______ a record of every eruption over the past ten thousand years.",
    prompt: STD,
    choices: ["has provided", "provide", "is providing", "provides"], answer: 1,
    explanation: "The subject is the plural noun \"layers,\" so the plural verb \"provide\" is required. The other choices are singular and agree with \"face\" or \"ash,\" nouns inside the modifying phrases."
  },
  {
    id: 's1-rw2e-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "Having collected hundreds of folk songs from remote mountain villages, ______",
    prompt: STD,
    choices: [
      "the shared melodic patterns became the basis of Dr. Soren Vale's thesis.",
      "Dr. Soren Vale built a thesis on the shared melodic patterns.",
      "a thesis on the shared melodic patterns was built by Dr. Soren Vale.",
      "it was the shared melodic patterns that Dr. Soren Vale's thesis was built on."
    ], answer: 1,
    explanation: "The opening phrase describes the person who collected the songs, so that person must be the subject right after the comma. Only choice B names Dr. Vale there; the other choices make patterns, a thesis, or \"it\" the collector, creating a dangling modifier."
  },
  {
    id: 's1-rw2e-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "Among the features that most puzzled the musicologists who first examined the manuscript ______ a series of unexplained rests that interrupts every phrase of the melody.",
    prompt: STD,
    choices: ["was", "were", "have been", "are"], answer: 0,
    explanation: "The sentence is inverted: the subject is \"a series,\" which is singular and comes after the verb. Plural nouns such as \"features\" and \"musicologists\" are in the introductory phrase and do not control the verb, so \"was\" is correct."
  },

  // ---------- Expression of Ideas ----------
  {
    id: 's1-rw2e-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "The volcanic eruption buried the island's only road under several feet of rock. ______ ferry service became the only way to reach the town.",
    prompt: TRANS,
    choices: ["However,", "As a result,", "For instance,", "Meanwhile,"], answer: 1,
    explanation: "The blocked road causes ferries to become the only access, so a cause-and-effect transition is needed: \"As a result.\" \"However\" signals contrast, \"For instance\" introduces an example, and \"Meanwhile\" signals simultaneous events."
  },
  {
    id: 's1-rw2e-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "In the early 1700s, most orchestras were small, often with fewer than twenty players. ______ by the late 1800s, some orchestras had more than a hundred musicians.",
    prompt: TRANS,
    choices: ["For example,", "Therefore,", "By contrast,", "Similarly,"], answer: 2,
    explanation: "The sentences contrast small early orchestras with very large later ones, so \"By contrast\" fits. \"Therefore\" implies the growth was caused by small size, \"Similarly\" implies likeness, and \"For example\" implies the second sentence illustrates the first."
  },
  {
    id: 's1-rw2e-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "Some linguists argue that language change is driven mainly by young speakers. ______ the evidence from the northern port suggests that adults who arrived as migrants introduced most of the new forms.",
    prompt: TRANS,
    choices: ["However,", "Likewise,", "For example,", "In other words,"], answer: 0,
    explanation: "The second sentence offers evidence against the view in the first, so a contrast transition is needed: \"However.\" \"Likewise\" and \"In other words\" signal agreement or restatement, and \"For example\" would present the evidence as supporting the view."
  },
  {
    id: 's1-rw2e-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'easy',
    passage: SYN + "\n• Obsidian is a natural glass formed when lava cools very quickly.\n• It breaks into pieces with extremely sharp edges.\n• Early toolmakers in many regions used obsidian to make blades and arrowheads.\n• Traders carried obsidian hundreds of kilometers from the volcanoes where it formed.",
    prompt: "The student wants to explain why obsidian was widely traded in early societies. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Obsidian is a natural glass that forms when lava cools very quickly.",
      "Obsidian breaks into pieces with extremely sharp edges.",
      "Traders carried obsidian hundreds of kilometers from the volcanoes where it formed.",
      "Because obsidian fractures into sharp edges, toolmakers valued it for blades and arrowheads, and traders carried it hundreds of kilometers from the volcanoes where it formed."
    ], answer: 3,
    explanation: "Choice D links the cause (sharp edges useful for tools) to the result (long-distance trade). Choices A and B give only a fact about the rock, and choice C reports the trade without explaining why it happened."
  },
  {
    id: 's1-rw2e-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: SYN + "\n• Elsbeth Harrow (1851-1919) was a composer and conductor.\n• She wrote four symphonies and about two hundred songs.\n• Her songs were published in inexpensive editions and sung in homes across the country.\n• Her symphonies were performed only a handful of times during her life.",
    prompt: "The student wants to explain a difference in how Harrow's songs and symphonies were received during her lifetime. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Elsbeth Harrow (1851-1919) was a composer and conductor who wrote four symphonies and about two hundred songs.",
      "Harrow's songs were published in inexpensive editions and sung in homes across the country.",
      "During her life, Harrow's songs, published in inexpensive editions, were sung in homes across the country, while her four symphonies were performed only a handful of times.",
      "Harrow wrote four symphonies and about two hundred songs, many of which were published in inexpensive editions."
    ], answer: 2,
    explanation: "Choice C sets the wide popularity of the songs against the rarity of symphony performances, which is the contrast the goal calls for. Choice A only introduces Harrow, and choices B and D discuss songs without comparing them to the symphonies' reception."
  },
  {
    id: 's1-rw2e-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: SYN + "\n• The English word \"monsoon\" refers to a seasonal wind that brings heavy rain to South Asia.\n• It comes from the Arabic word mawsim, which means \"season.\"\n• Sailors on trade routes across the Indian Ocean used the word in several languages.\n• The word later entered English by way of other European languages.",
    prompt: "The student wants to show how the meaning of the word \"monsoon\" relates to its origin. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Sailors on trade routes across the Indian Ocean used the word \"monsoon\" in several languages.",
      "The word \"monsoon\" later entered English by way of other European languages.",
      "The English word \"monsoon,\" a seasonal wind that brings heavy rain to South Asia, comes from the Arabic mawsim, meaning \"season.\"",
      "The monsoon is a seasonal wind that brings heavy rain to South Asia."
    ], answer: 2,
    explanation: "Choice C pairs the word's seasonal meaning with its Arabic source meaning \"season,\" showing the link between meaning and origin. Choices A and B describe how the word traveled, and choice D defines the weather without mentioning the origin."
  },
] satisfies Question[]
