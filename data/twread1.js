// 📝 Test Words — Reading Questions (11/26/2026)
const twread1Data = [
  {
    "questionNumber": 1,
    "question": "What is the main idea of a story?",
    "hint": "Think of a big umbrella. It covers the whole book.",
    "image": "img/questions/ela-main-idea.svg",
    "imageAlt": "An umbrella over three small boxes",
    "answerOptions": [
      { "text": "The name of the person who wrote the book.", "rationale": "Explanation: That is the author.", "isCorrect": false },
      { "text": "The small facts on each page.", "rationale": "Explanation: Those are details. They help the main idea.", "isCorrect": false },
      { "text": "What the story is mostly about.", "rationale": "Explanation: The main idea is the big point of the whole story.", "isCorrect": true },
      { "text": "Where the story takes place.", "rationale": "Explanation: That is the setting.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 2,
    "question": "A book tells how sharks hunt, what sharks eat, and where sharks swim. What is the topic?",
    "hint": "A topic is just one or two words. What is the whole book about?",
    "image": "img/questions/tw-topic.svg",
    "imageAlt": "Shark",
    "answerOptions": [
      { "text": "Sharks", "rationale": "Explanation: The topic is what the text is about, in a word or two. This book is about sharks.", "isCorrect": true },
      { "text": "Sharks are amazing hunters of the sea.", "rationale": "Explanation: That is a whole sentence. That is closer to a main idea. A topic is just a word or two.", "isCorrect": false },
      { "text": "Swimming pools", "rationale": "Explanation: The book is about the sea, not swimming pools.", "isCorrect": false },
      { "text": "The author", "rationale": "Explanation: The author wrote the book. The topic is what the book is about.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 3,
    "question": "A test asks, 'Which detail best supports your answer?' What does 'supports' mean here?",
    "hint": "Think of a good clue in a mystery.",
    "image": "img/questions/tw-supports.svg",
    "imageAlt": "Sleuth or spy",
    "answerOptions": [
      { "text": "Says your answer is wrong", "rationale": "Explanation: A detail that says you are wrong does not help your answer.", "isCorrect": false },
      { "text": "Holds up a table", "rationale": "Explanation: Table legs support a table. But in reading, 'supports' means proves.", "isCorrect": false },
      { "text": "Proves your answer", "rationale": "Explanation: A detail supports your answer when the detail shows your answer is right.", "isCorrect": true },
      { "text": "Comes first in the story", "rationale": "Explanation: A good detail can be any place in the story.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 4,
    "question": "What is a supporting detail?",
    "hint": "Think of a table. The legs hold up the top. The top is the main idea.",
    "image": "img/questions/ela-detail.svg",
    "imageAlt": "A table: the top says main idea, the legs have question marks",
    "answerOptions": [
      { "text": "A fact or example that tells more about the main idea.", "rationale": "Explanation: Details hold up the main idea. They tell you more about it.", "isCorrect": true },
      { "text": "The first sentence of each paragraph.", "rationale": "Explanation: The first sentence often tells the main idea. It is not always a detail.", "isCorrect": false },
      { "text": "The title of the story.", "rationale": "Explanation: The title is the name of the story. It is not a detail.", "isCorrect": false },
      { "text": "Any fact, even one that has nothing to do with the main idea.", "rationale": "Explanation: A supporting detail must help the main idea. A fact that does not help is not one.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 5,
    "question": "You think the dog is hungry. Which sentence from the story is the best evidence?",
    "hint": "Which sentence proves the dog wants food?",
    "image": "img/questions/tw-evidence.svg",
    "imageAlt": "Dog face",
    "answerOptions": [
      { "text": "'The dog had brown spots.'", "rationale": "Explanation: That is true, but spots do not show hunger.", "isCorrect": false },
      { "text": "'The sun was hot that day.'", "rationale": "Explanation: The sun does not tell us about the dog's tummy.", "isCorrect": false },
      { "text": "'The dog licked his empty bowl and whined.'", "rationale": "Explanation: Evidence is words from the text that prove your answer. An empty bowl and a whine show the dog is hungry.", "isCorrect": true },
      { "text": "I think dogs are cute.", "rationale": "Explanation: That is an opinion. The sentence is not from the story.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 6,
    "question": "What does it mean to make an inference?",
    "hint": "Think: Clues in the book + What you know = Inference.",
    "image": "img/questions/ela-inference.svg",
    "imageAlt": "Magnifying glass plus brain equals light bulb",
    "answerOptions": [
      { "text": "To read the story as fast as you can.", "rationale": "Explanation: Reading fast is not an inference.", "isCorrect": false },
      { "text": "To copy a sentence from the book.", "rationale": "Explanation: That is a quote. You are not figuring anything out.", "isCorrect": false },
      { "text": "To guess the end of a story before you start.", "rationale": "Explanation: That is a prediction.", "isCorrect": false },
      { "text": "To use clues and what you know to figure out what the book does not say.", "rationale": "Explanation: An inference is a smart guess. You use clues to find what is not said.", "isCorrect": true }
    ]
  },
  {
    "questionNumber": 7,
    "question": "Kids wear mittens. White flakes fall from the sky. The cars are covered in white. What conclusion can you make?",
    "hint": "Put the clues together. What do the clues all point to?",
    "image": "img/questions/tw-conclusion-idea-you-figure-o.svg",
    "imageAlt": "Gloves",
    "answerOptions": [
      { "text": "It is snowing.", "rationale": "Explanation: A conclusion is an idea you figure out from the details. The details all point to snow.", "isCorrect": true },
      { "text": "It is a hot summer day.", "rationale": "Explanation: Kids would not wear mittens on a hot day.", "isCorrect": false },
      { "text": "Somebody painted the cars.", "rationale": "Explanation: Painted cars would not explain the flakes or the mittens.", "isCorrect": false },
      { "text": "The kids lost their shoes.", "rationale": "Explanation: The clues do not tell about shoes.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 8,
    "question": "A test asks, 'What will the squirrel most likely do next?' What does 'most likely' mean?",
    "hint": "'Likely' means probably. What would probably happen?",
    "image": "img/questions/tw-most-likely.svg",
    "imageAlt": "Chipmunk",
    "answerOptions": [
      { "text": "The thing you like the most", "rationale": "Explanation: 'Likely' is not about what you like. 'Likely' means probably going to happen.", "isCorrect": false },
      { "text": "The best guess, using clues from the story", "rationale": "Explanation: 'Most likely' means the story may not say the answer. Use clues to pick the best answer.", "isCorrect": true },
      { "text": "Only words copied from the story", "rationale": "Explanation: Some answers are right there. But 'most likely' asks you to use clues.", "isCorrect": false },
      { "text": "The silliest answer", "rationale": "Explanation: Silly answers are fun, but they are not likely!", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 9,
    "question": "The story says, 'The bear's tummy growled. The bear kept staring at the honey jar.' What do these sentences suggest?",
    "hint": "The story does not say the answer. What do the clues hint at?",
    "image": "img/questions/tw-suggest.svg",
    "imageAlt": "Bear face",
    "answerOptions": [
      { "text": "The bear is sleepy.", "rationale": "Explanation: Nothing in the sentences hints at sleep.", "isCorrect": false },
      { "text": "The bear is hungry.", "rationale": "Explanation: 'Suggest' means to hint at an idea without saying the idea. A growling tummy hints that the bear is hungry.", "isCorrect": true },
      { "text": "The bear does not like honey.", "rationale": "Explanation: The bear keeps staring at the honey. The bear wants the honey!", "isCorrect": false },
      { "text": "The bear is lost.", "rationale": "Explanation: Nothing in the sentences hints that the bear is lost.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 10,
    "question": "An author writes, 'The tiny kitten went pitter-patter across the floor.' What effect do the words 'pitter-patter' create?",
    "hint": "Say 'pitter-patter' out loud. What does it sound like?",
    "image": "img/questions/tw-effect.svg",
    "imageAlt": "Cat face",
    "answerOptions": [
      { "text": "They show the kitten is mad.", "rationale": "Explanation: Pitter-patter is a soft sound, not a mad one.", "isCorrect": false },
      { "text": "They tell what time it is.", "rationale": "Explanation: The words are a sound. The words do not tell time.", "isCorrect": false },
      { "text": "They show the kitten is huge.", "rationale": "Explanation: The author says the kitten is tiny.", "isCorrect": false },
      { "text": "They help you hear the kitten's small, soft steps.", "rationale": "Explanation: The effect is what words make the reader see, hear or feel. Pitter-patter sounds light and soft.", "isCorrect": true }
    ]
  },
  {
    "questionNumber": 11,
    "question": "A phrase is a small group of words. A phrase is NOT a full sentence. Which one is a phrase?",
    "hint": "A phrase has more than one word, but no full idea.",
    "image": "img/questions/tw-phrase.svg",
    "imageAlt": "Speech balloon",
    "answerOptions": [
      { "text": "under the big bed", "rationale": "Explanation: 'Under the big bed' is a group of words. The words do not tell a whole idea, so they make a phrase.", "isCorrect": true },
      { "text": "The cat hid under the big bed.", "rationale": "Explanation: This is a full sentence. The sentence tells who did what.", "isCorrect": false },
      { "text": "Cat", "rationale": "Explanation: That is just one word. A phrase is a group of words.", "isCorrect": false },
      { "text": "The dog barked.", "rationale": "Explanation: This is a full sentence. The sentence tells who did what.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 12,
    "question": "A test says, 'Correct the underlined sentence.' What should you do?",
    "hint": "Look for the sentence with a line under it.",
    "image": "img/questions/tw-underlined.svg",
    "imageAlt": "Pencil",
    "answerOptions": [
      { "text": "Draw a line under every sentence", "rationale": "Explanation: The line is already there. Your job is to fix that one sentence.", "isCorrect": false },
      { "text": "Fix the mistake in the sentence with a line under it", "rationale": "Explanation: Underlined means a line is under it. Here, 'correct' means fix.", "isCorrect": true },
      { "text": "Say the sentence is right", "rationale": "Explanation: 'Correct' can mean right. But here 'correct' is an action. It means fix.", "isCorrect": false },
      { "text": "Copy the sentence two times", "rationale": "Explanation: Copying does not fix the mistake.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 13,
    "question": "Some test questions have Part A and Part B. What does Part B usually ask you to do?",
    "hint": "Part A and Part B work as a team.",
    "image": "img/questions/tw-part-a-part-b.svg",
    "imageAlt": "Jigsaw puzzle piece",
    "answerOptions": [
      { "text": "Answer a question about a new story", "rationale": "Explanation: Part B is about the same story as Part A.", "isCorrect": false },
      { "text": "Skip Part A", "rationale": "Explanation: Always answer Part A first. Part B needs your Part A answer.", "isCorrect": false },
      { "text": "Check your spelling", "rationale": "Explanation: Part B is not a spelling check.", "isCorrect": false },
      { "text": "Find the sentence that proves your Part A answer", "rationale": "Explanation: Part B goes with Part A. Part B asks for proof from the text.", "isCorrect": true }
    ]
  }
];
