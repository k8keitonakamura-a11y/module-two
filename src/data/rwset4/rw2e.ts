import type { Question } from '../../types'

const WIC = 'Which choice completes the text with the most logical and precise word or phrase?'
const STD = 'Which choice completes the text so that it conforms to the conventions of Standard English?'
const TRANS = 'Which choice completes the text with the most logical transition?'
const INF = 'Which choice most logically completes the text?'
const SYN = 'While researching a topic, a student has taken the following notes:\n\n'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 's4-rw2e-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "A meerkat on sentry duty climbs onto a rock and scans the sky for hawks. At the first sign of danger it gives a sharp bark, ______ the rest of the group to dash for the nearest burrow.",
    prompt: WIC,
    choices: ["preventing", "forbidding", "delaying", "prompting"], answer: 3,
    explanation: "The bark is a warning, and the group responds by running for cover, so the bark \"prompts\" that action. \"Preventing,\" \"forbidding,\" and \"delaying\" all describe stopping the dash, which is the opposite of what a warning bark accomplishes."
  },
  {
    id: 's4-rw2e-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Demographers who study the town of Marlow report that its population has been steadily ______ for twenty years. Births have declined, and many young adults have left for jobs elsewhere, so the town now has about 6,500 residents, down from 8,000.",
    prompt: WIC,
    choices: ["expanding", "fluctuating", "stabilizing", "dwindling"], answer: 3,
    explanation: "The population fell from 8,000 to 6,500 because of fewer births and departures, so \"dwindling\" fits. \"Expanding\" is the opposite, \"stabilizing\" implies no change, and \"fluctuating\" implies rising and falling, but the text describes a steady decline."
  },
  {
    id: 's4-rw2e-03', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "Sculptor Ngozi Adeyemi's bronze figure of a fisherman is intentionally ______. Instead of polishing the metal to a high shine, she left its surface rough and pitted, so that the statue resembles a piece of weathered driftwood.",
    prompt: WIC,
    choices: ["ornate", "glossy", "rugged", "delicate"], answer: 2,
    explanation: "A rough, pitted surface that looks like driftwood is best described as \"rugged.\" \"Glossy\" contradicts the decision not to polish the metal, and \"ornate\" and \"delicate\" describe elaborate or fragile qualities that the text does not suggest."
  },
  {
    id: 's4-rw2e-04', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "The following text is from an original poem.\n\nAt dusk she kneels between the bean rows,\nher knuckles dark with soil, her back\nstill bent from the day's other labor—\nthe ledgers, the crowded bus. The vines\nmake no demands. Their green quiet is a ______,\nand she works until the light is gone.",
    prompt: WIC,
    choices: ["refuge", "burden", "rival", "puzzle"], answer: 0,
    explanation: "The speaker contrasts the demanding office day with vines that \"make no demands\" and a \"green quiet\" she stays in until dark, so the garden is a \"refuge.\" A \"burden\" or \"rival\" would suggest more pressure, and nothing in the lines presents the garden as a \"puzzle.\""
  },
  {
    id: 's4-rw2e-05', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'easy',
    passage: "Demographers often summarize how many children women are having in a single number called the total fertility rate. It estimates the average number of children a woman would have over her lifetime if current birth patterns continued. In countries with low death rates, a rate of about 2.1 is generally considered the \"replacement level,\" at which a population holds steady without immigration. Rates well below that level suggest that a population will eventually shrink.",
    prompt: "Which choice best states the main purpose of the text?",
    choices: [
      "To argue that governments should take steps to raise fertility rates",
      "To compare the fertility rates of several different countries",
      "To explain what a demographic measure represents and what its value can indicate",
      "To criticize demographers for relying on a single number"
    ], answer: 2,
    explanation: "The text defines the total fertility rate and then explains what rates at and below replacement level signal, so its purpose is to explain a measure and its meaning. It does not take a policy position (A), compare countries (B), or criticize demographers (D)."
  },
  {
    id: 's4-rw2e-06', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'medium',
    passage: "Naturalists have long said that vampire bats share meals with hungry roostmates, but the claim rested on scattered anecdotes. In a captive colony, biologist Camila Ferreira kept individual bats from feeding overnight and recorded which roostmates offered them blood. Bats that had been fed by a particular roostmate before were far more likely to feed that roostmate in return.",
    prompt: "Which choice best describes the function of the second sentence in the overall structure of the text?",
    choices: [
      "It offers a counterexample to the claim introduced in the first sentence.",
      "It describes how a researcher tested a claim that had previously rested on anecdotes.",
      "It defines a technical term that the rest of the text relies on.",
      "It summarizes the results of the research that the text describes."
    ], answer: 1,
    explanation: "The first sentence presents an anecdotal claim, and the second explains the controlled procedure Ferreira used to test it; the results come in the third sentence. The second sentence does not contradict the claim (A), define a term (C), or report results (D)."
  },
  {
    id: 's4-rw2e-07', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'medium',
    passage: "Text 1\nArt historian Delphine Okoro argues that public sculpture belongs in crowded plazas and transit hubs, where the greatest number of people will encounter it. A work seen by thousands of people each day, she contends, does more to shape a city's identity than one tucked away in a quiet park.\n\nText 2\nLandscape designer Tomás Idowu accepts that audience size matters, but he observed that people crossing a busy plaza almost never stop for the sculptures there. Viewers lingered far longer, he found, over works set in quieter gardens. Reach, he suggests, is not the same thing as engagement.",
    prompt: "Based on the texts, how would Idowu (Text 2) most likely respond to Okoro's claim in Text 1?",
    choices: [
      "By noting that the number of people who pass a sculpture does not guarantee that they will look at it closely",
      "By arguing that sculptures should be removed from public spaces altogether",
      "By agreeing that the size of the audience is the only fair measure of a sculpture's influence",
      "By claiming that quiet gardens are visited by more people each day than busy plazas are"
    ], answer: 0,
    explanation: "Idowu says reach is not engagement, which directly answers Okoro's assumption that more passersby means more influence. Choice B and choice C contradict his view, and choice D asserts a visitor count that neither text provides."
  },

  // ---------- Information and Ideas ----------
  {
    id: 's4-rw2e-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "The following text is from an original poem.\n\nMy father pruned the pear tree every March,\nnot hurrying, as if the tree could wait\non his decision. He cut away the crossing limbs\nand told me: leave the shape that lets the light in.\nI have carried the shears since. I am slower now,\nand in the white blossom I see him.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "The speaker regrets never having learned how to prune a tree.",
      "Pear trees must be pruned in March if they are to produce blossom.",
      "The speaker resents the work of tending a garden alone.",
      "The speaker continues a father's gardening habit and finds in it a way of remembering him."
    ], answer: 3,
    explanation: "The speaker has \"carried the shears\" since the father's lessons and sees him in the blossom, so the poem is about continuing a practice as a form of remembrance. Nothing suggests regret (A) or resentment (C), and the poem is not a guide to when pruning is required (B)."
  },
  {
    id: 's4-rw2e-09', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "When the city installed Kofi Mensah's stainless-steel sculpture of a spiral ribbon outside the library, some residents complained that it looked cold. But Mensah designed the surface to reflect the sky, so the sculpture's appearance shifts with the weather: silver on clear days, gray beneath clouds, and glowing orange at sunset. Many residents now say they glance at it to see what the sky is doing.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Public sculptures should be made of stainless steel rather than stone.",
      "Mensah redesigned his sculpture after residents complained about it.",
      "The library has become more popular since the sculpture was installed.",
      "A sculpture that some residents first disliked has won appreciation because its surface changes with the sky."
    ], answer: 3,
    explanation: "The text moves from early complaints to the sculpture's reflective, changing surface and the residents' later fondness for it. Mensah designed the surface from the start, so he did not redesign it (B), and the text says nothing about library visits (C) or a preference for steel (A)."
  },
  {
    id: 's4-rw2e-10', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'medium',
    passage: "Demographer Aisha Torrens hypothesizes that, among the towns in her region, those with an older population have fewer children living in them.",
    figure: {
      kind: 'table', title: 'Median age and children per 100 households, four towns',
      headers: ['Town', 'Median age (years)', 'Children under 15 per 100 households'],
      rows: [['Brinley', '29', '142'], ['Calloway', '36', '108'], ['Dunmore', '42', '81'], ['Eastfield', '48', '57']]
    },
    prompt: "Which choice most effectively uses data from the table to support Torrens's hypothesis?",
    choices: [
      "Median age in the four towns ranges from 29 years to 48 years.",
      "Brinley, with a median age of 29, has 142 children per 100 households, while Eastfield, with a median age of 48, has 57.",
      "Calloway has a lower median age than Dunmore.",
      "Brinley has the most children per 100 households of the four towns, at 142."
    ], answer: 1,
    explanation: "The hypothesis links median age to the number of children, and only choice B gives both measures for the youngest and oldest towns, showing fewer children where the median age is higher. Choices A, C, and D report accurate figures but do not connect age to the number of children."
  },
  {
    id: 's4-rw2e-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'medium',
    passage: "Zoologist Rhea Kandel hypothesizes that ground squirrels spend less of their time scanning for predators when more squirrels are foraging together.",
    figure: {
      kind: 'bar', title: 'Time spent scanning for predators', xLabel: 'Number of squirrels foraging together', yLabel: 'Percent of time scanning',
      points: [{ x: '1', y: 48 }, { x: '2', y: 35 }, { x: '4', y: 22 }, { x: '8', y: 14 }]
    },
    prompt: "Which choice most effectively uses data from the graph to support Kandel's hypothesis?",
    choices: [
      "Squirrels foraging alone spent 48% of their time scanning, compared with 14% for squirrels foraging in groups of eight.",
      "Squirrels foraging in groups of four spent 22% of their time scanning.",
      "Squirrels foraging alone spent 48% of their time scanning, which is nearly half of their time.",
      "The groups observed ranged in size from one squirrel to eight squirrels."
    ], answer: 0,
    explanation: "Support requires comparing scanning time at different group sizes, and choice A contrasts the solitary squirrels (48%) with the largest group (14%). Choices B and C give a single value without a comparison, and choice D describes only the range of group sizes."
  },
  {
    id: 's4-rw2e-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Textual)', difficulty: 'medium',
    passage: "Zoologist Ilse Brandvold proposes that the wrestling and chasing of juvenile red foxes is more than amusement: she suggests it lets young foxes rehearse movements that they will later need in order to catch prey.",
    prompt: "Which finding, if true, would most directly support Brandvold's proposal?",
    choices: [
      "Juvenile foxes play more often when they have recently eaten a large meal.",
      "Foxes that played more often as juveniles were more successful at catching prey as adults.",
      "Adult foxes play much less often than juvenile foxes do.",
      "Juvenile foxes tend to play most often in the early morning."
    ], answer: 1,
    explanation: "Brandvold claims that play builds hunting skill, so the strongest support is a link between more juvenile play and better adult hunting success. Choices A, C, and D describe when or how often foxes play, but none connects play to catching prey."
  },
  {
    id: 's4-rw2e-13', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'medium',
    passage: "Demographers distinguish between natural increase, the surplus of births over deaths, and net migration, the difference between the number of people moving in and the number moving out. Over the past decade, the populations of Town A and Town B each grew by 12 percent. In Town A, deaths slightly exceeded births, but many families moved in. In Town B, more residents moved away than arrived, but births far outnumbered deaths. Although the two growth rates are equal, ______",
    prompt: INF,
    choices: [
      "Town A must have had a higher birth rate than Town B.",
      "Town B must have had more residents than Town A at the start of the decade.",
      "the towns grew for opposite reasons: Town A through net migration and Town B through natural increase.",
      "Town A's population will begin to shrink as soon as new families stop arriving."
    ], answer: 2,
    explanation: "Town A's deaths exceeded its births, so its growth must have come from arrivals; Town B lost residents to migration, so its growth must have come from natural increase. Choice A contradicts the data, and choices B and D rest on information the text does not give."
  },
  {
    id: 's4-rw2e-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Biologists studying a colony of ground-dwelling mammals found that individuals give alarm calls much more often when close relatives are feeding nearby than when only unrelated animals are nearby. Calling draws a predator's attention, so callers are attacked more often than silent animals are. The biologists then moved several adults to a distant colony in which none of their relatives lived. If alarm calling functions mainly to protect relatives, the biologists should find that, in the new colony, the moved adults ______",
    prompt: INF,
    choices: [
      "called as often as they had in the original colony, since the risk of being attacked was unchanged.",
      "stopped feeding in open ground, since predators there were more dangerous.",
      "called less often than they had in the original colony, since no relatives stood to benefit from the risk.",
      "called more often than the native residents did, since they were unfamiliar with the local predators."
    ], answer: 2,
    explanation: "Calling is costly to the caller, so if it exists to protect kin, animals surrounded by unrelated neighbors should call less. Choice A would suggest that calling does not depend on relatives, and choices B and D bring in predator danger and unfamiliarity, which the text does not discuss."
  },

  // ---------- Standard English Conventions ----------
  {
    id: 's4-rw2e-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Sculptor Wen Liang spent two years casting the harbor ______ bronze weighs nearly three tons.",
    prompt: STD,
    choices: ["statue, the finished", "statue; the finished", "statue the finished", "statue; and the finished"], answer: 1,
    explanation: "Both parts are independent clauses, so they need a semicolon or a comma with a conjunction. Choice A is a comma splice, choice C is a run-on, and choice D adds a conjunction after a semicolon."
  },
  {
    id: 's4-rw2e-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "The courtyard behind the old warehouse is shared by the two ______ studios, where stone dust drifts out of the doorways every afternoon.",
    prompt: STD,
    choices: ["sculptor's", "sculptors", "sculptors'", "sculptors's"], answer: 2,
    explanation: "The studios belong to two sculptors, so the plural possessive \"sculptors'\" is needed. Choice A is singular possessive, choice B is a plain plural with no possession, and choice D is not a standard form."
  },
  {
    id: 's4-rw2e-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Wolves hunting in deep snow depend on three ______ legs, broad paws, and teamwork.",
    prompt: STD,
    choices: ["advantages: long", "advantages, long", "advantages; long", "advantages long"], answer: 0,
    explanation: "A colon can follow a complete clause to introduce a list that specifies the advantages. A comma (B) or no punctuation (D) leaves the list unattached, and a semicolon (C) must join two independent clauses, but the list is not one."
  },
  {
    id: 's4-rw2e-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Demographer Lucia Ferrante, who studies migration ______ has found that most people who move stay within the same region.",
    prompt: STD,
    choices: ["patterns", "patterns;", "patterns,", "patterns:"], answer: 2,
    explanation: "The phrase \"who studies migration patterns\" interrupts the sentence between the subject and its verb, so it must be closed with a comma to match the comma after \"Ferrante.\" Choices A, B, and D leave the interrupter improperly bounded."
  },
  {
    id: 's4-rw2e-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "The collection of sculptures along the riverfront, which includes a granite whale and several steel birds, ______ visited by thousands of tourists each summer.",
    prompt: STD,
    choices: ["are", "have been", "were", "is"], answer: 3,
    explanation: "The subject is the singular \"collection,\" not the nearer plural nouns inside the interrupting clause, and \"each summer\" calls for the present tense, so \"is\" is correct. The other choices are plural verbs."
  },
  {
    id: 's4-rw2e-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "Walking through the community garden at dawn, ______",
    prompt: STD,
    choices: [
      "the tomato plants glistened with dew.",
      "dew glistened on the tomato plants.",
      "Marta noticed dew glistening on the tomato plants.",
      "the sight of dew on the tomato plants was lovely to Marta."
    ], answer: 2,
    explanation: "The opening phrase must modify the person who is walking, and only \"Marta\" in choice C can do that. In the other choices the phrase illogically modifies plants, dew, or a sight."
  },
  {
    id: 's4-rw2e-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "Beneath the layers of paint on the community center's mural, which volunteers have repainted every decade since 1962, ______ the faint outlines of the original design, sketched in charcoal by the artist.",
    prompt: STD,
    choices: ["lies", "lie", "is lying", "has lain"], answer: 1,
    explanation: "In this inverted sentence the subject is the plural \"outlines,\" which comes after the verb, so a plural verb is needed. \"Lies,\" \"is lying,\" and \"has lain\" are singular and would wrongly agree with \"mural\" or \"volunteers\" nearby."
  },

  // ---------- Expression of Ideas ----------
  {
    id: 's4-rw2e-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "Most bears raise their cubs alone, with the mother providing all of the food and protection. ______ wolf pups are cared for by the entire pack, including adults that are not their parents.",
    prompt: TRANS,
    choices: ["For example,", "By contrast,", "Therefore,", "Likewise,"], answer: 1,
    explanation: "The first sentence describes solitary parenting and the second describes group care, so a contrast transition is needed. \"Likewise\" signals similarity, \"Therefore\" signals a result, and \"For example\" would make wolves an instance of solitary parenting."
  },
  {
    id: 's4-rw2e-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "The sculptor wanted the new fountain to be touched, not just looked at. ______ she chose a smooth, sun-warmed stone and rounded every edge.",
    prompt: TRANS,
    choices: ["Accordingly,", "Nevertheless,", "In contrast,", "Previously,"], answer: 0,
    explanation: "Her choices of smooth stone and rounded edges follow from her wish that people touch the fountain, so \"Accordingly\" fits. \"Nevertheless\" and \"In contrast\" suggest conflict, and \"Previously\" suggests an earlier time."
  },
  {
    id: 's4-rw2e-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "Some outdoor sculptures are made to change as they age. ______ a copper statue slowly turns green as the metal reacts with air and rain.",
    prompt: TRANS,
    choices: ["For instance,", "Instead,", "Still,", "Nonetheless,"], answer: 0,
    explanation: "The second sentence gives an example of a sculpture that changes with age, so \"For instance\" is correct. \"Instead,\" \"Still,\" and \"Nonetheless\" all signal contrast, which the sentences do not have."
  },
  {
    id: 's4-rw2e-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: SYN + "• The Chain Heron is a sculpture that stands at the Port Alder waterfront.\n• Sculptor Lena Moravec welded it from chain recovered from old cargo ships.\n• The sculpture is four meters tall.\n• The chain once held ships against the harbor's docks.\n• Moravec says the heron is meant to honor the dock workers who kept the port running.",
    prompt: "The student wants to explain why the sculptor chose her material. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "The Chain Heron, a four-meter-tall sculpture, stands at the Port Alder waterfront.",
      "Lena Moravec welded The Chain Heron, a four-meter-tall work, from chain recovered from old cargo ships.",
      "The Chain Heron, which stands at the waterfront, is meant to honor the dock workers of Port Alder.",
      "Moravec made The Chain Heron from chain that once held ships against Port Alder's docks, a material linked to the dock workers she meant to honor."
    ], answer: 3,
    explanation: "Choice D connects the material (chain that once held ships at the docks) to the purpose (honoring dock workers), which explains the choice. Choices A and B describe the sculpture but give no reason, and choice C gives the purpose without mentioning the material."
  },
  {
    id: 's4-rw2e-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: SYN + "• Black-tailed prairie dogs live in large colonies called towns.\n• A single prairie dog town can hold hundreds of animals.\n• Prairie dogs greet one another by touching teeth.\n• Hoary marmots live in small family groups of roughly a dozen animals.\n• Hoary marmots dig their burrows on high mountain slopes.",
    prompt: "The student wants to contrast the sizes of the social groups of the two species. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Prairie dogs greet one another by touching teeth, while hoary marmots dig burrows on high mountain slopes.",
      "Both prairie dogs and hoary marmots dig burrows, though the marmots dig theirs on mountain slopes.",
      "Hoary marmots live in family groups on high mountain slopes, where they dig burrows.",
      "A prairie dog town can hold hundreds of animals, whereas hoary marmots live in family groups of roughly a dozen."
    ], answer: 3,
    explanation: "Only choice D gives a group size for each species, which is what a contrast of group sizes requires. Choices A, B, and C discuss greetings and burrow locations, which are unrelated to group size."
  },
  {
    id: 's4-rw2e-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: SYN + "• Demographer Rosa Imanov studied population change in 40 rural counties between 2000 and 2020.\n• Counties that opened a new hospital or college gained 6 percent in population on average.\n• Counties that opened neither lost 9 percent on average.\n• Imanov cautioned that the study cannot show whether the new institutions attracted residents or whether growing counties were simply more likely to build them.\n• The study did not examine urban counties.",
    prompt: "The student wants to summarize the study's main finding while noting that the study cannot establish what caused the difference. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Imanov found that rural counties opening a hospital or college gained 6 percent while those opening neither lost 9 percent, though she cautioned that the study cannot show which came first.",
      "Imanov found that rural counties opening a hospital or college gained 6 percent while those opening neither lost 9 percent, though the study did not examine urban counties.",
      "Imanov's study of 40 rural counties showed that opening a hospital or college attracts new residents, since those counties gained 6 percent on average.",
      "Imanov studied 40 rural counties from 2000 to 2020, and she cautioned that the study cannot show whether growing counties were more likely to build new institutions."
    ], answer: 0,
    explanation: "Choice A states the finding with both figures and includes the caution about causation. Choice B notes a different limitation (urban counties), choice C wrongly claims a cause, and choice D gives the caution but omits the finding."
  },
] satisfies Question[]
