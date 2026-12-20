import type { Question } from '../../types'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 't2-rw1-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Botanist Lena Okafor noted that the desert shrub's leaves are tiny and coated in wax, a feature that ______ water loss during the long dry season.",
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["encourages", "limits", "imitates", "requires"], answer: 1,
    explanation: "Tiny, waxy leaves help the shrub survive drought, so the feature \"limits\" (reduces) water loss. \"Encourages\" reverses the logic, and \"imitates\" and \"requires\" do not fit the sense of the sentence."
  },
  {
    id: 't2-rw1-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Merchants traveling the ancient Silk Road often carried small, valuable goods such as spices and silk. These items were especially ______, so a single pack animal could haul a fortune across thousands of miles of rough terrain.",
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["visible", "ordinary", "spacious", "portable"], answer: 3,
    explanation: "The passage says one animal could carry a fortune in small goods, so the items were easy to carry: \"portable.\" The other choices do not explain why a single pack animal was enough."
  },
  {
    id: 't2-rw1-03', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "Although the volcano had been quiet for nearly two centuries, volcanologist Tomas Reyes cautioned that its silence was no guarantee of safety. Many volcanoes remain ______ for very long periods before erupting violently.",
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["dormant", "extinct", "barren", "erratic"], answer: 0,
    explanation: "\"Dormant\" means inactive but capable of erupting again, which matches the warning. \"Extinct\" would mean the volcano can never erupt, contradicting the text. \"Barren\" describes land without life, and \"erratic\" suggests unpredictable behavior rather than long quiet."
  },
  {
    id: 't2-rw1-04', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "The following text is adapted from a short story.\n\nMarisol watched the ferry's wake spread across the gray water and found that she felt strangely ______ about leaving. The town she had spent twenty years trying to escape now seemed, from this distance, almost tender.",
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["triumphant", "indifferent", "ambivalent", "oblivious"], answer: 2,
    explanation: "Marisol wanted to escape the town yet now sees it tenderly, so she has mixed feelings: \"ambivalent.\" \"Triumphant\" fits only her old desire to leave. \"Indifferent\" and \"oblivious\" suggest she feels or notices nothing, which her tender view contradicts."
  },
  {
    id: 't2-rw1-05', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'hard',
    passage: "When architect Ines Valdoro began designing the library's reading hall, she faced a puzzle: patrons wanted abundant natural light, but direct sun would damage the archive's fragile manuscripts. Her solution was a sawtooth roof whose windows face north, admitting steady, indirect light that never strikes the collection. The design has since been adopted by several small museums with similar conservation concerns.",
    prompt: "Which choice best describes the function of the first sentence in the text as a whole?",
    choices: [
      "It describes the architect's initial design, which the rest of the text shows to be flawed.",
      "It identifies a problem involving competing priorities that the architect's design is then said to resolve.",
      "It explains why patrons objected to the sawtooth roof.",
      "It provides background on the history of the library's manuscript collection."
    ], answer: 1,
    explanation: "The first sentence sets up a dilemma (patrons want light, but light harms manuscripts), and the next sentence presents the roof that solves it. Choice A is wrong because no initial design is described, and nothing in the text says patrons objected to the roof."
  },
  {
    id: 't2-rw1-06', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'hard',
    passage: "The following text is an original poem.\n\nThe harbor lamps go out one by one,\nand still the fishing boats are gone.\nI count the hours the way you'd count\nthe stones along a path you've climbed\nand cannot, in the dark, recall.\nThen, far off, a single oar-stroke,\nand I am counting nothing at all.",
    prompt: "Which choice best describes the overall structure of the text?",
    choices: [
      "A scene of anxious waiting gives way to a moment that ends the speaker's counting.",
      "A description of a harbor is followed by an argument against fishing.",
      "A memory of a difficult climb is contrasted with a present danger at sea.",
      "A series of questions about the boats is answered in the final line."
    ], answer: 0,
    explanation: "The first lines show the speaker waiting and counting hours as the boats are missing; the distant oar-stroke in the last lines stops the counting, suggesting relief. The climb is only a comparison, there is no argument, and the poem contains no questions."
  },
  {
    id: 't2-rw1-07', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'hard',
    passage: "Text 1\nHistorian Priya Raman argues that the surge in Indian Ocean trade around 100 CE was driven chiefly by mariners' growing mastery of the monsoon winds, which allowed them to make reliable round trips between Egypt and India within a single year.\n\nText 2\nArchaeologist Joel Amadi accepts that monsoon knowledge mattered, but he notes that excavated port records show cargo volumes rising even in decades when storms made sailing unusually hazardous. He concludes that demand from wealthy consumers in Mediterranean cities must have been at least as important as sailing skill.",
    prompt: "Based on the texts, how would Amadi (Text 2) most likely respond to Raman's claim in Text 1?",
    choices: [
      "By arguing that ancient mariners did not understand the monsoon winds at all",
      "By arguing that the port records Raman relies on are too inaccurate to use",
      "By asserting that Indian Ocean trade actually declined around 100 CE",
      "By granting that monsoon knowledge helped but contending that it cannot by itself explain the surge"
    ], answer: 3,
    explanation: "Amadi accepts that monsoon knowledge mattered but points to rising cargo in hazardous decades and to consumer demand, so he sees sailing skill as only part of the explanation. Choices A and C contradict his acceptance and his data, and Amadi himself uses port records, so B is wrong."
  },

  // ---------- Information and Ideas ----------
  {
    id: 't2-rw1-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "Some orchids attract pollinators by deception rather than by offering nectar. One species produces flowers that resemble female wasps in both shape and scent. Male wasps that try to mate with the blooms pick up pollen and carry it to other flowers.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Orchids produce far more nectar than most other flowering plants.",
      "Wasps are the most important pollinators of all flowering plants.",
      "Some orchids use mimicry to get insects to carry their pollen.",
      "Male wasps cannot tell any flower from a female wasp."
    ], answer: 2,
    explanation: "The text describes orchids that look and smell like female wasps so that male wasps spread their pollen. The text says nothing about nectar quantities, about wasps being the most important pollinators overall, or about wasps confusing all flowers."
  },
  {
    id: 't2-rw1-09', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'easy',
    passage: "A coastal town has recorded sea level at its harbor gauge every year. From 1990 to 2020 the gauge showed a steady rise, and over the same period the number of streets flooded after storms grew each decade. City planners note that if the sea keeps rising at the same rate, the town's streets will probably ______",
    prompt: "Which choice most logically completes the text?",
    choices: [
      "flood more often than they do now.",
      "flood less often than they did in 1990.",
      "remain unaffected by storms.",
      "no longer be measured by the gauge."
    ], answer: 0,
    explanation: "Rising seas have gone along with more flooding, so continued rise logically means more frequent flooding. Choices B and C contradict the trend, and D has no support in the text."
  },
  {
    id: 't2-rw1-10', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'medium',
    passage: "Sociologist Marta Kellner studied how neighbors in apartment buildings form social ties. She found that residents who shared a laundry room or mailbox area were far more likely to greet one another by name than residents whose daily paths rarely crossed. Kellner argues that these ties arise less from shared values than from repeated, low-stakes encounters in shared spaces.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Shared values matter more than shared spaces in forming neighborly ties.",
      "Residents who share values tend to live in the same buildings.",
      "Apartment buildings should include a laundry room on every floor.",
      "Frequent everyday encounters in shared spaces, more than shared values, help neighbors form ties."
    ], answer: 3,
    explanation: "Kellner finds that people who repeatedly cross paths in shared spaces form ties more readily, and she attributes the ties to those encounters rather than to shared values. Choice A reverses her conclusion. Choices B and C go beyond the text."
  },
  {
    id: 't2-rw1-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'medium',
    passage: "Volcanologist Hana Moreau compared four volcanoes to test whether magma with a higher silica content is linked to more explosive eruptions. She argues that the data support such a link.",
    prompt: "Which choice best describes data from the table that support Moreau's argument?",
    figure: {
      kind: 'table', title: 'Silica content and explosivity of four volcanoes',
      headers: ['Volcano', 'Silica in magma (%)', 'Explosivity index'],
      rows: [['Kaltura', '48', '1'], ['Ordessa', '56', '3'], ['Vellmar', '64', '4'], ['Tirano', '72', '6']]
    },
    choices: [
      "Kaltura, which has the lowest silica content, has the highest explosivity index.",
      "Tirano, which has the highest silica content, also has the highest explosivity index.",
      "Ordessa and Vellmar have the same explosivity index despite different silica content.",
      "Vellmar has a lower silica content than Ordessa but a higher explosivity index."
    ], answer: 1,
    explanation: "Tirano has both the highest silica (72%) and the highest explosivity index (6), which supports the link. Choice A reverses the data, and choices C and D misstate the table: Ordessa is 3 and Vellmar is 4, and Vellmar has more silica than Ordessa."
  },
  {
    id: 't2-rw1-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'hard',
    passage: "Climatologist Wei Zhang measured average afternoon peak temperatures in five city neighborhoods that differ in tree canopy cover. She concludes that going from the lowest canopy level to the highest lowers peak temperatures by more than 3.5°C.",
    prompt: "Which choice most effectively uses data from the graph to illustrate Zhang's conclusion?",
    figure: {
      kind: 'bar', title: 'Peak afternoon temperature by canopy cover',
      xLabel: 'Tree canopy cover', yLabel: 'Average afternoon peak temperature (°C)',
      points: [{ x: '10%', y: 34.8 }, { x: '20%', y: 33.9 }, { x: '30%', y: 32.6 }, { x: '40%', y: 31.7 }, { x: '50%', y: 31.1 }]
    },
    choices: [
      "The neighborhood with 40% canopy cover averaged 31.7°C, more than 3°C cooler than the neighborhood with 20% canopy cover.",
      "The neighborhood with 30% canopy cover averaged 32.6°C, which is 3.7°C cooler than the neighborhood with 10% canopy cover.",
      "The neighborhood with 50% canopy cover averaged 31.1°C, which is 3.7°C cooler than the neighborhood with 10% canopy cover.",
      "The neighborhood with 50% canopy cover averaged 31.1°C, which is 2.8°C cooler than the neighborhood with 10% canopy cover."
    ], answer: 2,
    explanation: "The lowest canopy level (10%) averaged 34.8°C and the highest (50%) averaged 31.1°C, a difference of 3.7°C, which is more than 3.5°C. Choices A and B use middle neighborhoods whose differences are only 2.2°C, and choice D miscalculates the difference."
  },
  {
    id: 't2-rw1-13', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'hard',
    passage: "Volcanologists monitored sulfur dioxide emissions at Mount Karsan before an eruption. Researcher Amina Doku claims that emissions rose only slowly beginning about two weeks before the eruption but accelerated sharply in the final days.",
    prompt: "Which choice best describes data from the graph that support Doku's claim?",
    figure: {
      kind: 'line', title: 'Sulfur dioxide emissions before the eruption',
      xLabel: 'Days before eruption', yLabel: 'Emissions (tonnes per day)',
      points: [{ x: '14', y: 120 }, { x: '10', y: 140 }, { x: '6', y: 170 }, { x: '3', y: 430 }, { x: '1', y: 900 }]
    },
    choices: [
      "Emissions rose faster between 14 and 6 days before the eruption than between 3 and 1 days before.",
      "Emissions rose by about 6 tonnes per day between 14 and 6 days before the eruption but by more than 200 tonnes per day between 3 and 1 days before.",
      "Emissions rose by about the same number of tonnes per day in every interval shown.",
      "Emissions did not rise at all until 3 days before the eruption."
    ], answer: 1,
    explanation: "From 14 to 6 days before, emissions rose 50 tonnes over 8 days (about 6 per day); from 3 to 1 days before, they rose 470 tonnes over 2 days (235 per day). That slow-then-sharp pattern matches the claim. Choices A and C misstate the rates, and D is false because emissions already rose from 120 to 170 earlier."
  },
  {
    id: 't2-rw1-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Archaeologist Sofia Brandt noted that the ruined caravan station she excavated contains large amounts of pottery made from clay found only in a coastal region 600 kilometers away. The site, however, has no kilns, no unfired clay, and no potters' tools. Brandt reasons that, although the station's occupants clearly used the pottery, they most likely ______",
    prompt: "Which choice most logically completes the text?",
    choices: [
      "obtained the pottery through trade rather than making it on site.",
      "were skilled potters who exported their work to the coast.",
      "found the coastal clay too poor in quality to use.",
      "abandoned the station when their kilns failed."
    ], answer: 0,
    explanation: "Pottery made from distant clay, with no evidence of pottery production at the site, suggests the occupants got it from elsewhere, most plausibly by trade. Choice B conflicts with the absence of tools and the clay's origin, and C and D have no support."
  },

  // ---------- Standard English Conventions ----------
  {
    id: 't2-rw1-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Three features distinguish Gothic cathedrals ______ pointed arches, ribbed vaults, and flying buttresses.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["cathedrals,", "cathedrals;", "cathedrals are", "cathedrals:"], answer: 3,
    explanation: "A colon correctly follows the complete clause and introduces the list of three features. A semicolon needs a complete clause after it, and a comma alone or \"are\" produces an incorrect or ungrammatical sentence."
  },
  {
    id: 't2-rw1-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "The orchid, a plant that grows on tree branches without harming them ______ absorbs moisture directly from the air through its roots.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["them,", "them;", "them:", "them"], answer: 0,
    explanation: "The phrase \"a plant that grows on tree branches without harming them\" is a nonessential appositive that opened with a comma, so it must close with a comma before the verb. A semicolon or colon would wrongly separate the subject from its verb."
  },
  {
    id: 't2-rw1-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'easy',
    passage: "The windows of the old mill, which now houses a small museum, ______ tall and narrow, designed to admit light while keeping out the cold.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["is", "was", "are", "has been"], answer: 2,
    explanation: "The subject is the plural \"windows,\" not \"mill\" or \"museum,\" so the plural verb \"are\" is needed. The other choices are singular."
  },
  {
    id: 't2-rw1-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "Sociologists Dana Whitfield and Raj Anand interviewed residents of twelve neighborhoods ______ the results appeared in a regional journal the following spring.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: [
      "neighborhoods, the results appeared",
      "neighborhoods; the results appeared",
      "neighborhoods the results appeared",
      "neighborhoods, afterward the results appeared"
    ], answer: 1,
    explanation: "Two independent clauses need a semicolon (or a comma plus a coordinating conjunction). Choices A and D are comma splices, and choice C is a run-on with no punctuation."
  },
  {
    id: 't2-rw1-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "Each of the seedlings that sprouted beneath the dense canopy ______ stunted by the lack of sunlight.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["were", "are", "have been", "was"], answer: 3,
    explanation: "The subject is the singular pronoun \"Each,\" not the plural \"seedlings\" nearby, and the past-tense \"sprouted\" calls for past tense. \"Was\" is therefore correct; the other choices are plural or the wrong tense."
  },
  {
    id: 't2-rw1-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'hard',
    passage: "Although the theory was initially dismissed by sociologists, who argued that the survey data were too sparse ______ it has since been supported by three independent studies.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["sparse; it", "sparse: it", "sparse, it", "sparse it"], answer: 2,
    explanation: "The sentence opens with the dependent clause \"Although the theory was initially dismissed...,\" which must be followed by a comma before the main clause \"it has since been supported.\" A semicolon or colon cannot join a dependent clause to a main clause, and omitting punctuation creates a run-on."
  },
  {
    id: 't2-rw1-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "Having studied the lake's sediment layers for three decades, ______",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: [
      "climatologist Elena Brandt can identify years of unusually dry weather by the thickness of each band.",
      "the thickness of each band lets climatologist Elena Brandt identify years of unusually dry weather.",
      "each band's thickness is what identifies, for climatologist Elena Brandt, the years of unusually dry weather.",
      "identifying years of unusually dry weather is possible for climatologist Elena Brandt by each band's thickness."
    ], answer: 0,
    explanation: "The opening phrase must modify the person who did the studying. Only choice A names a person (Brandt) right after the comma; in the other choices the phrase illogically modifies \"thickness,\" \"band's thickness,\" or \"identifying.\""
  },

  // ---------- Expression of Ideas ----------
  {
    id: 't2-rw1-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "Young sunflower heads track the sun across the sky each day. ______ once the flowers mature, they stop moving and remain facing east.",
    prompt: "Which choice completes the text with the most logical transition?",
    choices: ["For example,", "However,", "Therefore,", "Similarly,"], answer: 1,
    explanation: "Mature sunflowers stop moving, which contrasts with young heads that track the sun, so \"However\" is the logical transition. The other choices signal an example, a result, or a likeness, none of which fits."
  },
  {
    id: 't2-rw1-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'easy',
    passage: "While researching a topic, a student has taken the following notes:\n• The Spice Route linked ports in South Asia, Arabia, and East Africa.\n• Merchants crossed the Indian Ocean by using the monsoon winds.\n• Ships sailed east in summer and returned west in winter.\n• Goods traded included cinnamon, pepper, and ivory.",
    prompt: "The student wants to explain how merchants used seasonal winds to cross the Indian Ocean. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Cinnamon, pepper, and ivory were traded across the Indian Ocean.",
      "The Spice Route linked ports in South Asia, Arabia, and East Africa.",
      "Merchants on the Spice Route traded goods such as cinnamon, pepper, and ivory.",
      "By using the monsoon winds, merchants sailed east across the Indian Ocean in summer and returned west in winter."
    ], answer: 3,
    explanation: "Only choice D describes how the winds shaped the direction and timing of voyages. The other choices mention the goods or ports but say nothing about the seasonal winds."
  },
  {
    id: 't2-rw1-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "The new irrigation system doubled the valley's grain output within five years. ______ the surplus led local merchants to seek buyers in distant cities.",
    prompt: "Which choice completes the text with the most logical transition?",
    choices: ["Consequently,", "Nevertheless,", "Likewise,", "Previously,"], answer: 0,
    explanation: "The surplus resulted from the doubled output, so a cause-and-effect transition (\"Consequently\") fits. \"Nevertheless\" signals contrast, \"Likewise\" signals similarity, and \"Previously\" places the surplus before the irrigation."
  },
  {
    id: 't2-rw1-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "Early thermometers recorded the temperature only when someone was present to read them. ______ self-recording thermographs, introduced in the 1800s, tracked temperature continuously, day and night.",
    prompt: "Which choice completes the text with the most logical transition?",
    choices: ["For example,", "In other words,", "By contrast,", "Therefore,"], answer: 2,
    explanation: "The sentence contrasts devices that recorded temperature occasionally with devices that recorded it continuously, so \"By contrast\" is correct. The second sentence is neither an example, a restatement, nor a result of the first."
  },
  {
    id: 't2-rw1-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: "While researching a topic, a student has taken the following notes:\n• The Tideway Market Hall opened in 1931.\n• Its architect, Rosa Delgado, used a steel frame instead of masonry walls to carry the roof.\n• The frame requires no interior columns.\n• The open floor lets vendors rearrange their stalls as needed.\n• Earlier market halls in the city had rows of brick pillars.",
    prompt: "The student wants to explain how the hall's structure benefits the people who work there. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Rosa Delgado used a steel frame when she designed the Tideway Market Hall, which opened in 1931.",
      "Because the Tideway Market Hall's steel frame needs no interior columns, vendors can rearrange their stalls across a wide, open floor.",
      "Unlike the city's earlier market halls, which had rows of brick pillars, the Tideway Market Hall opened in 1931 with a steel frame.",
      "Vendors at the Tideway Market Hall appreciate being able to rearrange their stalls."
    ], answer: 1,
    explanation: "Choice B links a structural feature (no interior columns) to a benefit for vendors (flexible stall layouts). Choices A and C describe the structure or history without a benefit to workers, and D states a benefit but not how the structure produces it."
  },
  {
    id: 't2-rw1-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n• Researchers drilled ice cores at two sites, Site A and Site B.\n• Site A's core reaches back 800,000 years.\n• Site B's core reaches back 130,000 years.\n• Site A receives little snowfall, so its annual layers are thin.\n• Site B receives heavy snowfall, so its annual layers are thick and easy to count.",
    prompt: "The student wants to explain the tradeoff between how far back each core reaches and how clearly its yearly layers can be read. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Site A's ice core reaches back 800,000 years, while Site B's reaches back only 130,000 years.",
      "Site B receives heavy snowfall, so its annual layers are thick and easy to count.",
      "Site A's core spans far more time but has thin layers because of low snowfall, whereas Site B's spans less time but has thick, easily counted annual layers.",
      "Site A's core reaches back 800,000 years and has thick, easily counted layers, while Site B's reaches back 130,000 years and has thin layers."
    ], answer: 2,
    explanation: "Choice C pairs each site's time span with its layer thickness correctly, showing the tradeoff. Choices A and B give only half of the comparison, and choice D swaps the layer descriptions between the sites."
  },
] satisfies Question[]
