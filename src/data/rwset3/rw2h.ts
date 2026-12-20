import type { Question } from '../../types'

const WIC = 'Which choice completes the text with the most logical and precise word or phrase?'
const STD = 'Which choice completes the text so that it conforms to the conventions of Standard English?'
const TRANS = 'Which choice completes the text with the most logical transition?'
const INF = 'Which choice most logically completes the text?'
const SYN = 'Which choice most effectively uses relevant information from the notes to accomplish this goal?'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 's3-rw2h-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Glaciers move downhill under their own weight, but in cold, dry valleys the ice may creep forward only a few centimeters a day. The glacier's advance was so ______ that a hiker who watched it for an hour would see no motion at all.",
    prompt: WIC,
    choices: ["gradual", "violent", "sudden", "noisy"], answer: 0,
    explanation: "A hiker who sees no motion in an hour is watching a very slow advance, so \"gradual\" is correct. \"Violent\" and \"sudden\" describe fast change, and \"noisy\" says nothing about speed."
  },
  {
    id: 's3-rw2h-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "Eighteenth-century navigators could find latitude from the Sun's height at noon, but longitude required knowing the exact time at a fixed reference port. Because pendulum clocks failed on pitching decks, many captains relied on dead reckoning, a method that was inherently ______: small errors in estimated speed and heading accumulated over weeks at sea.",
    prompt: WIC,
    choices: ["self-correcting", "uncommon", "error-prone", "expensive"], answer: 2,
    explanation: "The clause after the colon explains the blank: small errors piled up over weeks, so the method was \"error-prone.\" \"Self-correcting\" is the opposite of what the passage describes, and nothing in the text concerns how rare or costly the method was."
  },
  {
    id: 's3-rw2h-03', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "Critics who dismissed Odile Brannock's early landscapes as merely decorative overlooked how deliberately she ______ conventional perspective: by tilting the horizon and flattening the foreground, she forced viewers to read the canvas as a surface rather than as a window.",
    prompt: WIC,
    choices: ["echoed", "misunderstood", "revered", "subverted"], answer: 3,
    explanation: "Tilting the horizon and flattening the foreground break the rules of conventional perspective on purpose, so \"subverted\" is correct. \"Echoed\" and \"revered\" suggest she followed those conventions, and \"misunderstood\" conflicts with \"deliberately.\""
  },
  {
    id: 's3-rw2h-04', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'hard',
    passage: "Ice cores show that carbon dioxide and temperature rose and fell together across hundreds of thousands of years. On the question of which change came first, however, the cores alone are ______: the gap between the two is too small for the record to resolve.",
    prompt: WIC,
    choices: ["emphatic", "unanimous", "equivocal", "dismissive"], answer: 2,
    explanation: "If the record cannot resolve which change came first, it gives no clear answer, which is what \"equivocal\" means. \"Emphatic\" and \"unanimous\" would mean the cores give a clear answer, and \"dismissive\" attributes an attitude to a body of data."
  },
  {
    id: 's3-rw2h-05', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'medium',
    passage: "The following text is adapted from a short story. An elderly woman writes to her niece.\n\nDear Tamsin, you asked why I kept the brass sextant when everything else from the ship was sold. It is useless to me; the mirror is cracked and the arc is bent. But on the night before he sailed, your uncle held it up to the kitchen window and measured the angle of a streetlamp, solemnly, as though the lamp were a star, and I have never been able to part with a thing that made him so happy. Keep your practical advice, dear. I am eighty-one and entitled to one useless object.",
    prompt: "Which choice best states the main purpose of the text?",
    choices: [
      "To teach the niece how a sextant is used to measure angles",
      "To explain, through a memory, why the narrator keeps an object that has no practical value",
      "To criticize the uncle for treating a navigational tool as a toy",
      "To describe the damage the sextant suffered during the voyage"
    ], answer: 1,
    explanation: "The narrator answers the niece's question by recalling a happy moment with her husband's sextant, so the text explains why she keeps a useless object. Choice A and D are details, not purposes, and the narrator speaks fondly of the uncle, so C is wrong."
  },
  {
    id: 's3-rw2h-06', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'hard',
    passage: "Critic Ansgar Veil's 1931 review of Perpetua Lund's painting Salt Market is remembered chiefly for its verdict that the work was \"a catalogue of surfaces.\" Yet the review's second paragraph, rarely quoted, praises the same canvas for the way its crowded stalls resist any single focal point. Veil seems not to have noticed that the second judgment undercuts the first: a catalogue implies equal attention to everything, which is precisely what he admired.",
    prompt: "Which choice best describes the function of the last sentence in the text?",
    choices: [
      "It points out that two assessments in the review are in tension with each other.",
      "It defends Veil's famous verdict against later criticism of it.",
      "It gives a further example of how crowded the composition of Salt Market is.",
      "It introduces a third objection that Veil raised against the painting."
    ], answer: 0,
    explanation: "The last sentence argues that Veil's praise for the lack of a focal point conflicts with his \"catalogue\" insult, so it identifies an inconsistency. Choice B is wrong because the sentence undercuts the verdict rather than defending it, and C and D describe content the sentence does not contain."
  },
  {
    id: 's3-rw2h-07', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'hard',
    passage: "Text 1\nGlaciologist Nadia Pellegrin argues that satellite measurements show an ice sheet's yearly mass loss has more than doubled since 2003, which she takes as clear evidence of a long-term acceleration driven by warming.\n\nText 2\nClimate physicist Joel Tamaki accepts that the satellite record shows a doubling but notes that it covers only seventeen years. Shifts in snowfall and ocean circulation operate over decades, he says, and could produce the same pattern without any lasting acceleration, so calling it a trend is premature.",
    prompt: "Based on the texts, how would Tamaki (Text 2) most likely respond to Pellegrin's conclusion in Text 1?",
    choices: [
      "He would reject the satellite measurements as too inaccurate to show any loss of mass.",
      "He would grant that the measured loss has risen but caution that so short a record cannot show the rise is a lasting acceleration.",
      "He would argue that the ice sheet is actually gaining mass over the long term.",
      "He would agree that acceleration is established but dispute that warming is its cause."
    ], answer: 1,
    explanation: "Tamaki accepts the doubling (the data) but says seventeen years is too short to separate a lasting acceleration from natural variation. Choice A contradicts his acceptance of the record, and C and D attribute claims to him that the text never makes."
  },

  // ---------- Information and Ideas ----------
  {
    id: 's3-rw2h-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'medium',
    passage: "For historians of climate, the logbooks kept aboard nineteenth-century merchant ships have proved unexpectedly valuable. Officers recorded wind direction, air temperature, and sea state every four hours, not for scientific purposes but to protect themselves from accusations of negligence if cargo was lost. Because these entries were made routinely, by trained observers, in regions where no weather stations existed, researchers now use them to reconstruct ocean conditions across whole decades.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Officers kept logbooks mainly because they wanted to advance scientific knowledge of the weather.",
      "Records kept for self-protection have become a useful source for reconstructing past ocean conditions.",
      "Weather stations produced less reliable data than merchant ships did in the nineteenth century.",
      "Cargo losses at sea were more common in the nineteenth century than historians once believed."
    ], answer: 1,
    explanation: "The text says the logs were kept to guard officers against blame yet now help reconstruct ocean conditions. Choice A contradicts \"not for scientific purposes,\" and C and D make comparisons or claims the text does not support."
  },
  {
    id: 's3-rw2h-09', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'hard',
    passage: "Art historian Cosima Dray argues that the nineteenth-century vogue for \"finish,\" meaning paintings with invisible brushwork, was less an aesthetic ideal than a commercial one. Patrons who paid by the square foot took smooth surfaces as proof of labor and therefore of value, and painters who left visible strokes were accused not of artlessness but of selling unfinished work at a finished price. When demand for such pictures slackened, Dray notes, the same brushwork was suddenly praised as \"vitality.\"",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Dray contends that a taste for smooth surfaces rested largely on economic assumptions rather than purely on aesthetic judgment.",
      "Dray claims that painters who left brushwork visible were generally less skilled than their rivals.",
      "Dray maintains that patrons who paid by the square foot preferred larger canvases to smaller ones.",
      "Dray suggests that demand for finished pictures slackened because brushwork came to be called \"vitality.\""
    ], answer: 0,
    explanation: "Dray links the taste for finish to how patrons judged value and notes the praise for brushwork arrived only when the market changed, so the preference was commercial. Choice D reverses cause and effect, and B and C assert things the text never says."
  },
  {
    id: 's3-rw2h-10', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'medium',
    passage: "Glaciologist Elin Torvald hypothesized that a layer of rock debris at least 5 centimeters thick slows the melting of glacier ice compared with bare ice. Her team measured daily melt at four plots on the same glacier, one of bare ice and three covered with debris of different thicknesses.",
    figure: {
      kind: 'table', title: 'Mean melt rate by surface',
      headers: ['Surface', 'Melt rate (cm per day)'],
      rows: [['Bare ice', '5.0'], ['1 cm of debris', '6.2'], ['5 cm of debris', '3.1'], ['20 cm of debris', '1.4']]
    },
    prompt: "Which choice best describes data from the table that support Torvald's hypothesis?",
    choices: [
      "The plots with 5 cm and 20 cm of debris melted at 3.1 and 1.4 cm per day, both lower than the 5.0 cm per day of bare ice.",
      "The plot with 1 cm of debris melted at 6.2 cm per day, faster than the bare ice plot.",
      "The plot with 1 cm of debris melted at 6.2 cm per day, while the plot with 5 cm melted at 3.1 cm per day.",
      "The bare ice plot melted at 5.0 cm per day, slower than the plot with 5 cm of debris, which melted at 3.1 cm per day."
    ], answer: 0,
    explanation: "The hypothesis concerns debris at least 5 cm thick, and the two such plots melted more slowly than bare ice. Choice B is accurate but concerns a 1 cm layer, which the hypothesis does not cover. Choice D misstates the data, since 3.1 is less than 5.0."
  },
  {
    id: 's3-rw2h-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'hard',
    passage: "Maritime historian Elspeth Kallio proposes that when shipping companies began issuing marine chronometers to their captains, the benefit grew with the length of the voyage: the longer the typical passage, the larger the proportional drop in groundings.",
    figure: {
      kind: 'table', title: 'Groundings per 1,000 voyages',
      headers: ['Voyage type', 'Before chronometers', 'After chronometers'],
      rows: [['Coastal (under 1 week)', '22', '20'], ['Regional (1 to 4 weeks)', '30', '21'], ['Long-haul (over 4 weeks)', '41', '18']]
    },
    prompt: "Which choice best describes data from the table that support Kallio's proposal?",
    choices: [
      "Before chronometers, long-haul voyages had the highest grounding rate (41) and coastal voyages the lowest (22).",
      "The grounding rate fell by about 9 percent for coastal voyages, about 30 percent for regional voyages, and about 56 percent for long-haul voyages.",
      "After chronometers, regional voyages had a higher grounding rate (21) than long-haul voyages (18).",
      "The grounding rate fell by roughly the same number of groundings, about 9 per 1,000, on every type of voyage."
    ], answer: 1,
    explanation: "Proportional drops are 2/22 (about 9%), 9/30 (30%), and 23/41 (about 56%), which grow with voyage length as Kallio proposes. Choices A and C are true but say nothing about the size of the drop, and D is false because the drops were 2, 9, and 23."
  },
  {
    id: 's3-rw2h-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'hard',
    passage: "Critic Wilhelmina Aurel claims that the loose, blurred handling of paint in Tobias Renk's late seascapes was a deliberate response to photography rather than a result of his failing eyesight.",
    prompt: "Which finding, if true, would most strongly support Aurel's claim?",
    choices: [
      "Renk's eyesight began to deteriorate in 1890, and the works he completed afterward show markedly looser brushwork.",
      "Renk exhibited alongside photographers in 1894 and was praised for the accuracy of his earlier harbor scenes.",
      "After cataract surgery restored much of his vision in 1896, Renk continued to paint loosely and wrote that photographs \"flatten the sea into a record.\"",
      "Contemporaries described Renk's late works as unfinished and compared them unfavorably with photographs."
    ], answer: 2,
    explanation: "If the loose style continued after Renk's sight improved, poor vision cannot explain it, and his remark about photographs points to a deliberate response. Choice A fits the eyesight explanation Aurel rejects, and B and D do not address why he changed his style."
  },
  {
    id: 's3-rw2h-13', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'medium',
    passage: "In the Karsten ice cap, annual layers from warm years are thicker at the high summit, where it is too cold for melt and the extra moisture in warmer air falls as snow. At the low margin, however, layers from warm years are thinner, because summer melt removes more snow than the extra moisture adds. Researchers who compared cores from both sites therefore concluded that the thickness of a layer ______.",
    prompt: INF,
    choices: [
      "cannot show whether a year was warm or cold unless the elevation of the core site is taken into account",
      "is a more reliable guide to temperature at low elevations than at high ones",
      "is unaffected by summer melt at either of the two sites",
      "shows that warm years produce thinner layers at every elevation"
    ], answer: 0,
    explanation: "Warm years make layers thicker at the summit but thinner at the margin, so thickness only signals temperature once elevation is known. Choice D is contradicted by the summit data, C by the margin data, and B has no support in the text."
  },
  {
    id: 's3-rw2h-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Maritime historian Anneli Voss notes that eighteenth-century sailing directions for the northern route described landmarks by the color and shape of cliffs, whereas directions for the southern route gave compass bearings and depths in fathoms. Landmarks can be used only in daylight and clear weather, while bearings and soundings can be taken at night and in fog. From this, Voss infers that the southern route ______.",
    prompt: INF,
    choices: [
      "was surveyed more recently than the northern route",
      "was a shorter passage than the northern route",
      "was probably used more often by captains who had to navigate in darkness or poor visibility",
      "was less hazardous than the northern route"
    ], answer: 2,
    explanation: "Directions built on bearings and soundings can be followed when landmarks cannot be seen, so the southern route was likely sailed more often in such conditions. Choices A, B, and D bring in survey dates, distance, and danger, none of which the directions' format establishes."
  },

  // ---------- Standard English Conventions ----------
  {
    id: 's3-rw2h-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "Each autumn, the survey team records three measurements at every stake on the ______ of the stake above the ice, the depth of the snow, and the density of the snow.",
    prompt: STD,
    choices: ["glacier, the height", "glacier; the height", "glacier: the height", "glacier the height"], answer: 2,
    explanation: "A colon correctly follows a complete clause to introduce the list of three measurements. A comma or no punctuation runs the clause into the list, and a semicolon must join two independent clauses, but a list is not one."
  },
  {
    id: 's3-rw2h-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "Brannock's early canvases were small and ______ late work, however, covers entire walls in pale, saturated color.",
    prompt: STD,
    choices: ["dark, however; her", "dark however, her", "dark, her", "dark; her"], answer: 3,
    explanation: "The sentence joins two independent clauses, and a semicolon does that correctly. A comma alone creates a splice, and the \"however\" inside the second clause is already set off by commas, so the other options either add it again incorrectly or leave the clauses unpunctuated."
  },
  {
    id: 's3-rw2h-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'hard',
    passage: "The following text is adapted from a short story. An elderly woman writes to her grandson.\n\nYour grandfather's journal—a leather-bound thing, its pages swollen with salt water, its ink bled into gray ______ the wreck when the charts did not, and it now sits on the shelf above my desk.",
    prompt: STD,
    choices: ["clouds, survived", "clouds; survived", "clouds survived", "clouds—survived"], answer: 3,
    explanation: "The dash after \"journal\" opens an interrupting description, so a closing dash must end it before the verb \"survived.\" The commas inside the description do not close it, and a comma, semicolon, or nothing leaves the opening dash unmatched."
  },
  {
    id: 's3-rw2h-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'hard',
    passage: "The expedition's leader, who had crossed the ice sheet twice before and who insisted that the pack ice would open by ______ both ships to turn west toward the open water.",
    prompt: STD,
    choices: ["July, ordered", "July ordered", "July; ordered", "July: ordered"], answer: 0,
    explanation: "The clause beginning \"who had crossed\" is a nonessential interruption opened by a comma after \"leader,\" so it must close with a comma before the verb \"ordered.\" Omitting it, or using a semicolon or colon, separates the subject from its verb incorrectly."
  },
  {
    id: 's3-rw2h-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "The sequence of annual layers visible in the ice cores, together with the volcanic ash bands that mark known eruptions, ______ researchers to date each layer to within a year.",
    prompt: STD,
    choices: ["allow", "were allowing", "allows", "have allowed"], answer: 2,
    explanation: "The subject is the singular \"sequence\"; the phrase beginning \"together with\" does not make it plural. The singular verb \"allows\" agrees with it, while \"allow,\" \"were allowing,\" and \"have allowed\" are plural."
  },
  {
    id: 's3-rw2h-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "Cracked by centuries of changing humidity and darkened by candle smoke, ______",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: [
      "the conservators found little of the altarpiece's original color visible.",
      "the altarpiece showed conservators little of its original color.",
      "the conservators' first task was recovering the altarpiece's color.",
      "it was difficult for conservators to see the altarpiece's original color."
    ], answer: 1,
    explanation: "An introductory modifier must describe the noun that comes right after it, and only the altarpiece was cracked and darkened. Choices A and C make the conservators the cracked object, and D opens with \"it,\" which has no referent."
  },
  {
    id: 's3-rw2h-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "The following text is adapted from a short story. An elderly man writes to his brother.\n\nDear Anselm, you ask whether I remember the winter the river froze. I do. Neither my sister nor the neighbors who gathered on the porch ______ ready for how loud the ice would be when it broke.",
    prompt: STD,
    choices: ["was", "is", "were", "has been"], answer: 2,
    explanation: "With \"neither...nor,\" the verb agrees with the subject nearer to it, \"neighbors,\" which is plural, and the events are in the past, so \"were\" is correct. \"Was\" agrees with \"sister\" instead, and \"is\" and \"has been\" are in the wrong tense."
  },

  // ---------- Expression of Ideas ----------
  {
    id: 's3-rw2h-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "From a distance, glaciers look solid and still. ______ they flow continuously, deforming slowly under their own weight.",
    prompt: TRANS,
    choices: ["Similarly,", "Therefore,", "Specifically,", "In reality,"], answer: 3,
    explanation: "The second sentence corrects the impression of stillness given in the first, so \"In reality,\" is the logical transition. \"Similarly\" and \"Specifically\" suggest agreement or detail, and \"Therefore\" implies a result that is not present."
  },
  {
    id: 's3-rw2h-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'medium',
    passage: "Critics praised the portrait's exact likeness of the merchant who commissioned it. ______ the painter's contemporaries found its cold palette unsettling, and several collectors refused to hang it.",
    prompt: TRANS,
    choices: ["Likewise,", "As a result,", "For instance,", "Even so,"], answer: 3,
    explanation: "The sentences contrast praise for the likeness with a negative reaction to the colors, so \"Even so,\" is correct. \"Likewise\" and \"For instance\" signal agreement or an example, and \"As a result\" claims the praise caused the dislike."
  },
  {
    id: 's3-rw2h-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'hard',
    passage: "Greenland ice cores show that temperatures rose several degrees within a few decades during the last glacial period. ______ such abrupt shifts are not evidence that today's warming is natural: the earlier events were regional, were driven by changes in ocean circulation, and left no comparable signature in atmospheric carbon dioxide.",
    prompt: TRANS,
    choices: ["For this reason,", "That said,", "Put differently,", "Consequently,"], answer: 1,
    explanation: "The first sentence is a fact that might seem to suggest warming can be natural; the second qualifies it by saying the comparison fails. \"That said,\" marks that concession. The other choices signal a result or restatement, but the second sentence neither follows from nor repeats the first."
  },
  {
    id: 's3-rw2h-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: "While researching a topic, a student has taken the following notes:\n\n• Imogen Hartwell (1872–1951) worked in the fishing port of Saltreach.\n• Her 1904 painting Net Menders shows six women seated in a tight row, painted in muted greys.\n• Her 1923 painting Net Menders at Noon shows the same subject in saturated yellows and blues.\n• Hartwell painted both works from the same harbor-side shed.",
    prompt: "The student wants to explain how Hartwell's treatment of a single subject changed over her career. " + SYN,
    choices: [
      "Hartwell, who worked in Saltreach, painted a shed beside the harbor.",
      "In 1904, Hartwell painted six women seated in a tight row in muted greys.",
      "Both of Hartwell's Net Menders paintings were made in the same harbor-side shed in Saltreach.",
      "Hartwell painted women mending nets twice, in muted greys in 1904 and in saturated yellows and blues in 1923."
    ], answer: 3,
    explanation: "Choice D gives the same subject at two dates with the contrasting palettes, which shows the change. Choice B describes only the earlier painting, and A and C mention the setting, which stayed the same."
  },
  {
    id: 's3-rw2h-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n\n• The backstaff was a navigation instrument used by sailors from the early 1600s.\n• Earlier instruments required the user to look directly at the Sun to measure its height.\n• Looking at the Sun could damage the user's eyes.\n• The backstaff let a navigator measure the Sun's height with his back to the Sun.\n• The Sun's height at noon is used to calculate latitude.\n• The octant gradually replaced the backstaff in the 1700s.",
    prompt: "The student wants to explain the advantage of the backstaff over earlier instruments to an audience unfamiliar with navigation. " + SYN,
    choices: [
      "The backstaff, used from the early 1600s, was gradually replaced by the octant in the 1700s.",
      "Because the backstaff let navigators measure the Sun's height, which gives latitude, with their backs to the Sun, they did not have to look at it directly as earlier instruments required.",
      "Earlier instruments required a direct look at the Sun, which could damage the user's eyes, and the Sun's height at noon is used to calculate latitude.",
      "The backstaff was a navigation instrument that sailors used from the early 1600s to measure the Sun's height."
    ], answer: 1,
    explanation: "Choice B states the advantage (measuring without facing the Sun) and ties it to why the measurement matters. Choice C describes only the earlier instruments and never mentions the backstaff, and A and D give history or function without the advantage."
  },
  {
    id: 's3-rw2h-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'hard',
    passage: "While researching a topic, a student has taken the following notes:\n\n• Glaciologist Idris Calloway's team monitored 40 alpine glaciers from 2005 to 2020.\n• North-facing glaciers lost an average of 6 percent of their mass.\n• South-facing glaciers lost an average of 14 percent of their mass.\n• The team attributes the difference to greater solar exposure on south-facing slopes.\n• The team notes that the study did not measure debris cover, which also affects melting.",
    prompt: "The student wants to present the study's main finding and the team's explanation of it to a general audience. " + SYN,
    choices: [
      "Calloway's team monitored 40 alpine glaciers for fifteen years, finding that north-facing glaciers lost 6 percent of their mass.",
      "South-facing glaciers lost 14 percent of their mass and north-facing glaciers 6 percent, though debris cover, which also affects melting, was not measured.",
      "Because the team did not measure debris cover, it cannot say why south-facing glaciers lost more mass than north-facing ones.",
      "Over fifteen years, south-facing alpine glaciers lost more mass (14 percent) than north-facing ones (6 percent), a difference Calloway's team attributes to greater solar exposure."
    ], answer: 3,
    explanation: "Choice D states the finding with both figures and gives the team's explanation. Choice B gives the finding and a limitation but not the explanation, A reports only one of the two results, and C contradicts the team's stated attribution."
  },
] satisfies Question[]
