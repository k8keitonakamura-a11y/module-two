import type { Question } from '../../types'

export default [
  {
    id: 'q1-rw1-01', type: 'mc', domain: 'Craft and Structure', skill: 'Words in Context', difficulty: 'medium',
    passage: "Kite makers in the coastal town of Averly once guarded their frame designs as trade secrets. The town's kite makers today are far more ______: they publish measured drawings of their frames, hold open workshops, and answer questions even from rivals.",
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["meticulous", "forthcoming", "competitive", "nostalgic"], answer: 1,
    explanation: "Publishing drawings and answering rivals' questions shows a willingness to share information, which is what \"forthcoming\" means, and it contrasts with guarding secrets. \"Meticulous\" could describe someone who makes measured drawings, but it means careful, not open, so it does not contrast with secrecy.",
  },
  {
    id: 'q1-rw1-02', type: 'mc', domain: 'Information and Ideas', skill: 'Command of Evidence', difficulty: 'medium',
    passage: "Textile researcher Noor Halvorsen tested four umbrella fabrics. She recorded how long each took to dry and how much water passed through it during a heavy spray. Halvorsen concluded that the fabric that dried fastest was also the one that let the most water through.",
    figure: {
      kind: 'table', title: 'Performance of Four Umbrella Fabrics',
      headers: ['Fabric', 'Drying time (minutes)', 'Water passed through (milliliters)'],
      rows: [['A', '12', '31'], ['B', '19', '18'], ['C', '27', '9'], ['D', '34', '4']],
    },
    prompt: "Which choice best describes data from the table that support Halvorsen's conclusion?",
    choices: [
      "Fabric D took 34 minutes to dry and let 4 milliliters of water through.",
      "Fabric A let 31 milliliters of water through, while fabric D let only 4 milliliters through.",
      "Fabric B dried in less time than fabric C did and let twice as much water through.",
      "Fabric A dried in less time than any other fabric did and let more water through than any other fabric did.",
    ], answer: 3,
    explanation: "The conclusion links two facts about one fabric: it dried fastest and it let the most water through. Only choice D states both, and the table confirms them for fabric A (12 minutes and 31 milliliters). Choice B is accurate but says nothing about drying time.",
  },
  {
    id: 'q1-rw1-03', type: 'mc', domain: 'Information and Ideas', skill: 'Inferences', difficulty: 'hard',
    passage: "When a mountain district replaced its foot carriers with mail trucks, letters began reaching the valley towns a day sooner. The trucks, however, could not climb past the end of the road. Residents of the hamlets above it now had to walk down to collect mail that carriers had once brought to their doors every day, and many made the trip only once a week. For these residents, the change therefore meant that ______",
    prompt: "Which choice most logically completes the text?",
    choices: [
      "letters took longer to travel to the valley towns than they had before.",
      "far fewer letters were being sent to the hamlets than in earlier years.",
      "a letter could take longer to reach them even though it arrived in the valley sooner.",
      "foot carriers would soon have to be hired again to serve the hamlets.",
    ], answer: 2,
    explanation: "Letters gained a day on the way to the valley, but a resident who collected mail weekly could wait several days more for a letter that used to come to the door. Choice A contradicts the first sentence. The text gives no information about the number of letters sent (choice B) or about future hiring (choice D).",
  },
  {
    id: 'q1-rw1-04', type: 'mc', domain: 'Standard English Conventions', skill: 'Boundaries', difficulty: 'medium',
    passage: "Beneath each wooden bar of a marimba hangs a hollow ______ this resonator strengthens the sound when the bar is struck.",
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["tube;", "tube,", "tube", "tube, which"], answer: 0,
    explanation: "The words before and after the blank each form a complete sentence, so a semicolon can join them. A comma alone (choice B) creates a comma splice, and no punctuation (choice C) creates a run-on.",
  },
  {
    id: 'q1-rw1-05', type: 'mc', domain: 'Expression of Ideas', skill: 'Transitions', difficulty: 'easy',
    passage: "Lighthouse keepers once climbed the tower several times a night to trim wicks and refill oil lamps. Automatic electric lights need no such attention. ______ most lighthouses today operate without a resident keeper.",
    prompt: "Which choice completes the text with the most logical transition?",
    choices: ["Similarly,", "As a result,", "Nevertheless,", "For example,"], answer: 1,
    explanation: "Because automatic lights do not need constant care, a keeper no longer has to live on site, so the last sentence states a result. \"Nevertheless\" would signal a contrast, but the absence of keepers is just what the previous sentence leads a reader to expect.",
  },
] satisfies Question[]
