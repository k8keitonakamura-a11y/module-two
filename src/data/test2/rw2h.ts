import type { Question } from '../../types'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 't2-rw2h-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Mycologists often compare a mushroom to the apple on a tree: it is only the fruit of a much larger organism. The mushrooms that appear on a forest floor are merely the ______ part of a fungus, most of which consists of a vast web of fine threads hidden in the soil.",
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["visible", "oldest", "toxic", "rarest"], answer: 0,
    explanation: "The passage says most of the fungus is hidden in the soil, so the mushroom is only the part that can be seen. Nothing in the text concerns age, toxicity, or rarity."
  },
  {
    id: 't2-rw2h-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "A thin film of oil on water shimmers with color even though the oil itself is colorless. Physicist Lena Voss explains that light reflecting from the film's top surface and light reflecting from its bottom surface ______ one another, reinforcing some wavelengths and cancelling others.",
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["absorb", "refract", "interfere with", "outshine"], answer: 2,
    explanation: "Waves that reinforce or cancel one another are said to interfere, which is exactly the process described. \"Refract\" refers to bending at a boundary, and \"absorb\" and \"outshine\" do not describe two waves combining."
  },
  {
    id: 't2-rw2h-03', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'medium',
    passage: "For decades, historians described the medieval English manor as a self-contained world in which peasants grew what they ate and made what they wore. Yet the account rolls of eleven manors, analyzed by historian Teodor Halvik, record regular purchases of salt, iron, and millstones, as well as sales of surplus grain and wool at market towns. Halvik concludes that manorial life was tied to regional trade far more tightly than the older picture allows.",
    prompt: "Which choice best states the main purpose of the text?",
    choices: [
      "To argue that earlier historians deliberately ignored evidence of medieval trade",
      "To explain how account rolls were created and maintained on English manors",
      "To describe a traditional view of medieval manors and present evidence that complicates it",
      "To compare the economies of eleven English manors with one another"
    ], answer: 2,
    explanation: "The first sentence gives the older view, and the rest presents Halvik's evidence that undercuts it. Choice A attributes a motive the text never mentions, and the text does not compare the manors with each other."
  },
  {
    id: 't2-rw2h-04', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'hard',
    passage: "Economist Hana Brekke's model of consumer fairness judgments is notably ______: it accounts for the pricing anomaly using a single assumption about how buyers judge a seller's markup, whereas earlier explanations required a separate hypothesis for each market.",
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["parsimonious", "provisional", "equivocal", "idiosyncratic"], answer: 0,
    explanation: "A model that explains a phenomenon with the fewest assumptions is parsimonious. \"Provisional\" (temporary) and \"equivocal\" (ambiguous) are not supported by the contrast with the earlier explanations, and \"idiosyncratic\" (peculiar) misses the point about economy of assumptions."
  },
  {
    id: 't2-rw2h-05', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'hard',
    passage: "Anthropologist Wei Lindqvist observes that the village's gift exchange is only ______ an act of generosity: each present creates an obligation that the recipient is expected to repay, at comparable value, within the year.",
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["incidentally", "habitually", "ostensibly", "conspicuously"], answer: 2,
    explanation: "\"Only ostensibly\" means generous in appearance but not in reality, which fits the obligation to repay described after the colon. \"Habitually\" and \"conspicuously\" describe how often or how visibly the gifts are given, not whether they are truly generous."
  },
  {
    id: 't2-rw2h-06', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'hard',
    passage: "The following text is adapted from a novel.\n\nMarta had rehearsed the speech for three weeks. On the morning of the vote she found she could recall only its first line, and she stood at the lectern while the hall waited, turning the index cards over as though the rest might be written on their backs. Somewhere behind her a chair creaked. \"Friends,\" she began, and was surprised to hear that her voice was steady, as if it belonged to a better-prepared woman standing slightly to her left.",
    prompt: "Which choice best describes the function of the last sentence in the text?",
    choices: [
      "It reveals that Marta's nervousness has caused her to forget the entire speech.",
      "It suggests that Marta is better prepared than the audience realizes.",
      "It conveys Marta's sense of detachment from her own composed voice, which contrasts with her inner panic.",
      "It introduces a character who will help Marta finish her speech."
    ], answer: 2,
    explanation: "Marta feels as though the steady voice belongs to someone else, which sets her outward calm against her inner alarm. The forgetting was already established earlier, and the \"better-prepared woman\" is a figure of speech, not a character."
  },
  {
    id: 't2-rw2h-07', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'hard',
    passage: "Text 1\nHistorian Ottilie Marsh argues that the Great Famine of 1315–1317 in northern Europe was fundamentally a climatic event. Relentless rain ruined successive harvests, and because medieval agriculture had little slack, even a modest shortfall meant starvation. In her view, no policy then available could have prevented the catastrophe.\n\nText 2\nHistorian Piers Anand does not dispute that the rains were exceptional, but he finds the climatic account incomplete. Records from several towns show grain being hoarded by speculators, armies requisitioning stores, and lords refusing to open granaries. These choices, Anand maintains, determined who starved and how many.",
    prompt: "Based on the texts, how would Anand most likely respond to Marsh's claim that no available policy could have prevented the catastrophe?",
    choices: [
      "By denying that the rains damaged the harvests",
      "By arguing that human decisions shaped the famine's severity, so weather alone did not fix the outcome",
      "By agreeing that the famine was unavoidable but disagreeing about its cause",
      "By asserting that medieval agriculture had substantial slack to absorb a poor harvest"
    ], answer: 1,
    explanation: "Anand accepts that the rains were exceptional but says hoarding, requisitioning, and refusals to release grain determined who starved, so the outcome was not set by weather alone. He does not deny the rains (A) or claim agriculture had slack (D), and he rejects, rather than accepts, inevitability (C)."
  },

  // ---------- Information and Ideas ----------
  {
    id: 't2-rw2h-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'medium',
    passage: "Every flat map distorts the globe in some way. The Mercator projection, for example, preserves angles, which allows a navigator to plot a course of constant compass bearing as a straight line, but it greatly exaggerates the size of regions far from the equator. Equal-area projections keep the relative sizes of landmasses true yet bend their shapes. Because no projection can preserve every property at once, mapmakers must decide which property matters most for the map's intended use.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Navigators have largely abandoned the Mercator projection because of its distortion of size.",
      "Equal-area projections are more accurate than the Mercator projection.",
      "Flat maps of the globe are possible only if mapmakers accept distortions of shape.",
      "Since every flat map distorts something, the choice of projection depends on which property the map's use requires."
    ], answer: 3,
    explanation: "The text gives two examples of tradeoffs and ends by saying mapmakers must choose which property to preserve for the intended use. Choices A and B go beyond the text, and C names only one of the distortions discussed."
  },
  {
    id: 't2-rw2h-09', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'medium',
    passage: "The following text is from an original poem.\n\nThe orchard keeps no calendar, and yet\nit knows the hour to let its apples go—\nthey drop, unhurried, into grass still wet,\nas if release were something trees can know.\nI used to read this season as a debt\nthe year collects. But watching the ground glow\nwith fruit the branches willingly forget,\nI wonder if to lose is not to owe.",
    prompt: "Which choice best describes the speaker's change in perspective over the course of the poem?",
    choices: [
      "The speaker once feared that the orchard would die but now trusts that it will bear fruit again.",
      "The speaker once regarded autumn's losses as a debt exacted by time but now considers them a release that creates no obligation.",
      "The speaker once envied the orchard's patience but now resents it.",
      "The speaker was once indifferent to autumn but now mourns its passing."
    ], answer: 1,
    explanation: "The speaker says they used to read autumn \"as a debt the year collects\" and now wonders whether losing means owing nothing. The poem never mentions fear of the orchard dying, envy, or mourning."
  },
  {
    id: 't2-rw2h-10', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'medium',
    passage: "Behavioral economists have found that changing a plan's default option can shift participation more than financial incentives do. A researcher examining one firm's data claims that automatic enrollment matters most for the workers who, without it, would be least likely to participate.",
    figure: {
      kind: 'table',
      title: "Participation in a workplace retirement plan, by enrollment method and age group",
      headers: ["Age group", "Opt-in enrollment", "Automatic enrollment"],
      rows: [["Under 25", "38%", "91%"], ["25–34", "55%", "93%"], ["35–44", "67%", "94%"], ["45 and older", "76%", "95%"]]
    },
    prompt: "Which choice best uses data from the table to support the researcher's claim?",
    choices: [
      "Under automatic enrollment, participation was highest among workers 45 and older, at 95%.",
      "Under automatic enrollment, participation exceeded 90% in every age group.",
      "Under opt-in enrollment, participation increased with age, from 38% to 76%.",
      "Participation among workers under 25 rose from 38% to 91%, an increase of 53 percentage points that was the largest of any age group."
    ], answer: 3,
    explanation: "The claim needs both parts: the group least likely to join on its own (under 25 at 38%) and the largest gain from automatic enrollment (53 points versus 38, 27, and 19 for the older groups). Choice C shows only who participates least under opt-in, not that automatic enrollment helps them most."
  },
  {
    id: 't2-rw2h-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'hard',
    passage: "When light passes through two polarizing filters in sequence, the brightness that emerges depends on the angle between the filters' axes. A student measured the transmitted intensity at several angles and hypothesized that intensity decreases at a constant rate per degree as the angle increases.",
    figure: {
      kind: 'line',
      title: "Transmitted light intensity versus angle between filter axes",
      xLabel: "Angle between filter axes (degrees)",
      yLabel: "Transmitted intensity (% of maximum)",
      points: [{ x: 0, y: 100 }, { x: 30, y: 75 }, { x: 45, y: 50 }, { x: 60, y: 25 }, { x: 90, y: 0 }]
    },
    prompt: "Which choice best uses data from the graph to challenge the student's hypothesis?",
    choices: [
      "Intensity reaches zero at 90°, so it must have decreased at every angle shown.",
      "Intensity is half its starting value at 45°, exactly midway between 0° and 90°.",
      "Intensity drops by 25 units from 45° to 60° and by 25 units from 60° to 90°, so the rate per degree is constant.",
      "Intensity drops by 25 units from 0° to 30° and by another 25 units from 30° to 45°, a span half as wide, so the rate per degree is not constant."
    ], answer: 3,
    explanation: "A constant rate would mean equal drops over equal angle spans. A 25-unit drop over 30° (0° to 30°) and again over 15° (30° to 45°) shows the rate changes. Choice B is actually what a constant rate would predict, and choice C wrongly treats 15° and 30° spans as equal."
  },
  {
    id: 't2-rw2h-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Textual)', difficulty: 'hard',
    passage: "Anthropologist Kofi Aranda hypothesizes that the food-sharing norms of a foraging community function mainly as insurance against the unpredictability of hunting, not as a reward for past generosity.",
    prompt: "Which finding, if true, would most directly support Aranda's hypothesis?",
    choices: [
      "Households that had shared often in the past received larger portions in later weeks, regardless of their recent hunting success.",
      "The portions a household received tracked its own recent hunting failures and were unrelated to how often it had shared in the past.",
      "Hunters who brought back the most meat were widely praised in the community's songs.",
      "The amount of meat an individual hunter brought back varied widely from week to week."
    ], answer: 1,
    explanation: "If portions follow need after failed hunts and not past generosity, sharing is acting as insurance rather than as a reward. Choice A would support the rival explanation, and choice D establishes only that hunting is unpredictable, not that sharing responds to that unpredictability."
  },
  {
    id: 't2-rw2h-13', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Mycologists comparing two puffball species found that Species A produces spores roughly twice the diameter of those of Species B. Larger spores sink more quickly through air and therefore tend to settle nearer the parent. Surveys showed that new colonies of Species A almost always appear within a few meters of an existing colony, whereas colonies of Species B often appear hundreds of meters from the nearest known one. The researchers therefore suggest that ______",
    prompt: "Which choice most logically completes the text?",
    choices: [
      "the difference in spore size may help explain the difference in how far each species' colonies spread.",
      "spore size is the sole factor determining where puffball colonies become established.",
      "Species B is better adapted to survive in new habitats than Species A is.",
      "Species A's spores must be less likely to germinate than Species B's spores are."
    ], answer: 0,
    explanation: "The larger, faster-sinking spores of A match its tightly clustered colonies, so spore size plausibly contributes to the pattern. Choice B overstates the evidence with \"sole,\" and choices C and D introduce adaptation and germination, which the text never discusses."
  },
  {
    id: 't2-rw2h-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "A watch retailer placed a $900 premium watch beside its standard line. Very few customers bought it, yet during weeks when it was displayed, sales of the $400 model were about 30 percent higher than in weeks when it was not. Economist Joaquín Tello argues that the $900 watch matters not as a product to be sold but as a reference point that makes the $400 model seem moderately priced by comparison. If Tello is correct, then ______",
    prompt: "Which choice most logically completes the text?",
    choices: [
      "the $900 watch would sell in much larger numbers if its price were lowered slightly.",
      "taking the $900 watch off display would probably reduce sales of the $400 model even though few customers ever bought the $900 watch.",
      "most customers who bought the $400 watch had originally intended to buy the $900 watch.",
      "removing the $900 watch would probably raise sales of the $400 model because shoppers would have fewer options to compare."
    ], answer: 1,
    explanation: "If the $900 watch works by making the $400 model look reasonable, removing it should remove that effect and lower sales of the $400 model. Choice D predicts the opposite, and choices A and C describe buyer behavior that Tello's argument does not address."
  },

  // ---------- Standard English Conventions ----------
  {
    id: 't2-rw2h-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Before satellites made precise measurement routine, mapmakers of the eighteenth century relied on three basic ______ a compass, a chain for measuring distance, and a theodolite for measuring angles.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["tools,", "tools:", "tools;", "tools"], answer: 1,
    explanation: "A colon correctly follows a complete clause to introduce the list of the three tools. A comma, semicolon, or no punctuation at all would leave the list improperly attached."
  },
  {
    id: 't2-rw2h-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'easy',
    passage: "The network of fine threads beneath a forest floor, which scientists call a mycelium, ______ nutrients and water to nearby trees.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["transport", "have transported", "transports", "are transporting"], answer: 2,
    explanation: "The subject is the singular \"network,\" so the verb must be singular. The plural noun \"threads\" and the interrupting clause about the mycelium do not change the subject."
  },
  {
    id: 't2-rw2h-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "A camera obscura is a darkened room with a small hole in one wall. Light from outside travels in straight lines through the ______ the image it projects onto the opposite wall is therefore upside down.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["hole,", "hole", "hole:", "hole;"], answer: 3,
    explanation: "Two independent clauses are joined here, and a semicolon can do that on its own. A comma alone creates a comma splice, no punctuation creates a run-on, and a colon would wrongly suggest the second clause explains the first."
  },
  {
    id: 't2-rw2h-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "Neither the monk who wrote the chronicle nor the scribes who later copied it ______ aware that the bright light they described in the night sky was a comet.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["was", "were", "is", "has been"], answer: 1,
    explanation: "With \"neither...nor,\" the verb agrees with the subject closer to it, here the plural \"scribes.\" The events are in the past, which rules out the present-tense choices."
  },
  {
    id: 't2-rw2h-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'hard',
    passage: "The central claim of Lindqvist's monograph—that kinship terms actively structure economic obligations rather than merely labeling ______ rests on data from fourteen households.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["relationships—", "relationships,", "relationships;", "relationships"], answer: 0,
    explanation: "The dash after \"monograph\" opens an interrupting phrase, so a matching dash is needed to close it before the main verb \"rests.\" Any other punctuation, or none, leaves the opening dash unmatched."
  },
  {
    id: 't2-rw2h-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "The harbor surveys of the early twentieth century were slow, painstaking work. Having spent decades correcting the errors that had accumulated in earlier charts of the coastline, ______",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: [
      "Imre Kovács published an atlas in 1902 that he considered his finest work.",
      "the atlas that Imre Kovács published in 1902 became his finest work.",
      "the 1902 atlas was widely regarded as Kovács's finest work.",
      "Kovács's finest work was the atlas published in 1902."
    ], answer: 0,
    explanation: "The opening phrase describes a person who spent decades correcting charts, so the person must be the grammatical subject that follows the comma. Only choice A names Imre Kovács as the subject; in the others an atlas or a \"work\" would illogically be the one who spent the decades."
  },
  {
    id: 't2-rw2h-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'hard',
    passage: "Though rarely remembered today, the treaty, which was negotiated in secret and signed in the spring of 1291 ______ ended nearly a decade of border disputes between the two kingdoms.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["1291;", "1291,", "1291", "1291:"], answer: 1,
    explanation: "The relative clause beginning with \"which\" is nonessential and was opened by a comma after \"treaty,\" so it must be closed by a comma before the verb \"ended.\" A semicolon or colon would separate the subject from its verb, and omitting the comma leaves the clause unclosed."
  },

  // ---------- Expression of Ideas ----------
  {
    id: 't2-rw2h-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "Human eyes respond to light with wavelengths between roughly 400 and 700 nanometers. ______ this range is not a boundary of perception for every species: bees, for instance, can see ultraviolet light, which lies just below 400 nanometers.",
    prompt: "Which choice completes the text with the most logical transition?",
    choices: ["However,", "Therefore,", "Similarly,", "Specifically,"], answer: 0,
    explanation: "The second sentence contrasts with the first by saying the human range is not universal, so a contrast transition is needed. \"Therefore,\" \"Similarly,\" and \"Specifically\" all signal relationships the sentences do not have."
  },
  {
    id: 't2-rw2h-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "Mushrooms appear above ground only briefly, often vanishing within days of emerging after a heavy rain. ______ the underground network of threads from which they arise can persist for decades.",
    prompt: "Which choice completes the text with the most logical transition?",
    choices: ["Therefore,", "Likewise,", "For example,", "By contrast,"], answer: 3,
    explanation: "The short life of the mushroom is set against the long life of the underground network, so \"By contrast\" is correct. \"Likewise\" would suggest the network is also short-lived, and the second sentence is neither a result nor an example of the first."
  },
  {
    id: 't2-rw2h-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'hard',
    passage: "Cartographic historians once treated the blank spaces on early modern maps as evidence of ignorance. More recent scholarship reads them differently: a blank can mark a region that mapmakers deliberately left unclaimed to avoid disputes with rival powers. ______ the absence of detail is sometimes a political statement rather than a gap in knowledge.",
    prompt: "Which choice completes the text with the most logical transition?",
    choices: ["In other words,", "For example,", "By contrast,", "Even so,"], answer: 0,
    explanation: "The last sentence restates the preceding point in general terms, so \"In other words\" fits. It is not an example of the point (B), not a contrast with it (C), and not a concession (D)."
  },
  {
    id: 't2-rw2h-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: "While researching a topic, a student has taken the following notes:\n• Mycorrhizal fungi form partnerships with the roots of most land plants.\n• The fungi's threads extend far beyond the root, increasing the area from which water and minerals can be absorbed.\n• In exchange, the plant supplies the fungus with sugars made by photosynthesis.\n• Some studies suggest the networks may connect neighboring trees.\n• The term comes from Greek words meaning \"fungus\" and \"root.\"",
    prompt: "The student wants to emphasize the mutual benefit of the relationship between mycorrhizal fungi and plants. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Mycorrhizal fungi, a name derived from Greek words for \"fungus\" and \"root,\" form partnerships with most land plants and may connect neighboring trees.",
      "The threads of mycorrhizal fungi extend far beyond a plant's roots, increasing the area from which water and minerals can be absorbed.",
      "Plants supply sugars made by photosynthesis to mycorrhizal fungi, which some studies suggest may link neighboring trees.",
      "Mycorrhizal fungi and plant roots form a partnership in which the fungus's far-reaching threads help the plant absorb water and minerals, and the plant in return supplies the fungus with sugars."
    ], answer: 3,
    explanation: "Only choice D states what each partner gives and receives. Choices B and C describe the benefit to just one partner, and choice A mentions the partnership without any benefit."
  },
  {
    id: 't2-rw2h-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n• Portolan charts, which appeared in the thirteenth century, were made for sailors on Mediterranean routes.\n• They showed coastlines and harbors in detail but few or no inland features.\n• A web of compass lines covered each chart to help navigators set a course.\n• Mappae mundi were medieval world maps, many of them painted on parchment.\n• Mappae mundi often placed Jerusalem at the center, organizing the world around religious meaning rather than travel.",
    prompt: "The student wants to contrast the purposes of the two kinds of medieval maps. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Portolan charts, which appeared in the thirteenth century, showed coastlines and harbors in detail, while many mappae mundi were painted on parchment.",
      "Both portolan charts and mappae mundi were made in the Middle Ages, and neither relied on modern surveying methods.",
      "Whereas mappae mundi often arranged the world around a religious center such as Jerusalem, portolan charts served sailors, showing coastlines and harbors with a web of compass lines.",
      "Portolan charts were covered with compass lines and showed coastlines and harbors but few or no inland features."
    ], answer: 2,
    explanation: "Choice C sets the symbolic, religious organization of mappae mundi against the practical, navigational design of portolan charts. Choice A contrasts a date with a material, not purposes; choice B adds a claim not in the notes; and choice D describes only one kind of map."
  },
  {
    id: 't2-rw2h-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n• Economist Ines Calderón and her colleagues studied saving behavior at a company with 2,000 employees.\n• Earlier studies of saving relied on surveys in which people reported their own saving.\n• Calderón's team used payroll records of employees' actual contributions over six years.\n• Employees were randomly assigned to receive a reminder email or no reminder.\n• Employees who received the reminder raised their contributions by 11 percent on average.",
    prompt: "The student wants to emphasize how the study's methods differ from those of earlier research. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Calderón's team found that employees who received a reminder email raised their contributions by 11 percent on average.",
      "Calderón's team studied saving behavior at a company with 2,000 employees over six years.",
      "Unlike earlier studies that relied on self-reported saving, Calderón's team analyzed six years of payroll records and randomly assigned employees to receive a reminder email or none.",
      "Earlier studies of saving relied on surveys, and Calderón's team found that reminders raised contributions by 11 percent."
    ], answer: 2,
    explanation: "Choice C directly contrasts the earlier reliance on self-reports with the new use of payroll records and random assignment. Choices A and D focus on the result, and choice B describes the study without comparing it to earlier work."
  },
] satisfies Question[]
