import type { Question } from '../../types'

const WIC = 'Which choice completes the text with the most logical and precise word or phrase?'
const STD = 'Which choice completes the text so that it conforms to the conventions of Standard English?'
const TRANS = 'Which choice completes the text with the most logical transition?'
const INF = 'Which choice most logically completes the text?'
const RS = 'Which choice most effectively uses relevant information from the notes to accomplish this goal?'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 's4-rw1-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Earthworms are sometimes called nature's plows. As they tunnel through the ground, they ______ compacted soil, creating channels through which air and water can reach plant roots.",
    prompt: WIC,
    choices: ["seal", "harden", "poison", "loosen"], answer: 3,
    explanation: "The worms create channels that let air and water reach roots, so they open up packed soil: \"loosen.\" \"Seal\" and \"harden\" would block air and water, and \"poison\" has no support in the text."
  },
  {
    id: 's4-rw1-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "A countdown clock beside an online offer makes many shoppers worry that the chance will vanish, so they decide ______ rather than taking the time to compare alternatives.",
    prompt: WIC,
    choices: ["hurriedly", "reluctantly", "casually", "indifferently"], answer: 0,
    explanation: "Worry about a vanishing chance pushes shoppers to act quickly, and the text contrasts this with taking time to compare: \"hurriedly.\" \"Casually\" and \"indifferently\" suggest a lack of concern, which the worry contradicts, and \"reluctantly\" is not supported."
  },
  {
    id: 's4-rw1-03', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "Designers at a regional history museum wanted visitors to linger, so rather than a single prescribed route they created a ______ layout that let people wander, skip ahead, and double back to anything that caught their eye.",
    prompt: WIC,
    choices: ["rigid", "flexible", "sequential", "crowded"], answer: 1,
    explanation: "A layout that lets people wander, skip ahead, and double back is adaptable: \"flexible.\" \"Rigid\" and \"sequential\" describe the prescribed route the designers rejected, and \"crowded\" is not suggested."
  },
  {
    id: 's4-rw1-04', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "The following text is adapted from a short story.\n\nOdalys had run the corner bakery for thirty years, and her loaves were so ______ that regulars claimed they could identify one blindfolded by its crust alone.",
    prompt: WIC,
    choices: ["unremarkable", "elaborate", "distinctive", "numerous"], answer: 2,
    explanation: "Customers could pick out one loaf by its crust, so the loaves must have a recognizable character: \"distinctive.\" \"Unremarkable\" would make identification impossible, and \"elaborate\" and \"numerous\" do not explain how a single loaf could be recognized."
  },
  {
    id: 's4-rw1-05', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'medium',
    passage: "Soil is crowded with bacteria, but most species refuse to grow in laboratory dishes, so for decades they went uncounted. Microbiologist Teodora Alvarsson's team took a different route: instead of trying to grow the bacteria, they extracted DNA directly from soil samples and read it. The method revealed thousands of species that no culture had ever captured.",
    prompt: "Which choice best states the main purpose of the text?",
    choices: [
      "To explain how a new method exposed soil diversity that earlier methods had missed",
      "To argue that growing bacteria in laboratory dishes is no longer a useful technique",
      "To describe how bacteria in soil compete with one another for nutrients",
      "To criticize scientists for failing to count soil bacteria for decades"
    ], answer: 0,
    explanation: "The text contrasts the limits of culturing with a DNA-based method that found thousands of unseen species, as choice A says. Choice B overstates, since the text never calls culturing useless, and choices C and D describe topics the text does not address."
  },
  {
    id: 's4-rw1-06', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'hard',
    passage: "Economists long assumed that consumers weigh options by their own fixed preferences. In a field experiment, researcher Kavya Oyelaran removed the cheapest size from a coffee shop's menu, and sales of the medium cup rose. This outcome is hard to reconcile with the assumption that a customer's liking for a medium cup exists independently of the other sizes on offer. Oyelaran suggests that people instead judge an option by how it compares with its neighbors.",
    prompt: "Which choice best describes the function of the third sentence in the text?",
    choices: [
      "It identifies a flaw in the design of Oyelaran's experiment.",
      "It explains why the experiment's result conflicts with the assumption described in the first sentence.",
      "It provides an example of the fixed preferences the first sentence describes.",
      "It restates the result of the experiment in more general terms."
    ], answer: 1,
    explanation: "The third sentence says the sales increase is hard to reconcile with the assumption of fixed preferences, which links the second sentence's result to the first sentence's assumption. Choice D is tempting, but the sentence adds an implication instead of restating the result; choice C reverses its point."
  },
  {
    id: 's4-rw1-07', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'hard',
    passage: "Text 1\nCurator Ilse Marchetti argues that touchscreens in art galleries pull visitors' eyes away from the objects on display. In her observations, people who stopped at a screen spent more time looking down at the display than up at the paintings, so she urges galleries to keep screens to a minimum.\n\nText 2\nExhibit designer Paolo Ngata tracked visitors in a gallery where screens showed close-up details of the paintings hanging beside them. Visitors who used those screens looked at the paintings longer afterward than those who did not. In Ngata's view, a screen does not compete with an object when it directs attention back to it.",
    prompt: "Based on the texts, how would Ngata (Text 2) most likely respond to Marchetti's recommendation in Text 1?",
    choices: [
      "By agreeing that touchscreens should be removed from galleries entirely",
      "By claiming that visitors care little about the objects on display",
      "By suggesting that whether a screen distracts depends on how it is designed to relate to the nearby objects",
      "By arguing that interactive screens are more valuable to visitors than the objects themselves"
    ], answer: 2,
    explanation: "Ngata found that screens tied to nearby paintings increased looking time, so he would say the effect depends on design. Choice A contradicts his findings, and choices B and D claim things neither text says."
  },
  // ---------- Information and Ideas ----------
  {
    id: 's4-rw1-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "Legumes such as clover and peas host bacteria in small swellings on their roots called nodules. The bacteria convert nitrogen gas from the air into a form the plant can use, and in return the plant supplies the bacteria with sugars made during photosynthesis. Farmers have long taken advantage of this partnership by rotating legumes with other crops, which restores nitrogen that the other crops remove from the soil.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Plants other than legumes are unable to use nitrogen.",
      "Legumes and root bacteria exchange benefits, a relationship farmers use to restore soil nitrogen.",
      "Photosynthesis is the main source of nitrogen in most soils.",
      "Crop rotation is effective only when clover is planted in every field."
    ], answer: 1,
    explanation: "The text describes the plant-bacteria exchange and then its use in crop rotation, as choice B states. Choice A is not stated, choice C confuses the sugars plants supply with nitrogen, and choice D adds a limit the text never mentions."
  },
  {
    id: 's4-rw1-09', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "Behavioral economists have found that people feel the sting of a loss more strongly than the pleasure of an equal gain. For this reason, a store that advertises \"Save $5 if you buy today\" can be less persuasive than one that warns \"You will lose a $5 discount if you wait.\" The two messages offer the same deal, yet the second frames it as something the shopper could lose.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Shoppers are rarely influenced by the discounts that stores advertise.",
      "Stores should avoid offering discounts of only five dollars.",
      "Most shoppers prefer to wait before making a purchase.",
      "Because losses feel worse than equal gains, the way an offer is framed can change how people respond to it."
    ], answer: 3,
    explanation: "The text explains that losses weigh more heavily than gains and shows that two framings of the same deal can differ in persuasiveness, as choice D says. Choice A contradicts the passage's premise, and choices B and C are not supported."
  },
  {
    id: 's4-rw1-10', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Textual)', difficulty: 'medium',
    passage: "Museum researcher Joon-ho Pettigrew hypothesizes that visitors spend more time looking at an object when the label beside it is brief, because a long label draws attention away from the object itself.",
    prompt: "Which finding, if true, would most directly support Pettigrew's hypothesis?",
    choices: [
      "Visitors rated museums with long labels as more educational than museums with short labels.",
      "Visitors who read a label could later recall more facts than visitors who did not read it.",
      "After labels beside twenty objects were cut from about 120 words to about 40, visitors spent longer looking at those objects than they had before.",
      "Galleries containing more objects had higher total visitor time than galleries containing fewer objects."
    ], answer: 2,
    explanation: "Only choice C links shorter labels to more time spent looking at the objects themselves. Choices A and B concern how educational labels seem or how much visitors recall, and choice D does not involve label length at all."
  },
  {
    id: 's4-rw1-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'medium',
    passage: "Soil microbiologist Amara Ketterling hypothesized that mulches made of fine, fast-decaying plant material raise the total mass of microbes in soil more than a slow-decaying mulch does. She spread four treatments on test plots and later measured microbial biomass in each.",
    prompt: "Which choice best describes data from the table that support Ketterling's hypothesis?",
    figure: {
      kind: 'table', title: 'Microbial biomass by mulch treatment',
      headers: ["Treatment", "Microbial biomass (mg per kg of soil)"],
      rows: [["No mulch", "210"], ["Wood chips (slow-decaying)", "265"], ["Straw (fast-decaying)", "340"], ["Leaf litter (fast-decaying)", "350"]]
    },
    choices: [
      "Plots with wood chips had higher biomass (265) than plots with no mulch (210).",
      "Plots with leaf litter had slightly higher biomass (350) than plots with straw (340).",
      "Plots with straw (340) and leaf litter (350) both had higher biomass than plots with wood chips (265).",
      "Plots with no mulch had the lowest biomass (210) of the four treatments."
    ], answer: 2,
    explanation: "The hypothesis compares fast-decaying mulches with a slow-decaying one, and only choice C makes that comparison. The other choices are accurate readings of the table but do not compare fast-decaying mulches with wood chips."
  },
  {
    id: 's4-rw1-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'hard',
    passage: "Researchers at a weekend market set up two tea displays, one with 12 varieties and one with 36, and recorded how many passersby stopped and how many of those who stopped bought a tea. They concluded that the larger display attracted more attention but produced fewer sales. For every 100 passersby, the data show that ______",
    prompt: "Which choice most effectively uses data from the table to complete the statement?",
    figure: {
      kind: 'table', title: 'Tea displays at a weekend market',
      headers: ["Display", "Passersby who stopped (%)", "Of those who stopped, share who bought (%)"],
      rows: [["12 varieties", "45", "28"], ["36 varieties", "71", "9"]]
    },
    choices: [
      "about 28 bought from the 12-variety display, compared with about 9 from the 36-variety display.",
      "about 45 bought from the 12-variety display, compared with about 71 from the 36-variety display.",
      "about 6 bought from the 12-variety display, compared with about 13 from the 36-variety display.",
      "about 13 bought from the 12-variety display, compared with about 6 from the 36-variety display."
    ], answer: 3,
    explanation: "Buyers per 100 passersby equal the stopping rate times the buying rate: 45% of 28% is about 13 for the smaller display, and 71% of 9% is about 6 for the larger one. Choice A uses only the buying rate among stoppers, and choice C swaps the displays."
  },
  {
    id: 's4-rw1-13', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Designers at a museum placed a towering sculpture at the entrance of a gallery, expecting it to draw visitors deeper into the room. Tracking data showed that visitors paused at the sculpture only briefly, and the smaller pieces displayed near it received fewer viewings than the same pieces had received in an earlier arrangement without the sculpture. These results suggest that a single dominant object can ______",
    prompt: INF,
    choices: [
      "make visitors dislike every object that is displayed near it",
      "guarantee that smaller objects will always draw more attention",
      "reduce rather than increase attention to the objects around it",
      "make it impossible to track how visitors move through a gallery"
    ], answer: 2,
    explanation: "Nearby pieces were viewed less often once the sculpture was added, so the dominant object lowered attention to its surroundings. Choice A claims a dislike the data do not show, and choices B and D go beyond the tracking results."
  },
  {
    id: 's4-rw1-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Soil scientists long assumed that nitrogen fertilizer would speed the microbial breakdown of dead plant material, since microbes need nitrogen. Yet in a long-term study at the Farrowdale research plots, ecologist Cyrus Okonjo found that heavily fertilized plots held more carbon from dead plant material than unfertilized plots did, as if decomposition had slowed. Okonjo proposes that where nitrogen is scarce, microbes must break down organic matter to extract the nitrogen locked inside it, whereas in fertilized soil they can skip that effort. If Okonjo's proposal is correct, then ______",
    prompt: INF,
    choices: [
      "microbes in fertilized plots should break down organic matter faster than microbes in unfertilized plots",
      "fertilized soil should contain fewer microbes than unfertilized soil of any kind",
      "microbes do not require nitrogen in order to survive",
      "microbes in fertilized plots should decompose organic matter more slowly, leaving more carbon in the soil"
    ], answer: 3,
    explanation: "If microbes decompose organic matter mainly to obtain nitrogen, fertilizer removes that motive, so decomposition slows and carbon accumulates, as the plots showed. Choice A is the old assumption, and choices B and C make claims Okonjo's proposal does not imply."
  },
  // ---------- Standard English Conventions ----------
  {
    id: 's4-rw1-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Soil bacteria are far too small to see without a ______ teaspoon of healthy soil can hold more than a billion of them.",
    prompt: STD,
    choices: ["microscope, a single", "microscope; a single", "microscope a single", "microscope, so, a single"], answer: 1,
    explanation: "Two independent clauses need a semicolon or a comma with a conjunction. Choice A is a comma splice, choice C runs the clauses together, and choice D misplaces commas around \"so.\""
  },
  {
    id: 's4-rw1-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Visitors to the new maritime exhibit often remark that the ______ soft lighting makes the old brass instruments seem to glow.",
    prompt: STD,
    choices: ["exhibits", "exhibit", "exhibits'", "exhibit's"], answer: 3,
    explanation: "The lighting belongs to the one exhibit, so the singular possessive \"exhibit's\" is needed. Choice C is a plural possessive, and choices A and B lack the possessive form."
  },
  {
    id: 's4-rw1-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "The following text is adapted from a short story.\n\nMrs. Okonkwo's rye bread—dense, dark, and faintly ______ out by eight every morning, long before the commuters reached the shop.",
    prompt: STD,
    choices: ["sweet, sold", "sweet: sold", "sweet; sold", "sweet—sold"], answer: 3,
    explanation: "The dash after \"bread\" opens an interrupting description, so a matching dash must close it. Choices A, B, and C each leave the opening dash unclosed and separate the subject from its verb."
  },
  {
    id: 's4-rw1-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'hard',
    passage: "Behavioral economist Ingrid Solheim's field study—conducted in twelve grocery stores over two ______ that shoppers consistently overestimated the savings from \"buy one, get one\" offers.",
    prompt: STD,
    choices: ["years, found", "years found", "years—found", "years; found"], answer: 2,
    explanation: "The dash after \"study\" begins an interruption, so a closing dash is required after \"years.\" Choices A and B leave the interruption open, and choice D puts a semicolon between a subject and its verb."
  },
  {
    id: 's4-rw1-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'easy',
    passage: "The following text is adapted from a short story.\n\nAt four each morning the ovens in the Halloran Street bakery ______ to life, and by five the whole block smelled of warm rye.",
    prompt: STD,
    choices: ["come", "comes", "coming", "has come"], answer: 0,
    explanation: "The plural subject \"ovens\" takes the plural verb \"come.\" Choices B and D are singular, and choice C is not a finite verb."
  },
  {
    id: 's4-rw1-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "Having walked through the redesigned gallery twice, ______",
    prompt: STD,
    choices: [
      "the new labels seemed easy to read.",
      "visitors reported that the new labels were easy to read.",
      "easy-to-read labels had been added.",
      "it was clear that the labels were easier to read."
    ], answer: 1,
    explanation: "The opening phrase must be followed by the people who did the walking, and only \"visitors\" can. Choices A, C, and D make labels or \"it\" the doers of the walking, creating a dangling modifier."
  },
  {
    id: 's4-rw1-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "The diversity of microbial species in a single gram of forest soil, together with the countless chemical interactions among them, ______ a complete census nearly impossible.",
    prompt: STD,
    choices: ["makes", "make", "have made", "are making"], answer: 0,
    explanation: "The subject is the singular \"diversity\"; the phrase beginning with \"together with\" does not make it plural. Choice A is the singular verb, and choices B, C, and D are plural."
  },
  // ---------- Expression of Ideas ----------
  {
    id: 's4-rw1-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "To the eye, a handful of garden soil looks lifeless. ______ that handful can hold more microorganisms than there are people on Earth.",
    prompt: TRANS,
    choices: ["Therefore", "Similarly", "For example", "Yet"], answer: 3,
    explanation: "The second sentence contrasts the lifeless appearance with the huge population of microbes, so \"Yet\" fits. \"Therefore,\" \"Similarly,\" and \"For example\" do not signal contrast."
  },
  {
    id: 's4-rw1-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "The museum's first label for the ceramic bowl ran to nearly two hundred words, and few visitors finished it. ______ the revised label runs only forty words, and visitors read it to the end far more often.",
    prompt: TRANS,
    choices: ["Likewise,", "Therefore,", "By contrast,", "In addition,"], answer: 2,
    explanation: "The revised label differs from the first in length and in how often it is finished, so \"By contrast\" fits. \"Likewise\" and \"In addition\" suggest similarity or addition, and \"Therefore\" implies the revision resulted from the first label's length rather than contrasting with it."
  },
  {
    id: 's4-rw1-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'hard',
    passage: "The bakery's elaborate prize cake sells only a few slices a week. ______ its presence in the display case makes the cheaper cakes beside it look like bargains, which is why the owner keeps baking it.",
    prompt: TRANS,
    choices: ["Even so,", "For this reason,", "Similarly,", "Specifically,"], answer: 0,
    explanation: "The first sentence suggests the cake is not worth baking, and the second gives a reason it is worth keeping despite that, so a concession like \"Even so\" fits. \"For this reason\" and \"Specifically\" misstate the relationship, and \"Similarly\" implies a parallel."
  },
  {
    id: 's4-rw1-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'easy',
    passage: "While researching a topic, a student has taken the following notes:\n• The Lantern Room is a small gallery in the Halvard Museum of Textiles.\n• It displays fifteen hand-woven blankets from the 1800s.\n• Lighting is kept very dim to protect the dyes.\n• Visitors can brighten each blanket for ten seconds by pressing a button.\n• Wall labels were written by descendants of the weavers.",
    prompt: "The student wants to emphasize how the gallery balances protecting the blankets with serving visitors. " + RS,
    choices: [
      "The Lantern Room, a small gallery in the Halvard Museum of Textiles, displays fifteen hand-woven blankets.",
      "Although the gallery's lighting is kept dim to protect the blankets' dyes, visitors can press a button to brighten each blanket for ten seconds.",
      "Wall labels in the Lantern Room were written by descendants of the weavers who made the blankets.",
      "The hand-woven blankets in the gallery date from the 1800s, and the labels were written by weavers' descendants."
    ], answer: 1,
    explanation: "Choice B pairs the protective dim light with the button that lets visitors see each blanket. The other choices give accurate details but say nothing about the balance between preservation and access."
  },
  {
    id: 's4-rw1-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: "While researching a topic, a student has taken the following notes:\n• Researchers compared soil bacteria in organic and conventional wheat fields over four years.\n• Organic fields held about 30 percent more bacterial species.\n• Conventional fields had slightly higher wheat yields in the first year.\n• The study included twenty fields in total.\n• The researchers did not test fungi or other soil organisms.",
    prompt: "The student wants to present the study's finding about bacterial diversity. " + RS,
    choices: [
      "In a four-year comparison of wheat fields, researchers found that organic fields held about 30 percent more bacterial species than conventional fields.",
      "Although conventional fields had slightly higher wheat yields in the first year, the researchers tested only twenty fields.",
      "The researchers studied bacteria but did not test fungi or other soil organisms in the twenty fields.",
      "Organic farming is better than conventional farming because organic fields contain more species of bacteria."
    ], answer: 0,
    explanation: "Choice A states the diversity finding and its context accurately. Choices B and C omit the finding, and choice D draws a broad conclusion about farming that the notes do not support."
  },
  {
    id: 's4-rw1-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n• Economist Naledi Kessler ran an experiment at 40 cafés.\n• Half the cafés, chosen at random, printed menu prices without currency symbols (\"4.50\" instead of \"$4.50\").\n• Customers at those cafés spent about 8 percent more per visit.\n• The two groups of cafés had similar sales before the experiment.\n• Kessler suggests that currency symbols remind customers of the pain of paying.",
    prompt: "The student wants to explain why Kessler's design supports the conclusion that removing currency symbols caused the higher spending. " + RS,
    choices: [
      "Kessler suggests that currency symbols remind customers of the pain of paying, so customers spend more when prices lack them.",
      "Because the 40 cafés were randomly assigned to print prices with or without symbols and had similar earlier sales, the 8 percent higher spending at symbol-free cafés is unlikely to reflect preexisting differences.",
      "Kessler ran an experiment at 40 cafés, half of which printed menu prices without currency symbols.",
      "Customers at cafés that printed prices without currency symbols spent about 8 percent more per visit."
    ], answer: 1,
    explanation: "Choice B ties the random assignment and similar earlier sales to the result, which is what supports a causal reading. Choice A gives only a proposed mechanism, and choices C and D give only the design or only the result."
  },
] satisfies Question[]
