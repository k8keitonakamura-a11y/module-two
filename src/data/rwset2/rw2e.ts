import type { Question } from '../../types'

const WIC = 'Which choice completes the text with the most logical and precise word or phrase?'
const STD = 'Which choice completes the text so that it conforms to the conventions of Standard English?'
const TRANS = 'Which choice completes the text with the most logical transition?'
const INF = 'Which choice most logically completes the text?'
const SYN = 'Which choice most effectively uses relevant information from the notes to accomplish this goal?'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 's2-rw2e-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Periodical cicadas spend nearly their entire lives underground as nymphs, feeding on sap from tree roots. After thirteen or seventeen years of this ______ existence, they tunnel to the surface in the same few weeks, shed their skins, and fill the forest with song.",
    prompt: WIC,
    choices: ["conspicuous", "boisterous", "gregarious", "concealed"], answer: 3,
    explanation: "The nymphs live underground and are not seen until they emerge, so \"concealed\" fits. \"Conspicuous\" is the opposite, and \"boisterous\" and \"gregarious\" describe loud or social behavior, which the passage places only after the cicadas surface."
  },
  {
    id: 's2-rw2e-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Anthropologists who study food note that a recipe is rarely just a list of steps. In many families, the dish served at a holiday meal is a ______ of identity, linking the cook to the ancestors who prepared it the same way for generations.",
    prompt: WIC,
    choices: ["disguise", "replacement", "symbol", "burden"], answer: 2,
    explanation: "A dish that links a cook to ancestors stands for, or represents, a family's identity, so \"symbol\" is correct. A \"disguise\" would hide identity rather than link it, and \"replacement\" and \"burden\" do not describe a connection to ancestors."
  },
  {
    id: 's2-rw2e-03', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "A potter must let a freshly shaped bowl dry slowly before firing it. If the clay dries too quickly, moisture escapes unevenly and the bowl may ______ or crack, ruining hours of careful work.",
    prompt: WIC,
    choices: ["warp", "glow", "melt", "settle"], answer: 0,
    explanation: "Uneven loss of moisture twists the shape of the clay, and \"warp\" pairs naturally with \"crack\" as a drying defect. Drying does not make clay \"glow\" or \"melt,\" and \"settle\" would not ruin the bowl."
  },
  {
    id: 's2-rw2e-04', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "The following text is from an original poem.\n\nBy two a.m. the avenue has ______ its daytime roar.\nThe buses sleep in rows; the traffic lights\nkeep changing, red to green, for no one there,\na courtesy performed for empty streets.",
    prompt: WIC,
    choices: ["amplified", "shed", "rehearsed", "defended"], answer: 1,
    explanation: "The rest of the stanza shows the street emptied of traffic, so the avenue has \"shed,\" or given up, its noise. \"Amplified\" says the opposite, and \"rehearsed\" and \"defended\" do not make sense with a quiet, empty street."
  },
  {
    id: 's2-rw2e-05', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'easy',
    passage: "Anthropologist Esi Mensah spent a year in a fishing community where meals were cooked over shared outdoor hearths. She observed that families who might otherwise rarely speak gathered around the same fire to wait for the stew, trading news and settling small disputes. Mensah concluded that the communal hearth served less as a place to prepare food than as a place to maintain relationships.",
    prompt: "Which choice best states the main purpose of the text?",
    choices: [
      "To describe an anthropologist's conclusion about the social role of a shared cooking practice",
      "To argue that fishing communities eat better than other communities",
      "To explain how a stew is prepared over an open fire",
      "To suggest that family disputes are best settled outdoors"
    ], answer: 0,
    explanation: "The text reports what Mensah observed at the hearths and her conclusion that they mainly sustain relationships. Choice C mentions a stew but the text never explains how to cook it, and choices B and D claim things the text does not say."
  },
  {
    id: 's2-rw2e-06', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'medium',
    passage: "The following text is from an original poem.\n\nThe subway hums beneath the sleeping streets,\na river running where no river should.\nAbove it, windows go dark one by one,\neach lamp a small apology for the day.\nBut in the all-night bakery on Fifth\na single oven glows, and the baker kneads\nas though the city's morning were a thing\nthat only hands like his could bring about.",
    prompt: "Which choice best describes the overall structure of the text?",
    choices: [
      "It describes a busy city, then shows it growing empty.",
      "It lists several workers in the city and compares their jobs.",
      "It depicts a darkening, sleeping city, then focuses on one lit place where work continues.",
      "It moves from a memory of the baker to a prediction about the morning."
    ], answer: 2,
    explanation: "The first four lines show the city going dark and quiet, and the word \"But\" turns attention to the bakery, where one baker is still working. Choice A reverses the direction, and the poem names only one worker, so B is wrong. D invents a memory and a prediction."
  },
  {
    id: 's2-rw2e-07', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'hard',
    passage: "Text 1\nArchaeologist Nadia Ferreira argues that ancient potters added crushed shell to clay mainly to make cooking pots tougher. In her experiments, pots tempered with shell survived repeated heating over a fire far longer than pots made from clay alone.\n\nText 2\nMaterials scientist Colm Haverty accepts that shell improves toughness but doubts it was the main reason. He notes that potters in several regions used shell even for storage jars that were never placed near a fire, and he suggests the shell may also have made wet clay easier to shape.",
    prompt: "Based on the texts, how would Haverty (Text 2) most likely respond to Ferreira's claim in Text 1 about why potters added shell?",
    choices: [
      "He would argue that shell does not actually make pots tougher.",
      "He would argue that potters never used shell in pots intended for cooking.",
      "He would agree that shell strengthens clay but argue that strength alone does not explain its use.",
      "He would claim that shell was added only to make wet clay easier to shape."
    ], answer: 2,
    explanation: "Haverty \"accepts that shell improves toughness\" but points to storage jars and workability as other motives, so he would partly agree and partly qualify. Choice A contradicts his acceptance, and choice D overstates his tentative suggestion (\"may also\") into an exclusive claim. Nothing in Text 2 says shell was never used in cooking pots."
  },

  // ---------- Information and Ideas ----------
  {
    id: 's2-rw2e-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "Leafcutter ants do not eat the leaves they carry. Instead, they chew the leaves into a pulp and use it to feed a fungus that grows in underground chambers. The ants then eat the fungus. In effect, the colony farms its food, tending the crop, removing mold, and even clipping away fungal growths that threaten to spoil it.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Leafcutter ants cultivate a fungus that serves as their food.",
      "Leafcutter ants avoid eating leaves because leaves are toxic to them.",
      "Underground fungus is a danger to leafcutter ant colonies.",
      "Leafcutter ants are the only insects that grow their own food."
    ], answer: 0,
    explanation: "The passage explains that the ants feed leaf pulp to a fungus and then eat the fungus, which it calls farming. Choice B gives a reason the text never states, C reverses the relationship, and D makes a claim about other insects that the text does not support."
  },
  {
    id: 's2-rw2e-09', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "The following text is from an original poem.\n\nThe last train empties out and, for a while,\nthe platform keeps the shape of all who stood there:\na dropped glove, a paper cup, the warm\nunfinished air that travelers leave behind.\nThe station clock goes on insisting on the hour\nto no one, with the patience of a thing\nthat was built to be looked at, and isn't.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "An empty station at night still bears traces of the people who have just left it.",
      "A traveler regrets having missed the last train of the night.",
      "A station clock is broken and no longer shows the correct time.",
      "A station is being prepared for a crowded morning."
    ], answer: 0,
    explanation: "The poem shows what is left on the platform after the last train, such as a glove, a cup, and \"warm\" air, along with a clock nobody watches. No traveler who missed the train appears, the clock is described as working, and no morning preparation is mentioned."
  },
  {
    id: 's2-rw2e-10', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'easy',
    passage: "Potter Ravi Menon fired identical clay test tiles at four temperatures and measured how much water each tile absorbed. A lower percentage means the clay has fused more completely. Menon hypothesizes that a tile must be fired at 1100 \u00b0C or higher before it absorbs less than 10 percent of its weight in water.",
    figure: {
      kind: 'table', title: 'Water absorption of clay tiles by firing temperature',
      headers: ["Firing temperature (\u00b0C)", "Water absorbed (% of tile weight)"],
      rows: [["900", "18"], ["1000", "14"], ["1100", "9"], ["1200", "3"]]
    },
    prompt: "Which choice best describes data from the table that support Menon's hypothesis?",
    choices: [
      "Tiles fired at 900 \u00b0C and 1000 \u00b0C absorbed 18 percent and 14 percent water, respectively.",
      "Tiles fired at 1100 \u00b0C and 1200 \u00b0C absorbed 9 percent and 3 percent, while tiles fired at 900 \u00b0C and 1000 \u00b0C absorbed 18 percent and 14 percent.",
      "Tiles fired at 1000 \u00b0C absorbed 5 percent less water than tiles fired at 900 \u00b0C.",
      "Tiles fired at 1200 \u00b0C absorbed 3 percent water, which is less than the 14 percent absorbed at 1000 \u00b0C."
    ], answer: 1,
    explanation: "The hypothesis needs both sides of the 1100 \u00b0C threshold: the two hotter tiles fall below 10 percent (9 and 3), and the two cooler tiles stay above it (18 and 14). Choice A gives only the cooler tiles, and choice D skips the 1100 \u00b0C result. Choice C is wrong because 18 minus 14 is 4, not 5."
  },
  {
    id: 's2-rw2e-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'medium',
    passage: "Entomologist Gideon Marlowe counted the moth species caught in light traps at four habitats. Hedgerow and meadow sites contain many native plant species, while pine plantation and cropland sites each contain a single planted species. Marlowe hypothesized that moth species richness would be lower in habitats dominated by one planted species than in habitats with mixed native vegetation.",
    figure: {
      kind: 'bar', title: 'Moth species caught per habitat', xLabel: 'Habitat', yLabel: 'Number of species',
      points: [{ x: 'Hedgerow', y: 48 }, { x: 'Meadow', y: 35 }, { x: 'Pine plantation', y: 19 }, { x: 'Cropland', y: 12 }]
    },
    prompt: "Which choice best describes data from the graph that support Marlowe's hypothesis?",
    choices: [
      "Hedgerow had the most species, 48, and meadow had 35.",
      "Cropland had 12 species, fewer than the 19 found in pine plantation.",
      "The two single-species habitats had 19 and 12 species, while the two mixed-vegetation habitats had 48 and 35.",
      "Pine plantation had 19 species, about half as many as meadow."
    ], answer: 2,
    explanation: "The hypothesis compares single-species habitats (pine plantation and cropland) with mixed-vegetation habitats (hedgerow and meadow), and choice C reports both groups. Choice A mentions only the mixed habitats, and choices B and D compare habitats within or across groups without covering the contrast."
  },
  {
    id: 's2-rw2e-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Textual)', difficulty: 'hard',
    passage: "Anthropologist Teodora Wilk observed that communities whose staple food requires many hours of processing, such as pounding or grinding, tend to eat meals together more often than communities whose staple needs little preparation. She proposes that the explanation is not the length of the processing itself but that long processing is usually done in groups, and that working side by side builds the habit of eating together.",
    prompt: "Which finding, if true, would most directly support Wilk's proposed explanation?",
    choices: [
      "Communities with long-processing staples reported shared meals more often than communities with short-processing staples.",
      "Communities with long-processing staples reported spending more total hours per week on food preparation.",
      "Among communities whose staples require equally long processing, those that process the staple in groups reported shared meals more often than those that process it individually.",
      "Communities that process their staple in groups reported that the work is more enjoyable than solitary work."
    ], answer: 2,
    explanation: "Wilk claims that group work, not processing time, is what matters, so the best evidence holds processing time constant and varies only whether the work is shared. Choice A restates the original correlation, which would also fit a time-based explanation. Choices B and D do not link group processing to shared meals."
  },
  {
    id: 's2-rw2e-13', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'medium',
    passage: "Female fireflies of the genus Photuris answer the flash signals of males of other species by imitating the replies that females of those species give. A male that approaches, expecting a mate, is caught and eaten. Entomologists have found that a Photuris female that eats such a male acquires defensive chemicals that make her unpalatable to spiders, and that she can lure only the males of species whose replies she is able to imitate. Given these findings, a Photuris female able to imitate the replies of many species will most likely ______",
    prompt: INF,
    choices: [
      "be eaten more often by spiders than a female that imitates few species.",
      "avoid the males of other firefly species altogether.",
      "have fewer chances to acquire defensive chemicals than a female that imitates few species.",
      "have more chances to acquire defensive chemicals than a female that imitates few species."
    ], answer: 3,
    explanation: "Imitating more species lets the female lure more kinds of males, and eating those males is how she gets the chemicals that protect her from spiders. So more imitation means more chances to acquire them. Choices A and C reverse that logic, and choice B contradicts the behavior described."
  },
  {
    id: 's2-rw2e-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "In regions where maize is the dominant staple, traditional cooks often soak the kernels in an alkaline solution before grinding them, a step that frees niacin otherwise locked in the grain. Populations that adopted maize without this step suffered from pellagra, a niacin-deficiency disease; those that kept the step did not. Anthropologist Imke Doran notes that cooks in the second group rarely mention niacin or health when asked why they soak the kernels. They say only that tortillas made without soaking taste wrong and fall apart. Doran concludes that the practice was most likely preserved ______",
    prompt: INF,
    choices: [
      "because cooks understood that soaking the kernels prevented a niacin-deficiency disease.",
      "even though soaking made tortillas taste worse and fall apart more easily.",
      "only in regions where physicians had already described pellagra.",
      "because cooks valued its effect on taste and texture, while groups that kept it also happened to avoid pellagra."
    ], answer: 3,
    explanation: "The cooks justify soaking by taste and texture, not health, yet the groups that kept the practice avoided the disease, so the health benefit was real but unintended. Choice A contradicts what cooks say, and choice B reverses their view of the tortillas. Nothing in the passage ties the practice to physicians' descriptions, so C is unsupported."
  },

  // ---------- Standard English Conventions ----------
  {
    id: 's2-rw2e-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Gardeners welcome ladybugs for good ______ beetles feed heavily on aphids, small insects that suck the sap from plants and weaken them.",
    prompt: STD,
    choices: ["reason, the", "reason: the", "reason the", "reason; and the"], answer: 1,
    explanation: "A colon can follow a complete clause to introduce an explanation, and what follows (\"the beetles feed heavily on aphids\") explains the \"good reason.\" Choice A is a comma splice, choice C is a run-on, and choice D wrongly pairs a semicolon with \"and.\""
  },
  {
    id: 's2-rw2e-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "The glaze\u2014a glassy coating made from ground ______ seals the porous clay so that liquids cannot soak through.",
    prompt: STD,
    choices: ["minerals,", "minerals\u2014", "minerals:", "minerals"], answer: 1,
    explanation: "The phrase \"a glassy coating made from ground minerals\" is interrupting information opened by a dash, so it must be closed by a matching dash. A comma, a colon, or no punctuation leaves the interruption unclosed or mismatched."
  },
  {
    id: 's2-rw2e-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "In the high Andes, potatoes have long been preserved by repeated freezing and ______ resulting product, called chuño, can be stored for years.",
    prompt: STD,
    choices: ["drying, the", "drying the", "drying; the", "drying, which the"], answer: 2,
    explanation: "Both sides of the break are independent clauses, which a semicolon can join. A comma alone creates a splice (A), choice B garbles the meaning by making \"the resulting product\" the object of \"drying,\" and choice D leaves \"which the resulting product...\" without a complete main clause."
  },
  {
    id: 's2-rw2e-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "Two termite colonies built mounds near each other, and the ______ shapes differed: one was tall and narrow, the other low and wide.",
    prompt: STD,
    choices: ["mound's", "mounds", "mound", "mounds'"], answer: 3,
    explanation: "The shapes belong to the two mounds, so the plural possessive \"mounds'\" is needed. \"Mound's\" would mean one mound, and \"mounds\" and \"mound\" cannot modify \"shapes\" without possessive marking."
  },
  {
    id: 's2-rw2e-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'easy',
    passage: "The collection of glazed tiles in the museum's east gallery ______ from the fourteenth century and was donated by a family of merchants.",
    prompt: STD,
    choices: ["dates", "date", "have dated", "are dating"], answer: 0,
    explanation: "The subject is the singular \"collection,\" not the plural \"tiles\" in the prepositional phrase, so the verb must be singular. The later verb \"was donated\" confirms a singular subject, and \"dates\" is also the correct simple present form."
  },
  {
    id: 's2-rw2e-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "Since the 1950s, cooks in the region ______ clay cooking pots with metal ones, but many still use clay for special dishes.",
    prompt: STD,
    choices: ["replaced", "were replacing", "replace", "have been replacing"], answer: 3,
    explanation: "\"Since the 1950s\" describes a change that began in the past and continues up to now, which calls for the present perfect progressive \"have been replacing.\" The simple past and past progressive treat the change as finished, and the simple present ignores the starting point."
  },
  {
    id: 's2-rw2e-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "Having fired the vase at too high a temperature, ______",
    prompt: STD,
    choices: [
      "the glaze ran into pools at its base.",
      "the vase's glaze ran into pools at its base.",
      "cracks appeared in the glaze near its base.",
      "the potter found that the glaze had run into pools at its base."
    ], answer: 3,
    explanation: "The opening phrase \"Having fired the vase\" must modify the person who did the firing, so the potter has to be the subject that follows. In choices A, B, and C the glaze or the cracks would be the ones who fired the vase, creating a dangling modifier."
  },

  // ---------- Expression of Ideas ----------
  {
    id: 's2-rw2e-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "Mosquitoes are best known as pests that spread disease and leave itchy bites. ______ they also serve as food for fish, birds, and bats, and the adults of many species help pollinate flowers.",
    prompt: TRANS,
    choices: ["However,", "Therefore,", "For instance,", "Likewise,"], answer: 0,
    explanation: "The first sentence presents mosquitoes as harmful, and the second adds helpful roles, a contrast that calls for \"However.\" \"Therefore\" and \"For instance\" do not fit, because the second sentence is neither a result nor an example of pests."
  },
  {
    id: 's2-rw2e-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "Good pottery clay is plentiful in river valleys, where flowing water has sorted and deposited fine particles for thousands of years. ______ pottery workshops have clustered along rivers in many parts of the world since ancient times.",
    prompt: TRANS,
    choices: ["Meanwhile,", "However,", "For example,", "Consequently,"], answer: 3,
    explanation: "The abundance of clay in river valleys is the cause, and the clustering of workshops there is the effect, so \"Consequently\" is the logical link. \"However\" signals a contrast that is not present, and \"For example\" would require the second sentence to illustrate the first."
  },
  {
    id: 's2-rw2e-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "Many cooks in the West believe that rinsing rice washes away flavor and nutrients. ______ in several rice-eating cultures, rinsing is considered essential, since it removes surface starch that would make the cooked grains clump.",
    prompt: TRANS,
    choices: ["Similarly,", "By contrast,", "As a result,", "In other words,"], answer: 1,
    explanation: "The first sentence gives one group's view of rinsing, and the second gives the opposite view held in other cultures, so \"By contrast\" is correct. \"Similarly\" signals agreement, \"As a result\" implies cause, and \"In other words\" would restate rather than oppose."
  },
  {
    id: 's2-rw2e-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'easy',
    passage: "While researching a topic, a student has taken the following notes:\n\n\u2022 Celadon is a type of pottery glaze with a pale green color.\n\u2022 It was first perfected in China and reached a high point during the Song dynasty (960\u20131279).\n\u2022 Its color comes from small amounts of iron in the glaze.\n\u2022 The pottery is fired in a kiln with limited oxygen, which gives the iron its green tint.\n\u2022 Celadon wares were exported to Southeast Asia, the Middle East, and East Africa.",
    prompt: "The student wants to explain how celadon gets its color. " + SYN,
    choices: [
      "Celadon, first perfected in China, reached a high point during the Song dynasty.",
      "Celadon gets its pale green color from small amounts of iron in the glaze, which is fired in a kiln with limited oxygen.",
      "Celadon wares were exported to Southeast Asia, the Middle East, and East Africa.",
      "Celadon is a type of pottery glaze with a pale green color."
    ], answer: 1,
    explanation: "Only choice B explains the source of the color, naming both the iron and the low-oxygen firing. Choices A and C give history and trade, and choice D names the color without saying where it comes from."
  },
  {
    id: 's2-rw2e-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: "While researching a topic, a student has taken the following notes:\n\n\u2022 Anthropologist Nuria Casals studied a mountain village where families bake bread once a year in a shared oven.\n\u2022 Each household brings its own dough and takes home the loaves it baked.\n\u2022 Households spent more time visiting neighbors on baking day than on any other day of the year.\n\u2022 Casals concluded that the oven's main value was social rather than practical.\n\u2022 The village also has an old stone mill.",
    prompt: "The student wants to emphasize the social function of a food tradition to an audience unfamiliar with the study. " + SYN,
    choices: [
      "In a mountain village studied by anthropologist Nuria Casals, households spent more time visiting neighbors on the yearly bread-baking day at the shared oven than on any other day, leading her to conclude that the oven's value was mainly social.",
      "Anthropologist Nuria Casals studied a mountain village where families bring their own dough to a shared oven once a year and take home the loaves they baked.",
      "The mountain village that Nuria Casals studied has both a shared oven and an old stone mill.",
      "Nuria Casals concluded that the shared oven was valuable to the village, and each household brings its own dough."
    ], answer: 0,
    explanation: "Choice A identifies the researcher and setting for readers unfamiliar with the study and includes the evidence (extra visiting) and conclusion (mainly social). Choice B describes the practice but omits the social function, and choice C is about village features, not social function. Choice D is vague about why the oven is valuable."
  },
  {
    id: 's2-rw2e-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: "While researching a topic, a student has taken the following notes:\n\n\u2022 Bombardier beetles spray predators with a hot, irritating liquid from the tip of the abdomen.\n\u2022 Two chemicals, hydroquinones and hydrogen peroxide, are stored separately inside the beetle.\n\u2022 When threatened, the beetle forces both into a reaction chamber containing enzymes.\n\u2022 The reaction releases heat, bringing the mixture to nearly 100 \u00b0C.\n\u2022 The spray is released in rapid pulses, which helps the beetle aim.",
    prompt: "The student wants to explain the mechanism that gives the bombardier beetle's spray its heat. " + SYN,
    choices: [
      "Bombardier beetles defend themselves by spraying predators with a hot liquid that reaches nearly 100 \u00b0C and is released in rapid pulses.",
      "Hydroquinones and hydrogen peroxide are stored separately inside a bombardier beetle, which sprays them at predators in rapid pulses.",
      "The spray's heat comes from a reaction: when threatened, the beetle forces two separately stored chemicals into a chamber with enzymes, releasing heat that brings the mixture to nearly 100 \u00b0C.",
      "Using enzymes to keep two chemicals apart, the bombardier beetle releases a hot liquid in rapid pulses to aim at predators."
    ], answer: 2,
    explanation: "Only choice C explains how the heat is produced: separately stored chemicals meet in an enzyme chamber and react. Choice A states that the spray is hot without saying why, and choice B names the chemicals but leaves out the reaction. Choice D misstates the role of the enzymes, which cause the reaction rather than keep the chemicals apart."
  },
] satisfies Question[]
