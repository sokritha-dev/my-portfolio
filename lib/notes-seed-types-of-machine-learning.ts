import type { SeedBodyBlock, SeedNote } from "./notes-seed-data";

/**
 * Faithful to types-of-machine-learning-draft.md.
 * Light addition: internal path to the LLM beginner note.
 */
export const typesOfMachineLearningTakeaways = [
  "What: machine learning has three main types, plus some mixes of them. Supervised learning learns from examples with answers. Unsupervised learning finds patterns with no answers. Reinforcement learning learns by trying and getting rewards.",
  "Who: anyone curious about AI who wants a simple map first. No tech background needed.",
  "Why: when you know which type is behind a tool, you know what it needs and what it is good at.",
  "When: you meet all three every day: spam filters, shop recommendations, bank alerts, game bots, and chatbots.",
  "How: the difference is the kind of feedback the machine gets while it learns.",
];

/** Body without images — seed script inserts the three-types diagram. */
export const typesOfMachineLearningBodyWithoutImages: SeedBodyBlock[] = [
  {
    _type: "noteParagraph",
    text: "A machine can learn like a student with a teacher, like a kid sorting toys, or like a dog learning tricks for treats.",
  },

  { _type: "noteHeading", heading: "First, what is machine learning?" },
  {
    _type: "noteParagraph",
    text: 'Normally, a programmer writes exact rules. For a spam filter, a rule might be: "If the email says \'free money\', move it to spam."',
  },
  {
    _type: "noteParagraph",
    text: "That breaks fast. Spammers change their words, and nobody can write every rule.",
  },
  {
    _type: "noteParagraph",
    text: "Machine learning is a different way. We show the computer many examples and let it find the pattern itself. Show it thousands of spam and normal emails, and it learns what spam usually looks like.",
  },
  {
    _type: "noteParagraph",
    text: "What comes out of this learning is called a model: a program that learned patterns from examples. An LLM is one kind of model, as I explained in What Is an LLM? (/notes/what-is-an-llm). There are many others.",
  },
  {
    _type: "noteParagraph",
    text: "There are three main types (and a few mixes of them, which I'll touch on later). They differ in one thing: what kind of feedback the machine gets while it learns.",
  },
  // IMAGE: three-types inserted by seed script

  {
    _type: "noteHeading",
    heading: "1. Supervised learning: learning with answers",
  },
  {
    _type: "noteParagraph",
    text: "The everyday picture: flashcards with the answer on the back. You guess, flip the card, and check. Or a teacher who marks your homework.",
  },
  {
    _type: "noteParagraph",
    text: 'Here, every example comes with the right answer, called a label. The machine guesses, compares with the label, and adjusts. After thousands of cards, it can answer new questions it has never seen.',
  },
  {
    _type: "noteParagraph",
    text: 'A label is not only "yes" or "no". It can be any right answer: one of many choices (cat, dog, or bird), a number (a price), or even the words someone said in a voice recording. What matters is that each example comes with the answer we want the machine to learn.',
  },
  {
    _type: "noteParagraph",
    text: "Real examples:",
  },
  {
    _type: "noteTable",
    caption: "Supervised learning examples",
    headers: ["Example", "What it learns from", "What it does"],
    rows: [
      {
        cells: [
          "Spam filter",
          'Past emails marked "spam" or "not spam"',
          "Sorts new emails",
        ],
      },
      {
        cells: [
          "House price guess",
          "Past sales, with the size, rooms, and price of each house",
          "Guesses the price of a new house",
        ],
      },
      {
        cells: [
          "Photo tagging",
          'Photos marked "cat" or "dog"',
          "Tags new photos",
        ],
      },
    ],
  },
  {
    _type: "noteParagraph",
    text: "These are only a few cases. It is also used to judge if a loan customer might not pay back, or to turn speech into text.",
  },
  {
    _type: "noteParagraph",
    text: "It comes in two kinds:",
  },
  {
    _type: "noteBullets",
    items: [
      'Picking a category is called classification. Spam or not? Cat or dog?',
      "Guessing a number is called regression. What price? How many ice creams will we sell tomorrow?",
    ],
  },
  {
    _type: "noteParagraph",
    text: "The catch: someone has to collect the answers. A million photos means a million labels.",
  },

  {
    _type: "noteHeading",
    heading: "2. Unsupervised learning: finding patterns alone",
  },
  {
    _type: "noteParagraph",
    text: 'The everyday picture: you get a big bag of mixed LEGO and the words "sort it". No instructions. You group them by shape or color. Nobody told you the groups. You found them yourself.',
  },
  {
    _type: "noteParagraph",
    text: "Here, the machine gets data with no answers. It looks for things that are similar, or patterns that repeat.",
  },
  {
    _type: "noteParagraph",
    text: "Real examples:",
  },
  {
    _type: "noteTable",
    caption: "Unsupervised learning examples",
    headers: ["Example", "What it looks at", "What it finds"],
    rows: [
      {
        cells: [
          "Grouping shop customers",
          "Buying history",
          'Groups like "buys small things often" or "only buys on sale"',
        ],
      },
      {
        cells: [
          '"Customers also bought"',
          "What people buy together",
          "Pasta buyers often buy pasta sauce too",
        ],
      },
      {
        cells: [
          "Unusual bank payments",
          "Your normal payments",
          "One big payment from another country that doesn't fit",
        ],
      },
    ],
  },
  {
    _type: "noteParagraph",
    text: "The machine doesn't name the customer groups. People do. And real recommendation tools use many methods; this is one simple idea.",
  },
  {
    _type: "noteParagraph",
    text: "These are only a few cases. It can also group news articles by topic.",
  },
  {
    _type: "noteParagraph",
    text: 'The catch: with no answers, the machine can\'t say if its groups are "right". A person has to check.',
  },

  {
    _type: "noteHeading",
    heading: "3. Reinforcement learning: learning by trying",
  },
  {
    _type: "noteParagraph",
    text: 'The everyday picture: training a dog. Sit gets a treat. Jumping on the sofa gets a firm "no". After many tries, the dog does more of what earns treats. Learning a video game is the same: you press buttons, watch your score, and slowly improve.',
  },
  {
    _type: "noteParagraph",
    text: "Here, a learner (called an agent) tries actions. After each one, it gets a reward (plus) or a penalty (minus). Its goal is a high score over time. Nobody tells it the right move.",
  },
  {
    _type: "noteParagraph",
    text: "Real examples:",
  },
  {
    _type: "noteTable",
    caption: "Reinforcement learning examples",
    headers: ["Example", "What it tries", "What earns a reward"],
    rows: [
      {
        cells: ["Game-playing AI", "Moves in a game", "A higher score or a win"],
      },
      {
        cells: [
          "Robots learning to walk",
          "Leg movements",
          "Walking fast and smoothly",
        ],
      },
      {
        cells: [
          "Chatbots",
          "Different answers",
          "Answers people rank as better",
        ],
      },
    ],
  },
  {
    _type: "noteParagraph",
    text: "A few details:",
  },
  {
    _type: "noteBullets",
    items: [
      "DeepMind trained programs to play old Atari games using only the screen and the score. Its AlphaGo program learned partly by playing against itself, and beat a top human Go player in 2016.",
      "Robots often practice first in a computer simulation, where falling is free.",
      "For chatbots, this is called RLHF (reinforcement learning from human feedback). OpenAI described using it for its InstructGPT models.",
    ],
  },
  {
    _type: "noteParagraph",
    text: "These are only a few cases. It fits any job where a machine takes step after step and gets a score, like a warehouse robot.",
  },
  {
    _type: "noteParagraph",
    text: "The catch: it needs a lot of tries, so it is often done in games or simulations, where mistakes are cheap.",
  },

  {
    _type: "noteHeading",
    heading: "What about LLMs? Mixes of the main types",
  },
  {
    _type: "noteParagraph",
    text: "In my LLM post (/notes/what-is-an-llm), I said an LLM learns by covering the next word and guessing it. Which type is that?",
  },
  {
    _type: "noteParagraph",
    text: "The three types above are the main ones, not the only ones. Some methods mix them. The best-known mix is self-supervised learning, and it is how LLMs learn.",
  },
  {
    _type: "noteParagraph",
    text: 'It works like supervised learning, because every example has an answer. But no person writes the answers, because the text already holds them. Take "The cat sat on the mat". Hide "mat", and you have a question and an answer made from the text itself. Think of it as a flashcard that makes itself.',
  },
  {
    _type: "noteParagraph",
    text: "So you can think of it as supervised learning where the labels come for free. After this stage, some chatbots also get reinforcement learning with human feedback, as in the section above. That's why one chatbot can use more than one type.",
  },

  {
    _type: "noteHeading",
    heading: "The three main types side by side",
  },
  {
    _type: "noteTable",
    caption: "Supervised vs unsupervised vs reinforcement",
    headers: ["Type", "Gets answers?", "Everyday picture", "Example"],
    rows: [
      {
        cells: [
          "Supervised",
          "Yes, every example has one",
          "Flashcards, or a teacher marking homework",
          "Spam filter, house price guess",
        ],
      },
      {
        cells: [
          "Unsupervised",
          "No",
          "Sorting LEGO with no instructions",
          "Grouping customers, flagging unusual payments",
        ],
      },
      {
        cells: [
          "Reinforcement",
          "No answers, only a score after each try",
          "Training a dog with treats",
          "Game bots, robots learning to walk",
        ],
      },
    ],
  },

  {
    _type: "noteHeading",
    heading: "How do I tell which type it is?",
  },
  {
    _type: "noteParagraph",
    text: "Ask three quick questions:",
  },
  {
    _type: "noteBullets",
    items: [
      "Do I have examples with the right answers? Then it is supervised.",
      "Do I have only data, and want the machine to find groups or patterns? Then it is unsupervised.",
      "Does the machine take actions and get a score for them? Then it is reinforcement.",
    ],
  },
  {
    _type: "noteParagraph",
    text: "Real products often mix types. A chatbot uses more than one. So the three main types are a way to understand how a machine learned, not strict boxes.",
  },

  { _type: "noteHeading", heading: "Wrap-up" },
  {
    _type: "noteBullets",
    items: [
      "Machine learning means learning from examples instead of hand-written rules.",
      "Supervised: examples come with answers (flashcards).",
      "Unsupervised: no answers, it finds groups on its own (sorting LEGO).",
      "Reinforcement: it learns by trying, with rewards and penalties (training a dog).",
      "Mixes exist too. LLMs use self-supervised learning, a kind of supervised learning where the text makes its own answers.",
    ],
  },
  {
    _type: "noteParagraph",
    text: "I'll keep writing short beginner posts like this. Next I plan to cover tokens, the small pieces an LLM reads and writes.",
  },
];

/** Live now — 2026-11-02 ~1:30 PM ICT (UTC+7). */
export const typesOfMachineLearningNoteMeta: Omit<SeedNote, "body"> = {
  slug: "types-of-machine-learning",
  title: "The 3 Main Types of Machine Learning, Explained Simply",
  publishedAt: "2026-11-02T06:30:00.000Z",
  tags: ["AI", "Machine Learning", "Beginners"],
  takeaways: typesOfMachineLearningTakeaways,
};
