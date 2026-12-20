import type { Question } from '../../types'

const WIC = 'Which choice completes the text with the most logical and precise word or phrase?'
const STD = 'Which choice completes the text so that it conforms to the conventions of Standard English?'
const TRANS = 'Which choice completes the text with the most logical transition?'
const INF = 'Which choice most logically completes the text?'

export default [
  // ---------- Craft and Structure ----------
  {
    id: 's3-rw2e-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "The ruby-throated hummingbird weighs less than a nickel, so its long migration seems ______. Even so, each fall many of these tiny birds cross the Gulf of Mexico in a single nonstop flight.",
    prompt: WIC,
    choices: ["improbable", "routine", "leisurely", "optional"], answer: 0,
    explanation: "A bird lighter than a nickel making a huge nonstop flight would seem unlikely, so \"improbable\" fits, and \"Even so\" confirms the contrast. \"Routine\" and \"leisurely\" do not match the bird's tiny size, and \"optional\" does not describe how the flight seems."
  },
  {
    id: 's3-rw2e-02', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "Education researcher Samuel Brandvold found that students who explain a new idea to a classmate remember it longer. The act of ______ the idea in their own words, he suggests, helps students notice what they have not yet understood.",
    prompt: WIC,
    choices: ["restating", "avoiding", "copying", "postponing"], answer: 0,
    explanation: "Students explain the idea \"in their own words,\" so the word must mean putting it into new words: \"restating.\" \"Copying\" contradicts \"own words,\" and \"avoiding\" and \"postponing\" would not help students notice gaps in understanding."
  },
  {
    id: 's3-rw2e-03', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'easy',
    passage: "The following text is from an original poem.\n\nThe river ______ past the sleeping towns,\nnever stopping to learn their names,\nnever turning to look back\nat the bridges it has passed beneath.",
    prompt: WIC,
    choices: ["stalls", "lingers", "hurries", "retreats"], answer: 2,
    explanation: "The river is described as \"never stopping\" and \"never turning to look back,\" so it moves swiftly onward: \"hurries.\" \"Stalls\" and \"lingers\" suggest staying put, and \"retreats\" suggests going backward."
  },
  {
    id: 's3-rw2e-04', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "Young songbirds learn their songs by listening to adults. Their first attempts, called subsong, are quiet, rambling, and ______, bearing little resemblance to the crisp, patterned songs the same birds will sing as adults.",
    prompt: WIC,
    choices: ["elaborate", "forceful", "consistent", "unstructured"], answer: 3,
    explanation: "Subsong is \"rambling\" and unlike the \"patterned\" adult song, so \"unstructured\" fits. \"Consistent\" and \"elaborate\" suggest an orderly, complex pattern, and \"forceful\" contradicts the description of the song as quiet."
  },
  {
    id: 's3-rw2e-05', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'medium',
    passage: "In many theaters, the stage floor slopes slightly upward away from the audience, a design known as a raked stage. The slope helps spectators in the rear rows see actors who are standing far from the front. It also left its mark on theater language: the word \"upstage,\" meaning the area farthest from the audience, comes from this arrangement.",
    prompt: "Which choice best states the main purpose of the text?",
    choices: [
      "To explain a feature of theater design and how it gave rise to a common stage term",
      "To argue that all theaters should be built with a sloped stage floor",
      "To compare the benefits of raked stages with those of flat stages",
      "To describe how actors move on a stage during a performance"
    ], answer: 0,
    explanation: "The text describes the raked stage, says why it is useful, and then notes that it produced the word \"upstage.\" Choice B makes a recommendation the text never makes, and C and D describe comparisons or topics the text does not develop."
  },
  {
    id: 's3-rw2e-06', type: 'mc', domain: 'Craft and Structure', skill: 'Text Structure and Purpose', difficulty: 'medium',
    passage: "Many teachers assume that rereading a chapter is the best way to prepare for a test. Cognitive scientist Elena Voss and her team challenge that assumption. In their experiment, students who spent half their study time answering practice questions outperformed students who spent all of it rereading. The finding suggests that pulling information out of memory strengthens it more than simply seeing it again.",
    prompt: "Which choice best describes the function of the second sentence in the text as a whole?",
    choices: [
      "It gives an example that supports the belief described in the first sentence.",
      "It summarizes the results of an experiment conducted by researchers.",
      "It explains why rereading a chapter is an ineffective study method.",
      "It introduces researchers who dispute the belief described in the first sentence."
    ], answer: 3,
    explanation: "The first sentence states a common assumption, and the second names researchers who \"challenge\" it, setting up the experiment that follows. Choice B describes the third sentence, and C describes the final sentence. Choice A reverses the second sentence's relationship to the first."
  },
  {
    id: 's3-rw2e-07', type: 'mc', domain: 'Craft and Structure', skill: 'Cross-Text Connections', difficulty: 'hard',
    passage: "Text 1\nScenic designer Tomas Ibarra holds that audiences need richly detailed sets, with real doors, painted wallpaper, and period furniture, in order to believe in the world of a play. Without such detail, he argues, spectators are constantly reminded that they are sitting in a theater.\n\nText 2\nDirector Naomi Feld staged the same play twice, once with an elaborate set and once on a nearly bare stage with a few props. After each run she surveyed the audiences. Those who saw the bare-stage version recalled more of the dialogue and were more likely to say they had lost track of time.",
    prompt: "Based on the texts, how would Feld (Text 2) most likely respond to Ibarra's argument in Text 1?",
    choices: [
      "She would agree that audiences are distracted by a bare stage but argue that the distraction improves their memory of the dialogue.",
      "She would cite her survey results as a reason to doubt that detailed sets are necessary for audiences to become absorbed in a play.",
      "She would argue that a bare stage is a more realistic setting than an elaborate set built to resemble a real place.",
      "She would agree with Ibarra that detailed sets help, but suggest that they cost too much for most theaters."
    ], answer: 1,
    explanation: "Ibarra claims detail is required for belief and absorption, while Feld's audiences at the nearly bare production reported more absorption and recalled more dialogue, which casts doubt on his claim. Choice A says the bare stage was distracting, which Feld's results do not show. Choices C and D bring in realism and cost, which neither text discusses."
  },

  // ---------- Information and Ideas ----------
  {
    id: 's3-rw2e-08', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "In several species of weaver birds, the male builds an elaborate nest by knotting blades of grass onto a branch. A female then inspects it. If she is not impressed, she rejects it, and the male often tears the nest apart and starts again. Nests that are finally accepted tend to be more tightly woven than the ones that were rejected.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "A female's judgment shapes how male weaver birds build, since a rejected nest is often rebuilt.",
      "Male weaver birds build nests that are stronger than the nests of other birds.",
      "Female weaver birds build nests alone and then invite males to join them.",
      "Weaver birds avoid building nests on branches where other birds have nested."
    ], answer: 0,
    explanation: "The text describes the male building, the female inspecting, and the male redoing the work when she rejects it, so her judgment drives the outcome. Choice B compares weavers to other birds, and C reverses who builds. Choice D is not mentioned."
  },
  {
    id: 's3-rw2e-09', type: 'mc', domain: 'Information and Ideas', skill: 'Central Ideas and Details', difficulty: 'easy',
    passage: "Education researcher Hal Brandt analyzed 200 classroom recordings. When teachers paused for at least three seconds after asking a question, students gave longer answers and more of them volunteered. Yet most teachers waited less than one second, as if the silence were uncomfortable. Brandt concludes that a brief pause is a teaching tool rather than a lapse in the lesson.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Teachers who ask many questions tend to get shorter answers from their students.",
      "A short pause after a question can improve student participation, though many teachers do not use one.",
      "Students are uncomfortable with silence and prefer that teachers answer questions for them.",
      "Classroom recordings are the most reliable way to evaluate a teacher's skill."
    ], answer: 1,
    explanation: "The text reports that pauses of three seconds or more led to longer answers and more volunteers, while most teachers pause far less. Choice C attributes the discomfort to students, but the text suggests it is the teachers' discomfort. Choices A and D are not supported."
  },
  {
    id: 's3-rw2e-10', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'easy',
    passage: "Ornithologist Wanda Pruitt proposed that the more often parent songbirds feed their nestlings, the heavier the nestlings become. She recorded feeding rates at four nests and weighed the chicks when they were ten days old.",
    figure: {
      kind: 'table', title: 'Feeding rate and nestling mass',
      headers: ['Nest', 'Feedings per hour', 'Average chick mass at day 10 (g)'],
      rows: [['1', '8', '11.2'], ['2', '14', '13.5'], ['3', '20', '16.1'], ['4', '26', '17.9']]
    },
    prompt: "Which choice most effectively uses data from the table to support Pruitt's proposal?",
    choices: [
      "Nest 4 received the most feedings per hour, at 26.",
      "Chicks at all four nests weighed more than 11 grams at ten days old.",
      "As feeding rates rose from 8 to 26 times per hour, average chick mass at day 10 rose from 11.2 grams to 17.9 grams.",
      "Nest 2 received 14 feedings per hour, which is fewer than Nest 3 received."
    ], answer: 2,
    explanation: "Pruitt links feeding frequency to chick mass, and only choice C reports both variables and shows mass rising along with feeding rate. Choices A, B, and D are accurate, but none of them connects feeding rate to chick mass."
  },
  {
    id: 's3-rw2e-11', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Textual)', difficulty: 'medium',
    passage: "The following text is from an original poem.\n\nI came down with the river, not against it,\nletting the brown current carry my small boat\npast willow roots and the slow cattle drinking.\nAt every bend I thought I would turn back;\nat every bend the water would not hear me.\n\nA student claims that the speaker feels some regret about the journey but cannot change its course.",
    prompt: "Which quotation from the poem most effectively illustrates the student's claim?",
    choices: [
      "\"At every bend I thought I would turn back; / at every bend the water would not hear me.\"",
      "\"I came down with the river, not against it,\"",
      "\"letting the brown current carry my small boat\"",
      "\"past willow roots and the slow cattle drinking.\""
    ], answer: 0,
    explanation: "The speaker thinks of turning back (regret) but the water \"would not hear me\" (no power to change course), which matches both parts of the claim. Choices B and C show the speaker being carried along willingly, and D only describes scenery."
  },
  {
    id: 's3-rw2e-12', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence (Quantitative)', difficulty: 'medium',
    passage: "Researcher Hollis Grant reported that after a school began a peer-tutoring program in 2019, the percentage of its students meeting the state reading standard rose quickly at first and then leveled off.",
    figure: {
      kind: 'line', title: 'Students meeting the state reading standard', xLabel: 'Year', yLabel: 'Percent of students',
      points: [{ x: '2018', y: 51 }, { x: '2019', y: 52 }, { x: '2020', y: 60 }, { x: '2021', y: 68 }, { x: '2022', y: 70 }, { x: '2023', y: 71 }]
    },
    prompt: "Which choice most effectively uses data from the graph to illustrate Grant's report?",
    choices: [
      "The percentage of students meeting the standard was highest in 2023, at 71%.",
      "The percentage rose by a total of 20 points from 2018 to 2023.",
      "The percentage jumped from 52% in 2019 to 68% in 2021 but then rose only to 71% by 2023.",
      "The percentage was below 55% in both 2018 and 2019, before the program began."
    ], answer: 2,
    explanation: "Grant describes a fast rise followed by a plateau, and choice C shows a 16-point gain in the first two years and only a 3-point gain in the next two. Choices A and B are accurate but do not show the change in pace, and D describes the years before the program."
  },
  {
    id: 's3-rw2e-13', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'medium',
    passage: "Many migratory birds time their departure from the tropics by the length of the day, which is the same every year, rather than by temperature. In recent warm springs, the insects that nesting birds feed to their chicks have emerged earlier than usual, but the birds still arrive at their northern breeding grounds on the usual date. As a result, the chicks of these birds are likely to ______.",
    prompt: INF,
    choices: [
      "grow faster than chicks did in cooler years",
      "hatch before the insects have emerged",
      "hatch after the peak supply of insects has already passed",
      "hatch earlier than chicks did in previous decades"
    ], answer: 2,
    explanation: "The insects emerge earlier but the birds arrive on schedule, so the chicks hatch after the insect peak. Choice B reverses the timing, and choice D is wrong because the birds' arrival date has not changed. Nothing suggests the chicks grow faster, which rules out choice A."
  },
  {
    id: 's3-rw2e-14', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "Education researcher Kenji Moriyama compared two ways of teaching a math procedure. In one, teachers showed the correct procedure first and then assigned practice. In the other, students first struggled for several minutes with unfamiliar problems before the procedure was shown. On an immediate quiz, the first group scored slightly higher. Six weeks later, however, the second group clearly outperformed the first on new problems that required adapting the procedure. These results suggest that the chief benefit of struggling first lies in ______.",
    prompt: INF,
    choices: [
      "producing higher scores on a quiz given right after the lesson",
      "reducing the time students need to learn the procedure",
      "improving students' memory for the exact steps of the procedure",
      "helping students apply what they learned flexibly to unfamiliar problems"
    ], answer: 3,
    explanation: "The advantage of the second group appeared only later and only on new problems that required adapting the procedure, which points to flexible application. Choice A is contradicted by the immediate quiz, where the first group did better. Choices B and C describe outcomes the study did not measure."
  },

  // ---------- Standard English Conventions ----------
  {
    id: 's3-rw2e-15', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "The barn owl hunts mostly by ______ heart-shaped face funnels even faint rustles toward its ears.",
    prompt: STD,
    choices: ["sound, its", "sound; its", "sound its", "sound its,"], answer: 1,
    explanation: "Both parts of the sentence are complete sentences, so they must be joined with a semicolon. A comma alone (choice A) creates a comma splice, and choices C and D leave the two sentences run together."
  },
  {
    id: 's3-rw2e-16', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "After a night of heavy rain, the two researchers ______ field notebooks were soaked, so they spent the morning drying the pages beside the fire.",
    prompt: STD,
    choices: ["researcher's", "researchers", "researchers'", "researchers's"], answer: 2,
    explanation: "The notebooks belong to two researchers, so the plural possessive \"researchers'\" is needed. Choice A is singular possessive, B has no apostrophe to show possession, and D is not a correct form."
  },
  {
    id: 's3-rw2e-17', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'easy',
    passage: "The stage crew checked three things before the curtain ______, the sound cues, and the trapdoor.",
    prompt: STD,
    choices: ["rose: the lights,", "rose, the lights,", "rose the lights,", "rose; the lights,"], answer: 0,
    explanation: "A colon is correct after a complete sentence to introduce a list that explains it. A comma (choice B) or no punctuation (choice C) leaves the list improperly joined, and a semicolon (choice D) must be followed by a complete sentence, not a list."
  },
  {
    id: 's3-rw2e-18', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "The set crew\u2014two carpenters, a painter, and a lighting ______ built the entire set for the spring play in nine days.",
    prompt: STD,
    choices: ["technician,", "technician;", "technician:", "technician\u2014"], answer: 3,
    explanation: "The dash before \"two carpenters\" opens an interruption, so a matching dash is needed to close it before the verb \"built.\" A comma, semicolon, or colon would not close the interruption and would separate the subject from its verb."
  },
  {
    id: 's3-rw2e-19', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "Each of the geese in the V-shaped formation ______ a turn at the front, where the flying is hardest, before dropping back to rest.",
    prompt: STD,
    choices: ["take", "have taken", "takes", "are taking"], answer: 2,
    explanation: "The subject is the singular \"Each,\" not \"geese,\" so the singular verb \"takes\" is correct. The plural noun in the phrase \"of the geese\" tempts the plural verbs in choices A, B, and D."
  },
  {
    id: 's3-rw2e-20', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'medium',
    passage: "The class had been given seats in the last row of the old theater. Unable to see the stage from the back row, ______",
    prompt: STD,
    choices: [
      "the actors' voices were hard to hear.",
      "the dialogue was lost to the students.",
      "the sound was too faint to follow.",
      "the students asked an usher to move them closer."
    ], answer: 3,
    explanation: "The opening phrase describes people who could not see, so the sentence must name those people right after the comma. Only choice D does so, with \"the students.\" In A, B, and C the phrase wrongly seems to describe voices, dialogue, or sound."
  },
  {
    id: 's3-rw2e-21', type: 'mc', domain: 'Standard English Conventions', skill: 'Form, Structure, and Sense', difficulty: 'hard',
    passage: "The night before the premiere, the stage manager discovered that the trapdoor had been nailed shut. Neither the lighting designer nor the two actors who had rehearsed the final scene ______ aware of the problem.",
    prompt: STD,
    choices: ["was", "were", "is", "has been"], answer: 1,
    explanation: "With \"neither...nor,\" the verb agrees with the subject closer to it, \"actors,\" which is plural, so \"were\" is correct. The narration is in the past tense, which rules out choices C and D, and \"was\" would agree with the singular \"designer,\" the farther subject."
  },

  // ---------- Expression of Ideas ----------
  {
    id: 's3-rw2e-22', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "A hummingbird's diet is mostly nectar, which is rich in sugar but contains little else. ______ the bird must feed dozens of times a day to meet its energy needs.",
    prompt: TRANS,
    choices: ["As a result,", "However,", "For instance,", "Similarly,"], answer: 0,
    explanation: "The bird's reliance on nectar causes its need to feed constantly, so a cause-and-effect transition fits. \"However\" signals a contrast, \"For instance\" an example, and \"Similarly\" a comparison, none of which matches the relationship."
  },
  {
    id: 's3-rw2e-23', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "Stage lighting is so bright that it can make performers' faces look pale and flat to people in the audience. ______ actors often apply heavier makeup than they would wear offstage.",
    prompt: TRANS,
    choices: ["In contrast,", "For this reason,", "For example,", "Meanwhile,"], answer: 1,
    explanation: "The washed-out look under bright lights explains why actors wear heavier makeup, so \"For this reason\" is the logical link. \"In contrast\" and \"Meanwhile\" do not express cause, and the second sentence is a result, not an example of the first."
  },
  {
    id: 's3-rw2e-24', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "Many teachers once believed that each student has a fixed learning style, such as visual or auditory, and that teaching to that style improves learning. ______ controlled studies have found no evidence that matching lessons to a preferred style raises achievement.",
    prompt: TRANS,
    choices: ["For example,", "However,", "Therefore,", "Likewise,"], answer: 1,
    explanation: "The first sentence gives a belief and the second reports that research does not support it, so a contrast transition is needed. \"Therefore\" and \"Likewise\" imply agreement, and \"For example\" would present the findings as an instance of the belief."
  },
  {
    id: 's3-rw2e-25', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: "While researching a topic, a student has taken the following notes:\n• Male satin bowerbirds build structures called bowers out of sticks.\n• They decorate the bowers with blue objects such as flowers, feathers, and bottle caps.\n• Bowers are not used as nests.\n• Females visit several bowers before choosing a mate.\n• Males with more blue decorations have been observed to mate more often.",
    prompt: "The student wants to explain the purpose of a bower to an audience unfamiliar with bowerbirds. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Satin bowerbirds decorate their bowers with blue objects such as flowers, feathers, and bottle caps.",
      "Females visit several bowers before choosing a mate.",
      "Males with more blue decorations have been observed to mate more often.",
      "Male satin bowerbirds build stick structures called bowers, not to nest in but to decorate with blue objects that attract visiting females."
    ], answer: 3,
    explanation: "Choice D defines a bower, says what it is not for, and states its purpose of attracting females. Choices A, B, and C each give a true detail but none defines the bower or explains why males build it."
  },
  {
    id: 's3-rw2e-26', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: "While researching a topic, a student has taken the following notes:\n• In 2021, the Marlow school district moved its high school start time from 7:30 a.m. to 8:30 a.m.\n• Researcher Gail Ostrander compared attendance records from the year before and the year after the change.\n• Average daily attendance rose from 91% to 94%.\n• The number of late arrivals fell by about one third.\n• Students reported getting about 40 more minutes of sleep on school nights.",
    prompt: "The student wants to summarize the change and its effect on average daily attendance. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Students reported getting about 40 more minutes of sleep on school nights.",
      "The number of late arrivals fell by about one third.",
      "After Marlow moved its high school start time from 7:30 a.m. to 8:30 a.m. in 2021, average daily attendance rose from 91% to 94%.",
      "Researcher Gail Ostrander compared attendance records from the year before and the year after the change."
    ], answer: 2,
    explanation: "Choice C states the change and the resulting attendance figures, which is exactly what the goal asks for. Choice A and B give other effects rather than attendance, and D describes the researcher's method without the results."
  },
  {
    id: 's3-rw2e-27', type: 'mc', domain: 'Expression of Ideas', skill: 'Rhetorical Synthesis', difficulty: 'medium',
    passage: "While researching a topic, a student has taken the following notes:\n• Many theaters have a fly system above the stage.\n• A fly system is a set of ropes, pulleys, and counterweights.\n• Crew members use it to raise scenery out of sight and lower it into place.\n• The name comes from the way scenery seems to \"fly\" up and down.\n• Counterweights balance a heavy piece so that one person can move it.",
    prompt: "The student wants to explain what a fly system is and how it lets a small crew move heavy scenery. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Many theaters have a fly system, named for the way scenery seems to \"fly\" up and down.",
      "Counterweights balance a heavy piece so that one person can move it.",
      "A fly system is a set of ropes, pulleys, and counterweights that is found above the stage in many theaters.",
      "A fly system, made of ropes, pulleys, and counterweights, lets crew members raise heavy scenery out of sight and lower it into place, because the counterweights balance the load."
    ], answer: 3,
    explanation: "Choice D defines the system and explains how it lets a crew move heavy scenery. Choice A gives the name's origin, B explains counterweights without defining the system, and C defines the system and its location but does not say how it moves scenery."
  },
] satisfies Question[]
