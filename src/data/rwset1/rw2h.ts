import type { Question } from '../../types'

const WIC = 'Which choice completes the text with the most logical and precise word or phrase?'
const STD = 'Which choice completes the text so that it conforms to the conventions of Standard English?'
const TRANS = 'Which choice completes the text with the most logical transition?'
const INF = 'Which choice most logically completes the text?'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 's1-rw2h-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Because Venus is wrapped in thick clouds of sulfuric acid, astronomers cannot see its surface through ordinary telescopes. To map the terrain beneath, they rely on radar, whose waves ______ the clouds and bounce back from the ground below.",
    prompt: WIC,
    choices: ["reflect off", "avoid", "darken", "penetrate"], answer: 3,
    explanation: "Radar must get through the clouds to reach the ground and return, so \"penetrate\" is correct (choice D). \"Reflect off\" describes what the waves do at the ground, not the clouds, and \"avoid\" and \"darken\" do not explain how the surface is mapped."
  },
  {
    id: 's1-rw2h-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "Historians of small market towns note that prices at the weekly market were rarely ______ by any single seller: with dozens of stallholders offering nearly identical eggs and cloth, no one could charge much more than the going rate.",
    prompt: WIC,
    choices: ["dictated", "advertised", "recorded", "defended"], answer: 0,
    explanation: "The colon explains that no seller could charge much above the going rate, so no one \"dictated\" prices (choice A). \"Advertised\" and \"recorded\" are not what competition prevents, and \"defended\" does not fit the idea of setting a price."
  },
  {
    id: 's1-rw2h-03', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'hard',
    passage: "Critics who dismissed the revival as ______ overlooked how carefully the company had reconstructed the original steps from surviving notation; far from a casual or careless imitation, the staging reflected years of archival work.",
    prompt: WIC,
    choices: ["meticulous", "inventive", "perfunctory", "provocative"], answer: 2,
    explanation: "The text says the staging was \"far from a casual or careless imitation,\" so the critics' dismissal must have called it careless: \"perfunctory\" (choice C). \"Meticulous\" is what the staging actually was, so critics would not have used it to dismiss it, and neither \"inventive\" nor \"provocative\" matches the contrast with careless imitation."
  },
  {
    id: 's1-rw2h-04', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'hard',
    passage: "The following text is adapted from a short story.\n\nOld Mr. Tavish had kept the ledgers of the chandlery for forty years, and he kept them still, though the shop had long since ceased to pay; the habit of accounting, once so thoroughly ______ in him, survived every reason for its use, and each evening he totted up the day's nonexistent sales with a solemnity his daughter could neither share nor, quite, bring herself to mock.",
    prompt: WIC,
    choices: ["disputed", "concealed", "ingrained", "rewarded"], answer: 2,
    explanation: "A habit that \"survived every reason for its use\" must have been deeply fixed in him, so \"ingrained\" is correct (choice C). \"Disputed\" and \"concealed\" are not suggested by his open daily ritual, and \"rewarded\" contradicts the statement that the shop no longer pays."
  },
  {
    id: 's1-rw2h-05', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'medium',
    passage: "Astronomers have long wondered why Saturn's rings are so bright and clean. If the rings were as old as the planet, dust from passing micrometeoroids should have darkened them by now. This apparent contradiction has led some researchers to conclude that the rings are young, perhaps only a few hundred million years old. Others counter that the rings may simply be efficient at shedding pollution, which would make their brightness a poor clock.",
    prompt: "Which choice best describes the function of the second sentence in the overall structure of the text?",
    choices: [
      "It offers a counterargument to the claim made in the first sentence.",
      "It provides a historical example of a prediction that proved incorrect.",
      "It introduces the explanation that the text goes on to favor.",
      "It identifies the reasoning that makes the rings' brightness puzzling."
    ], answer: 3,
    explanation: "The second sentence explains why the brightness is a puzzle: old rings should be dusty. Choice C is wrong because the text presents both the \"young rings\" view and its rival without favoring either. Choice A is wrong because the second sentence supports, rather than argues against, the first."
  },
  {
    id: 's1-rw2h-06', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'hard',
    passage: "The following text is adapted from a short story.\n\nThe firm of Pellam & Daughters had sold paper and string from the same corner of Dunmarrow Street for ninety years, and no Pellam had ever been known to alter a price without first consulting the ledger of the year before. Hester, who now held the keys, found this reverence tiresome. Yet on the morning she resolved to reprice the entire stock, she stood a full quarter-hour before the shelf of twine, her hand upon the pencil, unable to write a single figure that her grandfather's careful hand had not already settled.",
    prompt: "Which choice best describes the function of the final sentence in the text?",
    choices: [
      "It shows that Hester's impatience with her family's habits is complicated by the hold those habits still have on her.",
      "It suggests that Hester's decision to reprice the stock was a serious financial mistake.",
      "It contrasts the firm's past prosperity with its present decline.",
      "It explains why the firm has remained on the same corner for ninety years."
    ], answer: 0,
    explanation: "Hester finds the family's reverence for old prices tiresome, yet in the final sentence she cannot overrule her grandfather's figures, so her impatience is mixed with deference (choice A). Nothing in the sentence concerns profit or decline, which rules out B and C, and the firm's location is not addressed (D)."
  },
  {
    id: 's1-rw2h-07', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'hard',
    passage: "Text 1\nEconomic historian Marguerite Oduya argues that the annual fairs of rural England declined in the eighteenth century because permanent shops offered what fairs had once monopolized: reliable access to manufactured goods. Once a villager could buy ribbon or nails on any weekday, she reasons, the effort of waiting for a fair no longer paid.\n\nText 2\nHistorian Tobias Lindqvist accepts that shops multiplied but notes that in the parish records he examined, fairs in several counties dwindled before nearby shops had opened. What disappeared first, he argues, was the trade in livestock and hired labor, which shops never handled; the retail decline followed as drovers and farm servants stopped coming to town.",
    prompt: "Based on the texts, how would Lindqvist (Text 2) most likely respond to Oduya's explanation in Text 1?",
    choices: [
      "He would deny that permanent shops became more common in the eighteenth century.",
      "He would agree that competition from shops was the sole cause of the fairs' decline.",
      "He would argue that fairs never sold manufactured goods in significant quantities.",
      "He would contend that shops cannot be the whole explanation, since some fairs weakened before shops appeared and lost trades that shops never handled."
    ], answer: 3,
    explanation: "Lindqvist accepts that shops multiplied but points to fairs that declined before shops opened and to trades shops never carried, so he sees Oduya's account as incomplete (choice D). Choice A contradicts his acceptance that shops multiplied, and choice B contradicts his emphasis on other causes. Choice C is not claimed by either text."
  },

  // ---------- Information and Ideas ----------
  {
    id: 's1-rw2h-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'medium',
    passage: "When choreographer Odalys Fenn began setting dances to silence instead of music, audiences assumed the choice was an austere gimmick. Fenn explains it differently: without a score to follow, dancers must listen to one another's breathing and footfalls, and the rhythm of a piece emerges from the ensemble instead of being imposed on it. Her company now rehearses for weeks in silence before any music is introduced, if it is introduced at all.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Audiences have come to prefer dances performed in silence.",
      "Fenn's company has rejected music entirely.",
      "Dancers rehearsing in silence learn choreography more quickly.",
      "Fenn uses silence as a deliberate method that makes the dancers' attention to one another the source of a piece's rhythm."
    ], answer: 3,
    explanation: "The text presents silence as a method that draws rhythm from the ensemble itself (choice D). Choice B overstates, since music is sometimes introduced, and choices A and C describe audience preference and learning speed, which the text never discusses."
  },
  {
    id: 's1-rw2h-09', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'hard',
    passage: "Because exoplanets are rarely imaged directly, astronomers usually infer a planet's presence from the faint dimming of its star as the planet crosses in front of it. That method, however, detects only planets whose orbits happen to be aligned edge-on to our line of sight, so for every transiting planet found, many others on similar orbits must go undetected. Statistical corrections for this geometric bias suggest that planets are far more common than the catalog of detections alone would imply.",
    prompt: "Which choice best states the central idea of the text?",
    choices: [
      "Directly imaging exoplanets is more reliable than detecting them by transit.",
      "Because the transit method can detect only some planets, the catalog undercounts them, and corrected estimates indicate they are more common than detections suggest.",
      "Most planets orbit their stars in a plane that is edge-on to our line of sight.",
      "The transit method often produces false detections that statistical corrections must remove."
    ], answer: 1,
    explanation: "The text explains a geometric limit on transit detections and concludes that corrected estimates imply many more planets than the catalog shows (choice B). Choice C reverses the logic: the problem is that only edge-on orbits are detected, not that most are edge-on. Choices A and D are not claimed."
  },
  {
    id: 's1-rw2h-10', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'medium',
    passage: "Economic historian Neve Aldous hypothesized that sales at the Marlow cattle fair grew between 1760 and 1790 mainly because improved roads brought buyers from farther away, not because demand among nearby buyers increased. She counted the head of cattle purchased by buyers from within 10 miles of the fair and from beyond 10 miles.",
    figure: {
      kind: 'table', title: 'Head of cattle purchased at the Marlow fair',
      headers: ["Buyers' origin", '1760', '1790'],
      rows: [['Within 10 miles', '410', '430'], ['Beyond 10 miles', '150', '520']]
    },
    prompt: "Which choice best describes data from the table that support Aldous's hypothesis?",
    choices: [
      "In 1760, buyers from within 10 miles purchased more cattle (410) than buyers from beyond 10 miles (150).",
      "Purchases by buyers from beyond 10 miles rose from 150 to 520, while purchases by nearer buyers changed little, from 410 to 430.",
      "Total purchases at the fair rose from 560 head in 1760 to 950 head in 1790.",
      "Buyers from within 10 miles purchased more cattle in 1790 (430) than in 1760 (410)."
    ], answer: 1,
    explanation: "The hypothesis says growth came from distant buyers, not nearby ones, so the key evidence is a large rise for distant buyers alongside almost no rise for nearby ones (choice B). Choice C is true but would fit any source of growth, and choices A and D are true but do not address where the growth came from."
  },
  {
    id: 's1-rw2h-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'hard',
    passage: "Economic historian Corin Waite argues that the wool-price surge at the Hallowell fair in the 1780s was caused by a shortage of wool, not by a rise in demand. Records show that the price per stone rose from 8 shillings in 1782 to 13 shillings in 1783, stayed near 13 shillings in 1784, and fell back to 9 shillings by 1786.",
    figure: {
      kind: 'line', title: 'Fleeces offered for sale at the Hallowell fair',
      xLabel: 'Year', yLabel: 'Fleeces offered (thousands)',
      points: [
        { x: '1781', y: 48 }, { x: '1782', y: 47 }, { x: '1783', y: 31 },
        { x: '1784', y: 30 }, { x: '1785', y: 44 }, { x: '1786', y: 46 }
      ]
    },
    prompt: "Which choice best describes data from the graph that support Waite's claim?",
    choices: [
      "The fair received its largest volume of fleeces in 1781, at 48 thousand.",
      "The number of fleeces offered rose between 1782 and 1783, from 47 thousand to 31 thousand.",
      "The number of fleeces offered fell sharply from 47 thousand in 1782 to 31 thousand in 1783, the year prices jumped, and had recovered to 46 thousand by 1786, when prices had fallen back.",
      "The number of fleeces offered in 1784 exceeded the number offered in 1782."
    ], answer: 2,
    explanation: "A shortage explanation predicts that the volume of wool falls when prices jump and recovers when prices fall, and choice C describes exactly that pattern. Choice A is true but does not connect volume to the price change. Choices B and D misstate the graph: volume fell, not rose, from 1782 to 1783, and 1784's 30 thousand is below 1782's 47 thousand."
  },
  {
    id: 's1-rw2h-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'hard',
    passage: "Astronomer Pilar Santoro hypothesizes that the narrow ring circling the distant icy body Veyra is confined by the gravity of a small, unseen moon rather than being a transient cloud of debris left by an ancient collision.",
    prompt: "Which finding, if true, would most strongly support Santoro's hypothesis?",
    choices: [
      "Particles at the ring's outer edge ripple in a pattern whose spacing matches the gravitational pull of a body orbiting just beyond it, and the ring's edges have stayed sharp for decades.",
      "A faint haze of dust extends well beyond the ring's outer edge.",
      "The ring is made of the same kind of ice that covers Veyra's surface.",
      "Veyra completes one rotation about every seven hours."
    ], answer: 0,
    explanation: "Edge ripples matching the pull of a nearby body, together with edges that stay sharp over decades, point to a confining moon rather than a dissipating cloud (choice A). Choice B would suggest the ring is spreading out, which weakens the hypothesis, while C and D do not distinguish between the two explanations."
  },
  {
    id: 's1-rw2h-13', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'medium',
    passage: "In the market town of Wexcombe, a weekly corn market and an annual horse fair were held on the same green until 1822, when the council moved the horse fair to a field outside the walls. Innkeepers near the green then reported sharply falling takings, yet the corn market's turnover did not change. This suggests that the innkeepers' trade had depended less on the farmers who sold corn than on ______",
    prompt: INF,
    choices: [
      "the visitors whom the horse fair brought to town.",
      "the weekly schedule of the corn market.",
      "the council's willingness to regulate prices.",
      "the farmers who attended both events."
    ], answer: 0,
    explanation: "The corn market continued undisturbed, so the lost custom must have come from the event that moved: the horse fair and its visitors (choice A). Choice D is unlikely because the corn trade, and so presumably its farmers, did not change, and choices B and C have no support in the passage."
  },
  {
    id: 's1-rw2h-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Planetary scientists date a moon's surface by counting its craters: the denser the craters, the older the surface, assuming impacts strike at a steady rate. On the moon Maren, however, craters are densest on the leading hemisphere, which faces the direction of the moon's orbital motion, and sparse on the trailing side. A moon orbiting its planet sweeps up debris mostly with its leading face, so this pattern would be expected whatever the surface's true age. A crater count taken only on Maren's leading side would therefore ______",
    prompt: INF,
    choices: [
      "accurately reflect the age of the moon's surface as a whole.",
      "understate the age of the moon's surface as a whole.",
      "overstate the age of the moon's surface as a whole.",
      "make any estimate of the moon's age impossible."
    ], answer: 2,
    explanation: "The leading side collects extra craters regardless of age, so counting there makes the surface look older than it is (choice C). Choice B reverses the direction of the bias. Choice A ignores the uneven impacts, and choice D is too extreme because counts on other regions could still be used."
  },

  // ---------- Standard English Conventions ----------
  {
    id: 's1-rw2h-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Astronomers photographed the distant galaxy cluster over several ______ then combined the images into a single deep exposure.",
    prompt: STD,
    choices: ["nights; and they", "nights, and they", "nights and, they", "nights they"], answer: 1,
    explanation: "Two independent clauses joined by \"and\" need a comma before the conjunction (choice B). A semicolon plus \"and\" (A) is redundant, and C and D misplace or omit the punctuation, creating a run-on."
  },
  {
    id: 's1-rw2h-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "The Corvane brothers had inherited exactly one thing from their father's lamp-oil ______ refusal to throw anything away.",
    prompt: STD,
    choices: ["shop; his", "shop: his", "shop, his", "shop his"], answer: 1,
    explanation: "A colon can follow a complete sentence to introduce an explanation, here the one thing inherited (choice B). A semicolon (A) needs a full clause on both sides, while a comma (C) or no punctuation (D) fails to join the clause to the noun phrase correctly."
  },
  {
    id: 's1-rw2h-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'hard',
    passage: "The fair drew three kinds of trader: drovers, who sold cattle on the hoof; clothiers, who brought bolts of wool from the hill ______ pedlars, who carried needles, thread, and tin from door to door.",
    prompt: STD,
    choices: ["farms, and", "farms and", "farms: and", "farms; and"], answer: 3,
    explanation: "Each item in the series already contains commas, so the items are separated by semicolons, including before the last item (choice D). A comma (A) would blur the divisions between items, and a colon (C) or no punctuation (B) is incorrect."
  },
  {
    id: 's1-rw2h-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "The Moon's orbit\u2014tilted about five degrees from the plane of Earth's orbit around the ______ why eclipses do not occur every month.",
    prompt: STD,
    choices: ["Sun, is", "Sun\u2014is", "Sun; is", "Sun is"], answer: 1,
    explanation: "The interrupting phrase opened with a dash must close with a dash, so choice B is correct. A comma (A) mismatches the opening dash, a semicolon (C) cannot follow a fragment, and omitting punctuation (D) leaves the interruption unclosed."
  },
  {
    id: 's1-rw2h-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "Neither the lord's bailiff nor the cloth merchants ______ aware that the charter had been revoked.",
    prompt: STD,
    choices: ["were", "was", "has been", "is"], answer: 0,
    explanation: "With \"neither ... nor,\" the verb agrees with the closer subject, \"merchants,\" which is plural, and the context is past tense, so \"were\" is correct (choice A). \"Was\" would agree with \"bailiff,\" the farther subject."
  },
  {
    id: 's1-rw2h-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "Unlike her predecessors, who relied on mime to tell their stories, ______",
    prompt: STD,
    choices: [
      "Anika Sorel's choreography conveys narrative through movement alone.",
      "narrative is conveyed through movement alone in Anika Sorel's work.",
      "choreographer Anika Sorel conveys narrative through movement alone.",
      "movement alone conveys narrative in Anika Sorel's ballets."
    ], answer: 2,
    explanation: "The opening phrase compares Sorel with her predecessors, so the noun after the comma must be a person: \"choreographer Anika Sorel\" (choice C). In the other choices the opening phrase illogically modifies \"choreography,\" \"narrative,\" or \"movement.\""
  },
  {
    id: 's1-rw2h-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "Imre Dalca is one of the few choreographers who ______ the strict notation system without simplifying it.",
    prompt: STD,
    choices: ["has mastered", "mastering", "have mastered", "is mastering"], answer: 2,
    explanation: "The relative pronoun \"who\" refers to \"choreographers\" (plural), not to Dalca, so the verb must be plural: \"have mastered\" (choice C). Choice A matches Dalca incorrectly, and B is not a finite verb."
  },

  // ---------- Expression of Ideas ----------
  {
    id: 's1-rw2h-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "Telescope observations in the 1600s hinted at a large storm on Jupiter. ______ it was not until the 1800s that astronomers recorded the Great Red Spot consistently.",
    prompt: TRANS,
    choices: ["However,", "Therefore,", "Similarly,", "For example,"], answer: 0,
    explanation: "The second sentence contrasts early hints with consistent recording much later, so \"However,\" fits (choice A). \"Therefore,\" and \"Similarly,\" suggest a result or likeness, and \"For example,\" does not introduce an instance."
  },
  {
    id: 's1-rw2h-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "The lord of Brenholt set his tolls at a quarter of what neighboring towns charged. ______ his fair swelled within a decade, and the extra stall rents more than made up for the lost tolls.",
    prompt: TRANS,
    choices: ["Even so,", "Rather,", "Consequently,", "Previously,"], answer: 2,
    explanation: "Low tolls attracted merchants, so the growth of the fair is a result, and \"Consequently,\" is correct (choice C). \"Even so,\" suggests the growth happened despite the low tolls, and \"Rather,\" and \"Previously,\" do not describe the relationship."
  },
  {
    id: 's1-rw2h-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'hard',
    passage: "Dancers are often said to have \"muscle memory,\" as if the body stored sequences of steps independently of the mind. ______ experiments suggest that remembered choreography is largely a memory of intention, in which the brain recalls the goal of each movement rather than the muscle commands needed to reach it.",
    prompt: TRANS,
    choices: ["Likewise,", "In fact,", "For example,", "Accordingly,"], answer: 1,
    explanation: "The second sentence corrects the popular view in the first by stating what experiments actually show, which \"In fact,\" signals (choice B). \"Likewise,\" and \"Accordingly,\" imply agreement or consequence, and \"For example,\" would present the experiments as an instance of muscle memory."
  },
  {
    id: 's1-rw2h-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: "While researching a topic, a student has taken the following notes:\n• Piepowder courts were temporary courts held at medieval fairs.\n• The name comes from the French for \"dusty feet.\"\n• They settled disputes between merchants on the spot, often within hours.\n• Fast rulings let traders resolve conflicts before leaving town.",
    prompt: "The student wants to explain why piepowder courts were useful to traders. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Held temporarily at medieval fairs, piepowder courts settled merchants' disputes within hours, so traders could resolve conflicts before they left town.",
      "The name \"piepowder\" comes from the French for \"dusty feet.\"",
      "Piepowder courts were temporary courts held at medieval fairs and named for the French words for \"dusty feet.\"",
      "Traders at medieval fairs often left town soon after their business was finished."
    ], answer: 0,
    explanation: "Only choice A gives the reason the courts were useful: quick rulings that let traders settle disputes before leaving. Choices B and C describe the courts' name and nature without explaining their usefulness, and D leaves out the courts altogether."
  },
  {
    id: 's1-rw2h-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n• The Aldermere Ballet staged Salt Roads in 1962.\n• The production used no sets, and the dancers wore plain gray.\n• Reviewers at the time called it bare and unfinished.\n• Later scholars credit it with moving ballet toward spare, abstract staging.\n• Several major companies later adopted its approach.",
    prompt: "The student wants to introduce the production to readers unfamiliar with it while emphasizing how its reception changed over time. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "The Aldermere Ballet staged Salt Roads in 1962 with no sets and plain gray costumes.",
      "Several major companies later adopted the spare staging used in the Aldermere Ballet's Salt Roads.",
      "Reviewers in 1962 called the Aldermere Ballet's Salt Roads bare and unfinished.",
      "Dismissed by reviewers in 1962 as bare and unfinished for its lack of sets and plain gray costumes, the Aldermere Ballet's Salt Roads is now credited by scholars with moving ballet toward spare, abstract staging."
    ], answer: 3,
    explanation: "Only choice D both identifies the production and contrasts the early reviews with the later scholarly judgment. Choice A describes the staging without any reception, choice C gives only the early view, and choice B gives only the later influence."
  },
  {
    id: 's1-rw2h-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n• The radial-velocity method detects the wobble of a star caused by an orbiting planet.\n• It measures only the part of the star's motion along our line of sight.\n• A planet on a tilted orbit produces a smaller line-of-sight wobble than the same planet seen edge-on.\n• Unless the tilt is known, the method therefore gives only a minimum mass for the planet.\n• Transit observations can fix the tilt.",
    prompt: "The student wants to explain why the radial-velocity method yields only a minimum mass for a planet. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "The radial-velocity method detects a star's wobble, and transit observations can be combined with it to fix the tilt of the planet's orbit.",
      "Planets on tilted orbits are harder to detect than planets seen edge-on, so astronomers must rely on transit observations.",
      "The radial-velocity method gives a minimum mass for a planet and can be supplemented by transit observations.",
      "Because the radial-velocity method measures only the part of a star's wobble along our line of sight, a tilted orbit looks like a smaller wobble, so the method gives only a minimum mass unless the tilt is known."
    ], answer: 3,
    explanation: "Choice D supplies the reasoning requested: only the line-of-sight motion is measured, tilt shrinks it, so mass is a lower limit unless the tilt is known. Choices A and C mention the minimum mass or transit fix without explaining why, and choice B shifts to detectability, which the notes do not claim."
  },
] satisfies Question[]
