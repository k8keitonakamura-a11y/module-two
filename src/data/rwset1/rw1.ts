import type { Question } from '../../types'

const WIC = 'Which choice completes the text with the most logical and precise word or phrase?'
const STD = 'Which choice completes the text so that it conforms to the conventions of Standard English?'
const TRANS = 'Which choice completes the text with the most logical transition?'
const INF = 'Which choice most logically completes the text?'
const SYN = 'Which choice most effectively uses relevant information from the notes to accomplish this goal?'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 's1-rw1-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Giant tube worms live beside hot-water vents on the ocean floor, where no sunlight reaches. They have no mouth or gut. Instead, bacteria living inside their bodies ______ chemicals from the vent water into food that the worms can use.",
    prompt: WIC,
    choices: ["reject", "convert", "pollute", "delay"], answer: 1,
    explanation: "The bacteria supply the worms with food, so the blank needs a word meaning change into something usable: \"convert.\" \"Reject,\" \"pollute,\" and \"delay\" do not describe how chemicals could become food."
  },
  {
    id: 's1-rw1-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "The following text is adapted from a short story.\n\nBefore dawn, the whole town of Port Alder smelled of salt and diesel. Old Tomasz stood at the end of the pier, ______ the sky for any sign of bad weather, and at last decided that the nets could go out.",
    prompt: WIC,
    choices: ["ignoring", "painting", "studying", "forgetting"], answer: 2,
    explanation: "Tomasz is looking for signs of weather before deciding, so he must be examining the sky carefully: \"studying.\" \"Ignoring\" and \"forgetting\" contradict his search for signs, and \"painting\" does not fit the situation."
  },
  {
    id: 's1-rw1-03', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "Many industrial cities of the nineteenth century grew so quickly that their street layouts were ______ rather than planned: lanes were laid wherever a factory or a row of cottages happened to appear, with no overall design guiding the pattern.",
    prompt: WIC,
    choices: ["regulated", "haphazard", "symmetrical", "ornamental"], answer: 1,
    explanation: "The text contrasts the layouts with \"planned\" ones and says streets appeared wherever buildings did, so they were \"haphazard.\" \"Regulated\" and \"symmetrical\" suggest the very planning the text rules out, and \"ornamental\" is about decoration, not layout."
  },
  {
    id: 's1-rw1-04', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'medium',
    passage: "Traditional carpenters in many parts of Japan joined timbers without nails, cutting interlocking notches so that the beams hold one another in place. Architect Emi Sakurai points out that this method does more than avoid metal fasteners. Because such joints can flex slightly, she explains, a wooden frame can sway during an earthquake instead of snapping, and she believes modern designers have much to learn from the technique.",
    prompt: "Which choice best states the main purpose of the text?",
    choices: [
      "To criticize the use of metal fasteners in modern buildings",
      "To describe a traditional building technique and an architect's view of why it deserves attention today",
      "To trace how Japanese carpentry changed over several centuries",
      "To compare earthquake damage in wooden buildings and in concrete buildings"
    ], answer: 1,
    explanation: "The text describes nail-free joinery, gives a benefit (flexing during earthquakes), and reports Sakurai's view that designers should learn from it. Choice A overstates the point about metal, and choices C and D describe comparisons and histories the text never develops."
  },
  {
    id: 's1-rw1-05', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'medium',
    passage: "Text 1\nMarine biologist Teodor Lindahl argues that deep-sea fish glow mainly to find mates. Among most of the glowing species he examined, males and females carry differently arranged light patterns, which he takes to be signals that help individuals recognize one another in the dark.\n\nText 2\nBiologist Ayesha Nwosu accepts that glowing can help fish find mates but notes that in the species she studied, males and females glow identically, and the light comes only from the underside of the body, matching the faint light filtering down from above.",
    prompt: "Based on the texts, how would Nwosu (Text 2) most likely respond to Lindahl's claim in Text 1?",
    choices: [
      "She would argue that deep-sea fish do not actually produce their own light.",
      "She would insist that males and females of every glowing species carry different light patterns.",
      "She would agree that mate-finding may explain glowing in some species but suggest that it is not the only function of the light.",
      "She would claim that camouflage explains the glowing of every deep-sea fish, including those Lindahl studied."
    ], answer: 2,
    explanation: "Nwosu grants that glowing can help fish find mates, but identical glow in both sexes and underside lighting point her toward another function, camouflage. Choice D overreaches by applying camouflage to every species, and choices A and B contradict what her text says."
  },
  {
    id: 's1-rw1-06', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'hard',
    passage: "Although the city's founders praised their grid plan as rational and egalitarian, later historians have argued that its apparent neutrality was ______. By dividing the district into lots of identical size, the plan ignored the very different needs of the farmers, merchants, and craftworkers who were meant to live there.",
    prompt: WIC,
    choices: ["unassailable", "provisional", "unprecedented", "illusory"], answer: 3,
    explanation: "The historians' argument is that the plan only seemed neutral while actually disregarding different groups' needs, so its neutrality was \"illusory.\" \"Unassailable\" says the opposite, \"provisional\" means temporary, and \"unprecedented\" means never done before, which the text does not address."
  },
  {
    id: 's1-rw1-07', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'hard',
    passage: "The following text is adapted from a short story.\n\nThe cannery whistle had not blown in eleven years, but Odalys still woke at the hour it used to, and lay listening. The town had grown quiet around its absence the way a mouth grows around a missing tooth, the tongue forever returning to the gap. She rose, put the kettle on, and did not look toward the boats.",
    prompt: "Which choice best describes the function of the second sentence in the text as a whole?",
    choices: [
      "It uses a comparison to show that the town is still shaped by something that is gone.",
      "It explains the reasons the cannery stopped operating.",
      "It shows that Odalys resents the neighbors who remain in town.",
      "It contrasts the town's former noise with the calm it has enjoyed since."
    ], answer: 0,
    explanation: "The missing-tooth comparison suggests that the town, like a tongue returning to a gap, keeps being drawn back to the lost whistle. The sentence gives no reasons for the closure (B), no resentment of neighbors (C), and treats the quiet as a lack rather than an enjoyed calm (D)."
  },

  // ---------- Information and Ideas ----------
  {
    id: 's1-rw1-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "Sea cucumbers lie on the seafloor and swallow sand and mud, digesting the bits of organic matter in it and releasing the cleaned sand. Researchers estimate that a large population can process many tons of sediment in a year. This constant sifting recycles nutrients and keeps waste from building up, which helps keep the surrounding habitat healthy for other animals.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Sea cucumbers are the most numerous animals on the seafloor.",
      "Sea cucumbers are harmed by sand and mud in their habitat.",
      "Sea cucumbers live only in places where the seafloor is sandy.",
      "Sea cucumbers support healthy seafloor habitats by processing sediment and recycling nutrients."
    ], answer: 3,
    explanation: "The text describes how sea cucumbers sift sediment and explains that this recycles nutrients and keeps the habitat healthy. Choices A, B, and C make claims about numbers, harm, and range that the text never supports."
  },
  {
    id: 's1-rw1-09', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'easy',
    passage: "Marine biologist Ingrid Solberg proposes that, among cold-water fish, species that live at greater depths take longer to reach maturity.",
    figure: {
      kind: 'table', title: 'Depth and age at maturity for four fish species',
      headers: ['Species', 'Typical depth (m)', 'Age at maturity (years)'],
      rows: [['P', '100', '3'], ['Q', '400', '7'], ['R', '900', '15'], ['S', '1,400', '28']]
    },
    prompt: "Which choice most effectively uses data from the table to support Solberg's proposal?",
    choices: [
      "The shallowest species takes the longest time to reach maturity.",
      "Age at maturity rises with depth, from 3 years at 100 m to 28 years at 1,400 m.",
      "Two of the four species reach maturity in fewer than 10 years.",
      "Species R and Species S both typically live deeper than 500 m."
    ], answer: 1,
    explanation: "Solberg links greater depth to later maturity, and choice B shows age at maturity climbing as depth increases. Choice A is false. Choices C and D are true but do not relate depth to age at maturity."
  },
  {
    id: 's1-rw1-10', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'medium',
    passage: "Historian Elin Torvald notes that when the city of Varnholt demolished its fortified walls in the 1860s, planners replaced them with a ring of wide boulevards. The boulevards eased traffic and gave the growing city room to expand. Torvald emphasizes, however, that they also had a symbolic role: lined with theaters and public offices, they announced that Varnholt now saw itself as open to the world rather than defensive.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "The new boulevards made traffic in Varnholt worse than it had been inside the walls.",
      "Varnholt's planners tore down the walls because the city faced a threat of invasion.",
      "Torvald believes that Varnholt should have preserved its walls as historic monuments.",
      "Replacing Varnholt's walls with boulevards met practical needs while also expressing a new civic self-image."
    ], answer: 3,
    explanation: "The text lists practical benefits (traffic, room to grow) and then Torvald's point that the boulevards also symbolized an open, outward-looking city. Choices A, B, and C introduce traffic problems, an invasion threat, and a preservation opinion that the text does not mention."
  },
  {
    id: 's1-rw1-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'medium',
    passage: "Urban planner Nilufar Haidari hypothesizes that when a city opens a new rapid-transit line, the closer a home is to a station, the larger the increase in its price. She compared price increases for homes at four distances from stations on a new line.",
    figure: {
      kind: 'bar', title: 'Increase in home prices after a transit line opened', xLabel: 'Distance from nearest station', yLabel: 'Price increase (%)',
      points: [{ x: 'Within 0.25 km', y: 18 }, { x: '0.5 km', y: 12 }, { x: '1 km', y: 7 }, { x: '2 km', y: 2 }]
    },
    prompt: "Which choice most effectively uses data from the graph to support Haidari's hypothesis?",
    choices: [
      "Homes within 0.25 km of a station rose in price by 18%.",
      "None of the four groups of homes rose in price by more than 20%.",
      "Price increases shrank as distance from a station grew, from 18% within 0.25 km to 2% at 2 km.",
      "Homes 0.5 km and 1 km from a station rose in price by 12% and 7%, respectively."
    ], answer: 2,
    explanation: "Haidari's hypothesis relates distance to price increase, and only choice C reports both ends of the pattern and shows the increase falling as distance grows. Choices A, B, and D give accurate figures but never compare groups across distances."
  },
  {
    id: 's1-rw1-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Textual)', difficulty: 'medium',
    passage: "Marine ecologist Kenji Aarons hypothesizes that barnacles on a rocky shore crowd into crevices mainly to avoid drying out at low tide, not to escape predators.",
    prompt: "Which finding, if true, would most directly support Aarons's hypothesis?",
    choices: [
      "Predatory snails were common on the rocks near the crevices.",
      "Barnacles inside crevices grew more slowly than barnacles on open rock.",
      "Barnacles crowded into crevices more on days with hot, dry low tides than on days with cool, damp ones, including in areas where no predators lived.",
      "Nearly every rock on the shore contained at least one crevice."
    ], answer: 2,
    explanation: "Choice C shows crevice crowding rising with dryness and persisting where predators are absent, which supports drying as the cause rather than predation. Choice A would, if anything, favor the predator explanation, and choices B and D do not bear on why barnacles enter crevices."
  },
  {
    id: 's1-rw1-13', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Architects of the 1930s often assumed that fully glazed office towers would feel open and bright. But occupant surveys of one such tower found that workers on its sunny side kept their blinds shut nearly all day to cut glare, and measurements showed that the light inside was dimmer there than in a similar tower with smaller windows. This suggests that, at least for sun-facing walls, ______",
    prompt: INF,
    choices: [
      "glass should be avoided in all office buildings.",
      "workers generally prefer dim offices to bright ones.",
      "blinds are the most efficient way to keep a building cool.",
      "adding more glass does not necessarily increase the natural light that occupants actually get."
    ], answer: 3,
    explanation: "Because glare led workers to close the blinds, the larger windows ended up giving less usable light than smaller ones, so more glass does not guarantee more light. Choice A overgeneralizes to all offices, and choices B and C attribute preferences or cooling claims the passage never makes."
  },
  {
    id: 's1-rw1-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Researchers placed identical baited cameras at a depth of 800 meters in two basins. In the first basin, scavenging amphipods reached the bait within minutes. In the second basin, where the water just above the seafloor holds very little oxygen, no amphipods arrived in six hours, though a few fish known to tolerate low oxygen did. Because the bait and depth were the same at both sites, the researchers suggest that the difference in scavenger arrivals most likely reflects ______",
    prompt: INF,
    choices: [
      "the difference in oxygen levels near the seafloor.",
      "differences in how long the bait stayed fresh.",
      "a lack of scavenging animals of any kind in the second basin.",
      "an effect of the cameras on amphipod behavior."
    ], answer: 0,
    explanation: "Bait and depth were controlled, and the one condition that differs is oxygen, which the fish arriving at the second site were known to tolerate. Choice C is contradicted by the fish that arrived, and choices B and D describe factors that were the same at both sites."
  },

  // ---------- Standard English Conventions ----------
  {
    id: 's1-rw1-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Every morning the fishers of the cove sort their catch into three ______ fish to sell fresh, fish to salt, and fish to keep for themselves.",
    prompt: STD,
    choices: ["groups, and", "groups;", "groups", "groups:"], answer: 3,
    explanation: "A colon correctly introduces the list that explains the three groups. A comma with \"and,\" a semicolon (which must join two independent clauses), or no punctuation at all would each create an error."
  },
  {
    id: 's1-rw1-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "The giant squid, a deep-sea ______ has eyes as large as dinner plates, which help it detect the faint glow of other animals in the dark.",
    prompt: STD,
    choices: ["predator", "predator,", "predator;", "predator:"], answer: 1,
    explanation: "The phrase \"a deep-sea predator\" is an interruption that began with a comma after \"squid,\" so a closing comma is needed before the verb \"has.\" Without it, or with a semicolon or colon, the sentence is incorrectly punctuated."
  },
  {
    id: 's1-rw1-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'easy',
    passage: "At the end of each day, the nets that Ines mends on the dock ______ stiff with dried salt, and she hangs them in the shed to soften.",
    prompt: STD,
    choices: ["are", "is", "being", "was"], answer: 0,
    explanation: "The subject is the plural \"nets,\" and the sentence is in the present tense, so \"are\" is correct. \"Is\" and \"was\" do not agree with the subject (and \"was\" shifts tense), and \"being\" leaves the sentence without a finite verb."
  },
  {
    id: 's1-rw1-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "Many ancient Roman towns were laid out around two main streets that crossed at right ______ intersection became the forum, where citizens gathered to trade and debate.",
    prompt: STD,
    choices: ["angles, the", "angles; the", "angles the", "angles, and, the"], answer: 1,
    explanation: "Two independent clauses are joined here, so a semicolon is correct. A comma alone creates a comma splice, no punctuation creates a run-on, and the extra commas in the last choice are unneeded."
  },
  {
    id: 's1-rw1-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "By the time the suspension bridge opened in 1931, the ferry service that had carried commuters across the river for a century ______ been discontinued.",
    prompt: STD,
    choices: ["had", "has", "would", "having"], answer: 0,
    explanation: "The discontinuation came before the 1931 opening, which is in the past, so the past perfect \"had been\" is correct. \"Has\" is present perfect, \"would been\" is not a valid form, and \"having been\" would leave the sentence without a main verb."
  },
  {
    id: 's1-rw1-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'hard',
    passage: "The museum's most valuable object, a chart that a sailor drew in the 1700s, when most coastlines were only roughly ______ was found in a fisherman's attic.",
    prompt: STD,
    choices: ["mapped", "mapped;", "mapped,", "mapped\u2014"], answer: 2,
    explanation: "The appositive \"a chart that a sailor drew...\" begins after a comma and must end with a matching comma before the verb \"was found.\" Leaving it off, or using a semicolon or a dash, leaves the interruption improperly bounded."
  },
  {
    id: 's1-rw1-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "The variety of species living in the tide pools along this stretch of coast, many of them found nowhere else on the continent, ______ drawn researchers since the 1920s.",
    prompt: STD,
    choices: ["have", "has", "are", "having"], answer: 1,
    explanation: "The subject is the singular \"variety,\" not the plural nouns in the interrupting phrases, so the singular \"has\" is correct. \"Have\" and \"are\" agree with the nearby plural words instead, and \"having\" leaves the sentence without a main verb."
  },

  // ---------- Expression of Ideas ----------
  {
    id: 's1-rw1-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "Adult barnacles spend their lives fixed to a single spot on a rock or a hull. ______ their larvae drift freely through open water, sometimes for weeks, before settling.",
    prompt: TRANS,
    choices: ["However,", "Therefore,", "For example,", "Similarly,"], answer: 0,
    explanation: "The adults are fixed in place while the larvae drift, a contrast that \"However\" signals. \"Therefore\" and \"For example\" do not fit a contrast, and \"Similarly\" suggests the two stages are alike."
  },
  {
    id: 's1-rw1-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'easy',
    passage: "While researching a topic, a student has taken the following notes:\n• The town of Cape Wren has fished for cod since the 1600s.\n• Cod catches off Cape Wren fell sharply in the 1990s.\n• In 1998, the town's fishers agreed to limits on how much cod they could catch.\n• By 2015, cod numbers near Cape Wren had partly recovered.\n• The town also holds a summer festival each year.",
    prompt: "The student wants to explain how catch limits affected the cod near Cape Wren. " + SYN,
    choices: [
      "After Cape Wren's fishers agreed to catch limits in 1998, cod numbers, which had fallen sharply in the 1990s, had partly recovered by 2015.",
      "Cape Wren has fished for cod since the 1600s, and the town also holds a summer festival each year.",
      "Cod catches off Cape Wren fell sharply in the 1990s.",
      "The town of Cape Wren has fished for cod since the 1600s, and in 1998 its fishers agreed to limits on their catch."
    ], answer: 0,
    explanation: "Only choice A connects the 1998 limits to the decline before them and the partial recovery after them. Choice D mentions the limits but not their result, and choices B and C leave out the limits altogether."
  },
  {
    id: 's1-rw1-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "The planners of the new town wanted residents to be able to walk to shops, schools, and work. ______ they placed housing, stores, and a small factory district within a ten-minute walk of one another.",
    prompt: TRANS,
    choices: ["Even so,", "By contrast,", "Meanwhile,", "To that end,"], answer: 3,
    explanation: "The second sentence describes the means by which the planners pursued the goal stated in the first, so \"To that end\" fits. \"Even so\" and \"By contrast\" signal opposition, and \"Meanwhile\" signals simultaneous but unrelated events."
  },
  {
    id: 's1-rw1-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'hard',
    passage: "Local fishers initially opposed the creation of a marine reserve, fearing that closing the richest waters would shrink their catch. ______ within a decade, catches in the waters just outside the reserve had risen, as larger fish from inside swam out across its boundary.",
    prompt: TRANS,
    choices: ["As it turned out,", "In other words,", "For instance,", "Likewise,"], answer: 0,
    explanation: "The first sentence gives the fishers' fear and the second reports the opposite outcome, which \"As it turned out\" introduces. \"In other words\" and \"Likewise\" present the second sentence as a restatement or parallel, and \"For instance\" presents it as an example of the fear."
  },
  {
    id: 's1-rw1-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n• The Halden Pavilion was completed in 1962 in the city of Brennmoor.\n• Its roof is a single concrete shell only 7 centimeters thick that spans 60 meters.\n• Architect Sunniva Rask designed the roof by testing shapes with hanging chains.\n• A hanging chain forms a curve that, when turned upside down, carries weight in pure compression.\n• The pavilion hosts a weekly market.",
    prompt: "The student wants to explain how the architect made a very thin roof possible. " + SYN,
    choices: [
      "Completed in 1962, the Halden Pavilion in Brennmoor has a roof of concrete only 7 centimeters thick that spans 60 meters.",
      "Architect Sunniva Rask designed the roof of the Halden Pavilion, which hosts a weekly market in Brennmoor.",
      "The roof of the Halden Pavilion spans 60 meters, which is much wider than the 7 centimeters of its thickness.",
      "Sunniva Rask tested shapes with hanging chains, whose curve, turned upside down, carries weight in pure compression, so the Halden Pavilion's concrete roof could be only 7 centimeters thick across 60 meters."
    ], answer: 3,
    explanation: "The goal is to explain how, and only choice D gives the method (chain testing) and the principle (pure compression) that allow the thin span. Choices A and C describe the roof's dimensions without any explanation, and choice B names the architect but not her method."
  },
  {
    id: 's1-rw1-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n• Hagfish and lampreys are both jawless fish.\n• Hagfish live only in salt water, while most lampreys spawn in fresh water.\n• When attacked, a hagfish releases slime that swells into a thick gel in seawater and can clog a predator's gills.\n• Many adult lampreys attach to other fish and feed on their blood.",
    prompt: "The student wants to contrast how hagfish and many lampreys deal with other fish. " + SYN,
    choices: [
      "Hagfish and lampreys are both jawless fish, though hagfish live only in salt water.",
      "When attacked, a hagfish releases slime that swells into a thick gel and can clog a predator's gills.",
      "Whereas a hagfish defends itself against predators with slime that gels in seawater, many adult lampreys attach to other fish and feed on their blood.",
      "Hagfish live only in salt water, but most lampreys spawn in fresh water."
    ], answer: 2,
    explanation: "The goal is a contrast in how each animal deals with other fish, and choice C sets the hagfish's defensive slime against the lampreys' blood feeding. Choice B covers only the hagfish, while choices A and D contrast habitat and classification rather than interactions with other fish."
  },
] satisfies Question[]
