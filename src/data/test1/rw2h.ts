import type { Question } from '../../types'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 't1-rw2h-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Although the black-capped chickadee weighs less than half an ounce, it survives subzero winter nights by lowering its body temperature by as much as 12 degrees Celsius. This ______ strategy conserves energy that the bird would otherwise burn to stay warm through the long night.",
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["unpredictable", "decorative", "economical", "hazardous"], answer: 2,
    explanation: "The passage says the strategy conserves energy, so \"economical\" (saving resources) is the precise fit. \"Hazardous\" is tempting because of the subzero setting, but nothing in the text suggests the strategy is dangerous."
  },
  {
    id: 't1-rw2h-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "Glaciologists once assumed that the interior of a large ice sheet was essentially ______: its flow, they reasoned, changed so slowly that measurements taken a decade apart would look much the same. Satellite records have since shown that sections of such sheets can accelerate dramatically within a single season.",
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["volatile", "inscrutable", "receding", "quiescent"], answer: 3,
    explanation: "The earlier assumption was that the interior changed so little that it looked the same from decade to decade, which is what \"quiescent\" (inactive, at rest) means. \"Volatile\" describes the opposite, and \"receding\" would imply ongoing change."
  },
  {
    id: 't1-rw2h-03', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "Political philosopher Ines Varga argues that most citizens never explicitly agree to be governed. Their consent is instead ______, she claims, inferred from the fact that they remain in the country, obey its laws, and use its public services.",
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["reluctant", "unanimous", "tacit", "arbitrary"], answer: 2,
    explanation: "Consent that is inferred from behavior rather than stated outright is tacit. \"Reluctant\" describes an attitude the passage never mentions, and \"unanimous\" would mean everyone agrees, which is not the point."
  },
  {
    id: 't1-rw2h-04', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'hard',
    passage: "Because a thermoset polymer's strength derives from its tightly cross-linked chains, attempts to reshape it by heating have proved ______: rather than softening, the material chars. Manufacturers therefore must mold the polymer into its final form before the cross-links set.",
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["hazardous", "gradual", "futile", "superfluous"], answer: 2,
    explanation: "Heating fails to soften the material and instead chars it, so the attempts accomplish nothing: they are futile. \"Hazardous\" is not supported, since the text reports a failed result rather than a danger, and \"superfluous\" (unnecessary) does not explain why molding must happen first."
  },
  {
    id: 't1-rw2h-05', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'medium',
    passage: "The following text is adapted from a play.\n\nMARGUERITE: (not looking up from the ledger) You've counted that column three times.\nTOBIAS: I'm being careful.\nMARGUERITE: You're being something. (She closes the book.) Father kept this shop open through two floods and a war, and he never once checked the totals twice.\nTOBIAS: Father had no one to answer to.\nMARGUERITE: He had us.",
    prompt: "Which choice best describes the function of Marguerite's final line (\"He had us\") in the text?",
    choices: [
      "It reveals that Marguerite resents the way her father neglected the family.",
      "It concedes that the shop's finances were riskier than Tobias suggests.",
      "It introduces a new conflict about whether the shop should be closed.",
      "It counters Tobias's claim by suggesting that their father was accountable to his family."
    ], answer: 3,
    explanation: "Tobias says their father answered to no one; Marguerite replies that he answered to his children, directly rebutting the claim. Nothing in the exchange expresses resentment of the father (choice A) or mentions closing the shop (choice C)."
  },
  {
    id: 't1-rw2h-06', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'hard',
    passage: "The following text is from a poem.\n\nI learned the orchard by its absences:\nthe gap where the pear came down in March,\nthe quiet where the bees had been.\nMy mother named each tree for what it gave,\nand I, for what it took—\nthe ladder's fall, the fever summer, the one\nlong night the frost came through.\nStill, I go out in the early light\nand call them by her names.",
    prompt: "Which choice best describes the overall structure of the text?",
    choices: [
      "It contrasts two ways of naming the trees, then shows the speaker returning to the mother's way despite the losses the speaker associates with the orchard.",
      "It lists the orchard's losses in chronological order and ends with the speaker accepting that nothing can be recovered.",
      "It begins by describing the mother's gardening methods and ends with the speaker criticizing them.",
      "It recalls a specific disaster and then explains how the speaker's family prevented it from recurring."
    ], answer: 0,
    explanation: "The mother names trees for what they gave and the speaker for what they took; the final lines (\"Still... call them by her names\") show the speaker adopting the mother's practice anyway. The losses are not presented in chronological order (choice B), and the speaker never criticizes the mother (choice C)."
  },
  {
    id: 't1-rw2h-07', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'hard',
    passage: "Text 1\nArchaeologist Priya Nair contends that the dense cluster of discarded shell fragments at the Harrow Point site shows that its inhabitants lived there year-round. Shellfish harvested in different seasons leave distinct growth-ring patterns, and the fragments display rings from all four seasons, which, she reasons, means the settlement was occupied permanently.\n\nText 2\nArchaeologist Tomas Berg accepts Nair's ring analysis but doubts her conclusion. The shells all come from a single midden that built up over several centuries, he notes, and a group returning briefly each season for generations would leave exactly the same pattern.",
    prompt: "Based on the texts, how would Berg most likely characterize Nair's conclusion about Harrow Point?",
    choices: [
      "As compatible with the evidence but not uniquely supported by it",
      "As invalid because the method she used to determine the season of harvest is unreliable",
      "As unsupported because the shells she analyzed came from a different site",
      "As supported by the evidence only if the midden accumulated within a single season"
    ], answer: 0,
    explanation: "Berg accepts Nair's ring analysis but argues that seasonal visits repeated over generations would produce the same pattern, so her conclusion is possible but not the only explanation. Choice B is wrong because Berg accepts her method, and choice C has no basis in either text."
  },

  // ---------- Information and Ideas ----------
  {
    id: 't1-rw2h-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'medium',
    passage: "For decades, neuroscientists regarded the cerebellum as a structure devoted to coordinating movement. But imaging studies led by Lena Okafor recorded cerebellar activity as volunteers performed tasks that required no movement at all, such as detecting patterns in sequences of words. Okafor suggests that the cerebellum may contribute to cognitive functions like language and planning, though she cautions that the nature of that contribution is still poorly understood.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Okafor's imaging studies have shown that the cerebellum plays little role in coordinating movement.",
      "The cerebellum is primarily a cognitive structure whose functions are now well characterized.",
      "Volunteers in imaging studies perform language tasks more accurately when the cerebellum is active.",
      "New evidence challenges the view that the cerebellum is solely a motor structure, though how it contributes to cognition remains unclear."
    ], answer: 3,
    explanation: "The text reports activity during non-motor tasks, which questions the older view, while stressing that the cognitive role is poorly understood. Choice B overstates the case by calling the functions well characterized, and choice A claims a minor motor role that the text never supports."
  },
  {
    id: 't1-rw2h-09', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'hard',
    passage: "Political philosopher Adaeze Brandt argues that the familiar contrast between negative liberty (freedom from interference) and positive liberty (freedom to pursue one's goals) hides a dependency. Whether an act counts as interference at all, she notes, is settled by institutions: a fence is a barrier to trespassers only because a legal order defines who owns the land. Negative liberty, Brandt concludes, is therefore not the minimal, pre-political condition its defenders often claim but is itself a product of collective arrangements.",
    prompt: "Which choice best states the central idea of the text?",
    choices: [
      "Brandt argues that societies should give positive liberty priority over negative liberty.",
      "Brandt claims that property rights illegitimately restrict the freedom of those who do not own land.",
      "Brandt contends that negative liberty, often portrayed as independent of political structures, in fact depends on them.",
      "Brandt holds that the distinction between negative and positive liberty is too vague to be of any theoretical use."
    ], answer: 2,
    explanation: "Brandt's conclusion is that negative liberty relies on institutions that define interference, so it is not pre-political. Choice D goes too far: she says the contrast hides a dependency, not that it is useless, and she never recommends prioritizing positive liberty (choice A)."
  },
  {
    id: 't1-rw2h-10', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'medium',
    passage: "Ornithologist Dara Whitlock hypothesized that marsh wren nests built close to the water's surface suffer more predation than higher nests, but only in years when predators are abundant. To test this, she compared predation rates on low and high nests across two kinds of years.",
    figure: {
      kind: 'table', title: 'Percent of marsh wren nests preyed upon',
      headers: ['Year type', 'Low nests', 'High nests'],
      rows: [['High-predator years', '62%', '31%'], ['Low-predator years', '18%', '16%']]
    },
    prompt: "Which choice best describes data from the table that support Whitlock's hypothesis?",
    choices: [
      "In high-predator years, low nests (62%) were preyed upon about twice as often as high nests (31%), while in low-predator years the two rates were close (18% and 16%).",
      "Low nests were preyed upon far more often in high-predator years (62%) than in low-predator years (18%).",
      "High nests were preyed upon at rates of 31% in high-predator years and 16% in low-predator years.",
      "In low-predator years, low nests (18%) were preyed upon more often than high nests (16%)."
    ], answer: 0,
    explanation: "The hypothesis has two parts: height matters, but only when predators are abundant. Choice A shows a large height gap in high-predator years and almost none in low-predator years. Choices B and C compare year types, which would be consistent with predators mattering generally and say nothing about nest height."
  },
  {
    id: 't1-rw2h-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'hard',
    passage: "Glaciologist Rune Halvorsen's team proposes that the retreat of Skarn Glacier accelerated sharply after a meltwater lake formed at its terminus in 2004, because water at the ice face melts the glacier from below faster than air does. The team measured how far the terminus retreated each year.",
    figure: {
      kind: 'line', title: 'Annual retreat of the Skarn Glacier terminus', xLabel: 'Year', yLabel: 'Retreat (meters per year)',
      points: [{ x: '2000', y: 12 }, { x: '2002', y: 14 }, { x: '2004', y: 15 }, { x: '2006', y: 31 }, { x: '2008', y: 48 }, { x: '2010', y: 52 }]
    },
    prompt: "Which choice most effectively uses data from the graph to support the team's proposal?",
    choices: [
      "The glacier retreated 12 meters in 2000 and 14 meters in 2002, showing that it was already retreating before the lake formed.",
      "The annual retreat stayed at or below 15 meters through 2004 but exceeded 30 meters in every measurement from 2006 onward.",
      "The annual retreat rose from 12 meters in 2000 to 52 meters in 2010, showing that the glacier retreated faster over time.",
      "The annual retreat increased by a similar amount in each two-year interval, showing steady acceleration."
    ], answer: 1,
    explanation: "The proposal ties acceleration to the lake forming in 2004, so the best evidence shows slow retreat up to 2004 and a jump afterward. Choice C is true but would fit any gradual trend, and choice D is inaccurate: the increases were small before 2006 and large after."
  },
  {
    id: 't1-rw2h-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'hard',
    passage: "Archaeologist Mirela Costa proposes that a ring of twenty-four pits at the Calder site once held timber posts used to track the sun's seasonal movement. Costa acknowledges that a ring of that size will contain some chance alignments with solstice sunrise and sunset directions, so alignment alone proves little; what matters is whether such alignments occur more often than chance predicts.",
    prompt: "Which finding, if true, would most strongly support Costa's proposal?",
    choices: [
      "Traces of decayed timber were found in nearly all of the pits.",
      "The pits at Calder are similar in depth to those in other pit rings in the region.",
      "Statistical analysis shows that the number of pits aligned with solstice sunrise and sunset directions is far greater than would be expected if the pits had been placed at random.",
      "Four of the pits align with solstice directions, a number that calculations show random placement would be expected to produce."
    ], answer: 2,
    explanation: "Costa herself says the key test is whether alignments exceed chance, which choice C provides. Choice A supports the idea that posts existed but not that they tracked the sun, and choice D describes a result consistent with chance, which would not help her case."
  },
  {
    id: 't1-rw2h-13', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'medium',
    passage: "Materials scientist Yusuf Karimi's team found that adding 2 percent graphene by weight to a polymer raised its tensile strength by 40 percent, but adding 8 percent lowered the strength below that of the unmodified polymer. The team attributes the drop to graphene sheets clumping into aggregates that act as weak points. This suggests that the strengthening effect of graphene depends not simply on how much is added but on ______",
    prompt: "Which choice most logically completes the text?",
    choices: [
      "whether the polymer is heated before the graphene is added.",
      "keeping the graphene concentration at or below 2 percent.",
      "how strong the unmodified polymer was to begin with.",
      "how evenly the graphene is distributed within the polymer."
    ], answer: 3,
    explanation: "Clumping is blamed for the weakening, so the benefit must depend on how well the sheets are dispersed. Choice B is too specific: the team tested only 2 and 8 percent, so nothing shows that concentrations between them fail."
  },
  {
    id: 't1-rw2h-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Neuroscientist Wen Zhao's team recorded dopamine neurons in mice learning that a tone predicts a sugar reward. Early in training, the neurons fired when the reward arrived. Once the mice had learned the association, the neurons fired at the tone and stayed quiet when the reward came. On trials when the team withheld the reward after the tone, activity dipped below its resting level at the moment the reward would have arrived. These results suggest that the neurons signal not the reward itself but ______",
    prompt: "Which choice most logically completes the text?",
    choices: [
      "the pleasure the mice experience while they are consuming the reward.",
      "the difference between the reward the mice expected and the reward they actually received.",
      "the sensory properties of the tone that comes before the reward.",
      "the amount of effort the mice must spend to obtain the reward."
    ], answer: 1,
    explanation: "Firing occurs when a reward is unexpected, vanishes when it is fully predicted, and dips when an expected reward is missing, which is the pattern of a signal for expectation versus outcome. Choice A fails because the neurons were silent while the reward was being consumed after learning."
  },

  // ---------- Standard English Conventions ----------
  {
    id: 't1-rw2h-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "The Arctic tern's annual migration is ______ roughly 70,000 kilometers each year, flying from Arctic breeding grounds to Antarctic waters and back.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["extraordinary: the bird travels", "extraordinary, the bird travels", "extraordinary the bird travels", "extraordinary; the bird, travels"], answer: 0,
    explanation: "A colon can follow a complete independent clause to introduce an explanation, which is how the second clause functions here. Choice B is a comma splice, choice C is a run-on, and choice D misplaces a comma between the subject and the verb."
  },
  {
    id: 't1-rw2h-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "The shells from the midden were nearly uniform in size ______ growth rings varied widely, which suggests that they were harvested in different seasons.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: [", however their", "; however their", "; however, their", ", however, their"], answer: 2,
    explanation: "Two independent clauses joined by a conjunctive adverb need a semicolon before it and a comma after it. Choices A and D create comma splices, and choice B omits the comma after \"however.\""
  },
  {
    id: 't1-rw2h-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'hard',
    passage: "The commission's members—two economists, a retired general, and a former judge ______ the proposal after only a single day of deliberation.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["judge, rejected", "judge—rejected", "judge; rejected", "judge: rejected"], answer: 1,
    explanation: "The dash after \"members\" opens an interrupting phrase, so a closing dash is needed to mark where it ends; the commas inside the list make a dash the clearest closing mark. A single comma, semicolon, or colon leaves the opening dash unpaired and separates the subject from its verb."
  },
  {
    id: 't1-rw2h-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'hard',
    passage: "The first ice core drilled by the expedition contained no trace of the volcanic ash layer ______ held ash in a concentration well above what the team had predicted.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["; the second core, however,", ", the second core, however,", " the second core, however,", ": the second core, however,"], answer: 0,
    explanation: "Two complete, closely related clauses can be joined by a semicolon. Choice B is a comma splice and choice C a run-on. A colon (choice D) would require the second clause to explain or illustrate the first, but here it contrasts with it."
  },
  {
    id: 't1-rw2h-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "The collection of tools recovered from the three burial chambers, along with several decorated ceramic vessels, ______ now on display in the regional museum.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["are", "is", "have been", "were"], answer: 1,
    explanation: "The subject is the singular noun \"collection\"; the phrase \"along with several decorated ceramic vessels\" does not make it plural. Choices A, C, and D are plural verbs, and \"were\" also conflicts with the present-time word \"now.\""
  },
  {
    id: 't1-rw2h-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "Having spent two decades measuring the thickness of Antarctic ice shelves, ______",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: [
      "the rapid thinning of the Orrin Shelf surprised glaciologist Rune Halvorsen.",
      "it was the rapid thinning of the Orrin Shelf that surprised glaciologist Rune Halvorsen.",
      "the surprise of glaciologist Rune Halvorsen was the rapid thinning of the Orrin Shelf.",
      "glaciologist Rune Halvorsen was surprised by the rapid thinning of the Orrin Shelf."
    ], answer: 3,
    explanation: "The opening phrase must modify the person who did the measuring, so the glaciologist must be the subject of the main clause. In choices A, B, and C, the phrase would illogically describe the thinning, \"it,\" or the surprise."
  },
  {
    id: 't1-rw2h-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "Among the surviving fragments of the philosopher's lost treatise ______ a single page of marginal notes in which she anticipates her critics' strongest objections.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["are", "have been", "is", "being"], answer: 2,
    explanation: "In this inverted sentence the subject follows the verb: the subject is \"page,\" which is singular, so \"is\" is correct. The plural noun \"notes\" is part of a modifying phrase, which is why \"are\" is tempting, and \"being\" would leave the sentence without a finite verb."
  },

  // ---------- Expression of Ideas ----------
  {
    id: 't1-rw2h-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "Early naturalists believed that swallows spent the winter hibernating underwater in ponds. ______ banding studies later showed that the birds migrate thousands of kilometers south.",
    prompt: "Which choice completes the text with the most logical transition?",
    choices: ["Therefore,", "However,", "Likewise,", "For instance,"], answer: 1,
    explanation: "The second sentence contradicts the early belief, so a contrast transition is needed. \"Therefore\" and \"Likewise\" signal result and similarity, neither of which fits."
  },
  {
    id: 't1-rw2h-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "Adding a small amount of graphene to a polymer can make it much stronger, but adding too much causes the graphene to clump and weaken the material. ______ manufacturers must identify the concentration at which strength peaks before they begin large-scale production.",
    prompt: "Which choice completes the text with the most logical transition?",
    choices: ["Instead,", "Accordingly,", "Even so,", "Similarly,"], answer: 1,
    explanation: "The need to find the optimal concentration follows from the fact that both too little and too much graphene cause problems, so a result transition such as \"Accordingly\" fits. \"Instead\" and \"Even so\" signal contrast, which the sentence does not express."
  },
  {
    id: 't1-rw2h-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'hard',
    passage: "Neuroscientists once believed that adult brains could not generate new neurons. Studies of the hippocampus have complicated this picture, showing that new cells appear throughout life in at least some species. ______ whether adult humans do the same remains disputed, since the methods used in animals cannot be applied directly to human tissue.",
    prompt: "Which choice completes the text with the most logical transition?",
    choices: ["Still,", "In turn,", "Likewise,", "Specifically,"], answer: 0,
    explanation: "The first two sentences move toward the idea that adult neurogenesis occurs, while the third qualifies that by saying the human case is unresolved. \"Still\" marks that qualification; \"Likewise\" and \"Specifically\" imply continuation or elaboration instead."
  },
  {
    id: 't1-rw2h-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: "While researching a topic, a student has taken the following notes:\n• Clark's nutcrackers are birds that live in the mountain forests of western North America.\n• Each autumn, a nutcracker buries tens of thousands of pine seeds in thousands of separate caches.\n• Studies show that the birds relocate most of their caches months later, even under snow.\n• Many of the buried seeds come from whitebark pines.\n• Seeds that the birds never recover often germinate.",
    prompt: "The student wants to explain how the birds' behavior benefits whitebark pines. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Although Clark's nutcrackers relocate most of the whitebark pine seeds they bury, the seeds they never recover often germinate, which helps the trees reproduce.",
      "Clark's nutcrackers, which live in the mountain forests of western North America, bury tens of thousands of seeds in thousands of separate caches each autumn.",
      "Months after burying their caches, Clark's nutcrackers can relocate most of them, even when the caches are covered by snow.",
      "Whitebark pines depend entirely on Clark's nutcrackers, which bury their seeds in thousands of caches."
    ], answer: 0,
    explanation: "Only choice A links the birds' unrecovered caches to germination of whitebark pine seeds, which is the benefit to the trees. Choices B and C describe the birds' behavior without mentioning the benefit, and choice D claims the trees depend \"entirely\" on the birds, which the notes do not say."
  },
  {
    id: 't1-rw2h-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n• Engineers have developed a self-healing polymer embedded with capsules of liquid monomer.\n• A crack ruptures nearby capsules, and the monomer flows into the gap and hardens on contact with an embedded catalyst.\n• No heating or other outside intervention is needed.\n• In tests, damaged samples recovered up to 75 percent of their original strength.\n• The catalyst is used up in the first repair, so a second crack at the same spot does not heal.",
    prompt: "The student wants to present the material's main strength along with its main limitation. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Damaged samples of the self-healing polymer recovered up to 75 percent of their original strength, and no heating or other outside intervention was needed.",
      "When a crack ruptures nearby capsules, the liquid monomer flows into the gap and hardens on contact with an embedded catalyst, a process that the engineers designed for the polymer.",
      "Because the polymer heals without outside intervention, a second crack at the same spot recovers up to 75 percent of the original strength.",
      "Although the polymer can recover up to 75 percent of its original strength without outside intervention, it heals reliably only once at a given spot because the embedded catalyst is used up in the first repair."
    ], answer: 3,
    explanation: "Choice D pairs the strength (substantial recovery without intervention) with the limitation (one reliable repair per spot, because the catalyst is consumed). Choices A and B give only strengths or mechanism, and choice C contradicts the notes by saying a second crack at the same spot heals."
  },
  {
    id: 't1-rw2h-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n• The Veld Hollow site contains a burial mound about 4,000 years old.\n• Archaeologist Anita Sorel's team found a copper dagger among the grave goods.\n• Chemical analysis shows that the copper came from ore deposits roughly 800 kilometers away.\n• No copper sources are known within 300 kilometers of the site.\n• Some researchers think the dagger arrived through long-distance trade; Sorel considers migration a possibility.",
    prompt: "The student wants to explain why the dagger is significant while acknowledging that its journey to the site is uncertain. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "A copper dagger from a burial mound at Veld Hollow was made from ore 800 kilometers away, proving that the people of the region engaged in long-distance trade.",
      "Chemical analysis shows that the copper in a dagger from the Veld Hollow burial mound came from deposits roughly 800 kilometers away, but whether it arrived through trade or with migrants is still debated.",
      "Archaeologist Anita Sorel's team found a copper dagger among the grave goods of a burial mound at Veld Hollow that is about 4,000 years old.",
      "Because no copper sources lie within 300 kilometers of Veld Hollow, the dagger found in its burial mound must have come from somewhere else."
    ], answer: 1,
    explanation: "Choice B gives the finding that makes the dagger significant (a distant ore source) and notes the unresolved question of how it arrived. Choice A overstates the evidence by saying it proves trade, choice C omits the significance, and choice D omits the debate."
  },
] satisfies Question[]
