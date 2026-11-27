const elaData = [
  {
    "questionNumber": 1,
    "question": "A noun is a person, place, thing, or idea. Which word is a noun?",
    "hint": "Do not pick an action word. Do not pick a word that tells what something is like.",
    "image": "img/questions/ela-noun.svg",
    "imageAlt": "Pictures of a person, a place and a thing",
    "answerOptions": [
      { "text": "Library", "rationale": "Explanation: A library is a place. So it is a noun.", "isCorrect": true },
      { "text": "Running", "rationale": "Explanation: Running is an action. It is a verb.", "isCorrect": false },
      { "text": "Blue", "rationale": "Explanation: Blue tells what color a thing is. It is an adjective.", "isCorrect": false },
      { "text": "Quickly", "rationale": "Explanation: Quickly tells how you do a thing. It is an adverb.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 2,
    "question": "A verb is an action word. Which word in this sentence is a verb? 'The happy dog jumped over the fence.'",
    "hint": "Ask: What did the dog do?",
    "image": "img/questions/ela-verb.svg",
    "imageAlt": "A dog jumping over a fence",
    "answerOptions": [
      { "text": "Happy", "rationale": "Explanation: Happy tells about the dog. It is an adjective.", "isCorrect": false },
      { "text": "Jumped", "rationale": "Explanation: Jumped is what the dog did. It is an action, so it is a verb.", "isCorrect": true },
      { "text": "Dog", "rationale": "Explanation: A dog is an animal. It is a noun.", "isCorrect": false },
      { "text": "Fence", "rationale": "Explanation: A fence is a thing. It is a noun.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 3,
    "question": "What are synonyms?",
    "hint": "Think of 'small' and 'tiny.' How are they alike?",
    "image": "img/questions/ela-synonym.svg",
    "imageAlt": "The words small and tiny with an equals sign",
    "answerOptions": [
      { "text": "Words that mean the same thing, or close to it.", "rationale": "Explanation: Synonyms mean the same thing. Small and tiny are synonyms.", "isCorrect": true },
      { "text": "Words that mean the opposite.", "rationale": "Explanation: Those are antonyms, like hot and cold.", "isCorrect": false },
      { "text": "Words that sound the same but are spelled in a different way.", "rationale": "Explanation: Those are homophones, like see and sea.", "isCorrect": false },
      { "text": "Words that have just one letter.", "rationale": "Explanation: Synonyms are about what words mean, not how long they are.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 4,
    "question": "What are antonyms?",
    "hint": "Think of 'hot' and 'cold.' How are they different?",
    "image": "img/questions/ela-antonym.svg",
    "imageAlt": "The words hot and cold with arrows",
    "answerOptions": [
      { "text": "Words that are spelled the same way.", "rationale": "Explanation: That is not what antonyms are. Antonyms are about meaning.", "isCorrect": false },
      { "text": "Words that mean the opposite.", "rationale": "Explanation: Antonyms are opposites, like big and small.", "isCorrect": true },
      { "text": "Words that sound like a noise, like 'buzz.'", "rationale": "Explanation: Those are sound words. They are not antonyms.", "isCorrect": false },
      { "text": "Words that rhyme.", "rationale": "Explanation: Rhyming words sound the same at the end, like cat and hat. They do not mean the opposite.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 5,
    "question": "A simile compares two things. It uses the word 'like' or 'as.' Which one is a simile?",
    "hint": "Look for 'like' or 'as' in each one.",
    "image": "img/questions/ela-simile.svg",
    "imageAlt": "A moon and a cookie with the words like and as",
    "answerOptions": [
      { "text": "The stars are diamonds in the sky.", "rationale": "Explanation: This compares stars and diamonds. But it does not use 'like' or 'as.' It is a metaphor.", "isCorrect": false },
      { "text": "The classroom was a zoo.", "rationale": "Explanation: This does not use 'like' or 'as.' It is a metaphor.", "isCorrect": false },
      { "text": "He is as brave as a lion.", "rationale": "Explanation: This uses 'as' to compare a man to a lion. It is a simile.", "isCorrect": true },
      { "text": "The wind sang in the trees.", "rationale": "Explanation: This does not use 'like' or 'as.' It makes the wind act like a person.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 6,
    "question": "What is the setting of a story?",
    "hint": "A story is about a dragon. He lives in a dark cave long ago. Is that who, where, or what?",
    "image": "img/questions/ela-setting.svg",
    "imageAlt": "A castle, a moon, a clock and a map pin",
    "answerOptions": [
      { "text": "The problem the character must fix.", "rationale": "Explanation: That is the conflict.", "isCorrect": false },
      { "text": "The people or animals in the story.", "rationale": "Explanation: Those are the characters.", "isCorrect": false },
      { "text": "Where and when the story takes place.", "rationale": "Explanation: The setting tells the place and the time of the story.", "isCorrect": true },
      { "text": "The very end of the story.", "rationale": "Explanation: That is the ending. It is not the setting.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 7,
    "question": "What is the plot of a story?",
    "hint": "Think about the beginning, the middle, and the end.",
    "image": "img/questions/ela-plot.svg",
    "imageAlt": "Boxes 1, 2 and 3 with arrows between them",
    "answerOptions": [
      { "text": "The things that happen in the story, in order.", "rationale": "Explanation: The plot is what happens, from start to end.", "isCorrect": true },
      { "text": "The picture on the front of the book.", "rationale": "Explanation: That is the cover. It is not the plot.", "isCorrect": false },
      { "text": "The person who reads the book.", "rationale": "Explanation: That is the reader. It is not the plot.", "isCorrect": false },
      { "text": "A list of hard words at the back of the book.", "rationale": "Explanation: That is called a glossary.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 8,
    "question": "What are context clues?",
    "hint": "Think of a detective. A detective finds clues to solve a puzzle.",
    "image": "img/questions/ela-context.svg",
    "imageAlt": "A sentence with a hidden word and a detective",
    "answerOptions": [
      { "text": "Help to find a book in the library.", "rationale": "Explanation: That is not it. Context clues help you with words.", "isCorrect": false },
      { "text": "Hints in the words around a hard word. They help you know what it means.", "rationale": "Explanation: Context clues are hints near a new word. They help you learn what it means.", "isCorrect": true },
      { "text": "The names of the people in a mystery story.", "rationale": "Explanation: Context clues can be in any story. They are not names.", "isCorrect": false },
      { "text": "Rules for how to use a dictionary.", "rationale": "Explanation: Context clues help you when you do not have a dictionary.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 9,
    "question": "An adjective is a word that tells what something is like. Which word in this sentence is an adjective? 'The fluffy cat napped on the rug.'",
    "hint": "Ask: What kind of cat is it?",
    "image": "img/questions/ela-adjective.svg",
    "imageAlt": "A fluffy cat on a rug",
    "answerOptions": [
      { "text": "Cat", "rationale": "Explanation: A cat is an animal. It is a noun.", "isCorrect": false },
      { "text": "Fluffy", "rationale": "Explanation: Fluffy tells what the cat is like. It is an adjective.", "isCorrect": true },
      { "text": "Napped", "rationale": "Explanation: Napped is what the cat did. It is a verb.", "isCorrect": false },
      { "text": "On", "rationale": "Explanation: On tells where the cat is. It does not tell what the cat is like.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 10,
    "question": "An adverb tells how someone does an action. Which word in this sentence is an adverb? 'The student walked quietly down the hall.'",
    "hint": "Ask: How did the student walk? Many adverbs end in 'ly.'",
    "image": "img/questions/ela-adverb.svg",
    "imageAlt": "A person walking and a hush face",
    "answerOptions": [
      { "text": "Quietly", "rationale": "Explanation: Quietly tells how the student walked. It is an adverb.", "isCorrect": true },
      { "text": "Walked", "rationale": "Explanation: Walked is the action. It is a verb.", "isCorrect": false },
      { "text": "Student", "rationale": "Explanation: A student is a person. It is a noun.", "isCorrect": false },
      { "text": "Hall", "rationale": "Explanation: A hall is a place. It is a noun.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 11,
    "question": "What are homophones?",
    "hint": "Think of 'eight' and 'ate.' Say them out loud.",
    "image": "img/questions/ela-homophone.svg",
    "imageAlt": "The words eight and ate",
    "answerOptions": [
      { "text": "Words that mean the opposite.", "rationale": "Explanation: Those are antonyms, like hot and cold.", "isCorrect": false },
      { "text": "Words that sound the same but are spelled in a different way and mean different things.", "rationale": "Explanation: Homophones sound alike, like sea and see. But they are spelled and used in a different way.", "isCorrect": true },
      { "text": "Words that mean the same thing.", "rationale": "Explanation: Those are synonyms, like small and tiny.", "isCorrect": false },
      { "text": "Words you can only say on the phone.", "rationale": "Explanation: No. Homophones are just a kind of word.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 12,
    "question": "What is the conflict in a story?",
    "hint": "Think: What goes wrong for the character?",
    "image": "img/questions/ela-conflict.svg",
    "imageAlt": "A child facing a dragon",
    "answerOptions": [
      { "text": "The place where the story happens.", "rationale": "Explanation: That is the setting.", "isCorrect": false },
      { "text": "The main problem the characters must face.", "rationale": "Explanation: The conflict is the big problem. The story is about how it gets fixed.", "isCorrect": true },
      { "text": "The list of people in the story.", "rationale": "Explanation: Those are the characters.", "isCorrect": false },
      { "text": "The first sentence of the book.", "rationale": "Explanation: That is the start of the book. It is not the conflict.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 13,
    "question": "What is the theme of a story?",
    "hint": "Think: What does the author want you to learn?",
    "image": "img/questions/ela-theme.svg",
    "imageAlt": "A book with an arrow to a light bulb",
    "answerOptions": [
      { "text": "The name of the main character.", "rationale": "Explanation: That is a name. It is not the theme.", "isCorrect": false },
      { "text": "The big lesson or message of the story.", "rationale": "Explanation: A theme is a lesson, like 'be kind' or 'never give up.'", "isCorrect": true },
      { "text": "How many pages are in the book.", "rationale": "Explanation: That is how long the book is. It is not the theme.", "isCorrect": false },
      { "text": "The kind of paper the book is made of.", "rationale": "Explanation: The paper has nothing to do with what the story means.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 14,
    "question": "What does point of view mean in a story?",
    "hint": "Does the story use 'I' and 'me'? Or does it use 'he' and 'she'?",
    "image": "img/questions/ela-point-of-view.svg",
    "imageAlt": "A girl saying I, me, my",
    "answerOptions": [
      { "text": "Who is telling the story.", "rationale": "Explanation: Point of view tells who tells the story. It can be a character ('I') or someone outside ('he' or 'she'). In nonfiction, the author's point of view is what the author thinks.", "isCorrect": true },
      { "text": "How much the book costs.", "rationale": "Explanation: That is the price.", "isCorrect": false },
      { "text": "The glasses the author wears to see.", "rationale": "Explanation: No. That is not what point of view means in reading.", "isCorrect": false },
      { "text": "What the reader thinks of the book.", "rationale": "Explanation: Point of view is about who tells the story. It is not about the reader.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 15,
    "question": "What is a compound word?",
    "hint": "Think of 'rain' + 'bow' = 'rainbow.'",
    "image": "img/questions/ela-compound.svg",
    "imageAlt": "Rain plus bow equals rainbow",
    "answerOptions": [
      { "text": "A long word that is hard to spell.", "rationale": "Explanation: Long words are not always compound words.", "isCorrect": false },
      { "text": "A word with two or more beats, like 'happy.'", "rationale": "Explanation: 'Happy' has two beats. But it is not made of two words.", "isCorrect": false },
      { "text": "Two small words put together to make one new word.", "rationale": "Explanation: 'Pancake' and 'sunflower' are compound words.", "isCorrect": true },
      { "text": "A word that starts with a capital letter.", "rationale": "Explanation: Names start with a capital letter. That does not make them compound words.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 16,
    "question": "A prefix is a part added to the start of a word. The word 'preheat' has the prefix 'pre.' What does 'pre' mean?",
    "hint": "Think about what you do to an oven when you bake.",
    "image": "img/questions/ela-prefix.svg",
    "imageAlt": "pre plus heat",
    "answerOptions": [
      { "text": "Before", "rationale": "Explanation: 'Pre' means before. To preheat is to heat before you bake.", "isCorrect": true },
      { "text": "Again", "rationale": "Explanation: The prefix 're' means again, like in 'redo.'", "isCorrect": false },
      { "text": "Not, or the opposite", "rationale": "Explanation: The prefix 'un' means not, like in 'unhappy.'", "isCorrect": false },
      { "text": "Slowly", "rationale": "Explanation: 'Pre' is about time. It is not about how fast.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 17,
    "question": "A suffix is a part added to the end of a word. The word 'painful' has the suffix 'ful.' What does 'painful' mean?",
    "hint": "Think of 'helpful.' A helpful kid gives lots of help.",
    "image": "img/questions/ela-suffix.svg",
    "imageAlt": "help plus ful",
    "answerOptions": [
      { "text": "Full of pain", "rationale": "Explanation: The suffix 'ful' means full of. Painful means full of pain.", "isCorrect": true },
      { "text": "With no pain", "rationale": "Explanation: The suffix 'less' means with no, like in 'painless.'", "isCorrect": false },
      { "text": "Had pain in the past", "rationale": "Explanation: The suffix 'ed' tells about the past. 'Ful' does not.", "isCorrect": false },
      { "text": "Likes to have pain", "rationale": "Explanation: 'Ful' tells how much. It does not tell what you like.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 18,
    "question": "Who is the person telling the story to the reader?",
    "hint": "This voice tells you what happens and how the characters feel.",
    "image": "img/questions/ela-narrator.svg",
    "imageAlt": "A book and a speaking head",
    "answerOptions": [
      { "text": "The Narrator", "rationale": "Explanation: The narrator is the voice that tells the story.", "isCorrect": true },
      { "text": "The Author", "rationale": "Explanation: The author wrote the book. The narrator is the voice that tells it.", "isCorrect": false },
      { "text": "The Illustrator", "rationale": "Explanation: The illustrator drew the pictures.", "isCorrect": false },
      { "text": "The Audience", "rationale": "Explanation: The audience is the people who read or watch.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 19,
    "question": "A play is a story that actors act out. How is a play different from a story in a book?",
    "hint": "Think about what the actors say. Think about how they know where to move.",
    "image": "img/questions/ela-play.svg",
    "imageAlt": "Two actors on a stage with red curtains",
    "answerOptions": [
      { "text": "A play has lines for each actor to say and notes on how to move. A book story has paragraphs.", "rationale": "Explanation: A play is made to be acted out. So it has lines to say (dialogue) and notes for actors (stage directions).", "isCorrect": true },
      { "text": "A play never has any characters.", "rationale": "Explanation: Plays and stories both have characters.", "isCorrect": false },
      { "text": "A play is written in secret code.", "rationale": "Explanation: No. Plays use plain words so actors can read them.", "isCorrect": false },
      { "text": "A story is always longer than a play.", "rationale": "Explanation: Length is not the difference. The difference is how they are written.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 20,
    "question": "Tests ask about capitalization. That means capital letters. Which kind of word must ALWAYS start with one?",
    "hint": "Think about proper nouns. A proper noun names one special person, place, or thing.",
    "image": "img/questions/ela-capital.svg",
    "imageAlt": "A big capital A and a small a",
    "answerOptions": [
      { "text": "Names of people, places, and days of the week", "rationale": "Explanation: Names like Joe, Bridgeport, and Monday are proper nouns. They always get a capital letter.", "isCorrect": true },
      { "text": "Each word in a sentence", "rationale": "Explanation: No. Only the first word and names get a capital letter.", "isCorrect": false },
      { "text": "Words for animals, like 'dog'", "rationale": "Explanation: 'Dog' does not get a capital letter. It only gets one at the start of a sentence.", "isCorrect": false },
      { "text": "Action words, like 'run' and 'jump'", "rationale": "Explanation: Action words do not get a capital letter. They only get one at the start of a sentence.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 21,
    "question": "What does a pronoun do in a sentence?",
    "hint": "Think of words like 'he,' 'she,' 'it,' and 'they.'",
    "image": "img/questions/ela-pronoun.svg",
    "imageAlt": "The words he, she, it and they",
    "answerOptions": [
      { "text": "It takes the place of a noun. Then we do not say the same name again and again.", "rationale": "Explanation: We do not have to say 'Mr. O' five times. We can say 'he.'", "isCorrect": true },
      { "text": "It tells how big or small a thing is.", "rationale": "Explanation: Words that tell what a thing is like are adjectives.", "isCorrect": false },
      { "text": "It shows an action.", "rationale": "Explanation: Action words are verbs.", "isCorrect": false },
      { "text": "It joins two sentences.", "rationale": "Explanation: Words like 'and' or 'but' join sentences. They are not pronouns.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 22,
    "question": "How is a 'Right There' question different from an inference question?",
    "hint": "One answer is hidden. The other one is right in front of you!",
    "image": "img/questions/ela-right-there.svg",
    "imageAlt": "A finger pointing at a book, and a magnifying glass",
    "answerOptions": [
      { "text": "A 'Right There' answer is in the words of the book. For an inference, you must use clues.", "rationale": "Explanation: 'Right There' means you can point to the answer in the book.", "isCorrect": true },
      { "text": "An inference answer is always on the first page.", "rationale": "Explanation: No. You can make an inference on any page.", "isCorrect": false },
      { "text": "A 'Right There' question is only for math.", "rationale": "Explanation: No. These are both kinds of reading questions.", "isCorrect": false },
      { "text": "They are the same thing.", "rationale": "Explanation: No. For one you find the words. For the other you figure it out from clues.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 23,
    "question": "Which mark goes at the end of this sentence? 'Can I pet your puppy'",
    "hint": "This sentence asks something.",
    "image": "img/questions/ela-question-mark.svg",
    "imageAlt": "Dog face",
    "answerOptions": [
      { "text": "A period ( . )", "rationale": "Explanation: A period ends a telling sentence. This sentence asks.", "isCorrect": false },
      { "text": "A question mark ( ? )", "rationale": "Explanation: A question mark ends a sentence that asks. Can I pet your puppy?", "isCorrect": true },
      { "text": "A comma ( , )", "rationale": "Explanation: A comma goes inside a sentence, not at the end.", "isCorrect": false },
      { "text": "An exclamation point ( ! )", "rationale": "Explanation: An exclamation point shows a big feeling, like 'Wow!' This sentence asks.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 24,
    "question": "The word can't is a contraction. It is two words squeezed into one. What two words make can't?",
    "hint": "The little mark (') takes the place of a missing letter.",
    "image": "img/questions/ela-contraction.svg",
    "imageAlt": "Compression",
    "answerOptions": [
      { "text": "can it", "rationale": "Explanation: Can it does not mean the same thing. Can't means can not.", "isCorrect": false },
      { "text": "could not", "rationale": "Explanation: Could not makes couldn't. That is a different word.", "isCorrect": false },
      { "text": "cat ant", "rationale": "Explanation: Those are animals, silly! They do not make can't.", "isCorrect": false },
      { "text": "can not", "rationale": "Explanation: Can't = can not. The little mark (') takes the place of the o.", "isCorrect": true }
    ]
  },
  {
    "questionNumber": 25,
    "question": "A book tells true facts about real sharks. It has photos too. What kind of book is it?",
    "hint": "Is it make-believe, or is it real?",
    "image": "img/questions/ela-nonfiction.svg",
    "imageAlt": "Shark",
    "answerOptions": [
      { "text": "Fiction", "rationale": "Explanation: Fiction is made up. This book is about real sharks.", "isCorrect": false },
      { "text": "A poem", "rationale": "Explanation: A poem has lines that often rhyme. This book gives facts.", "isCorrect": false },
      { "text": "Nonfiction", "rationale": "Explanation: Nonfiction is true. It gives real facts about real things.", "isCorrect": true },
      { "text": "A fairy tale", "rationale": "Explanation: A fairy tale is make-believe, with magic. This book is true.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 26,
    "question": "A book tells the true story of a real person's life. What kind of book is it?",
    "hint": "Bio means life.",
    "image": "img/questions/ela-biography.svg",
    "imageAlt": "Baby and black rightwards arrow and woman",
    "answerOptions": [
      { "text": "A fable", "rationale": "Explanation: A fable is a made-up story with a lesson.", "isCorrect": false },
      { "text": "A dictionary", "rationale": "Explanation: A dictionary tells what words mean.", "isCorrect": false },
      { "text": "A comic book", "rationale": "Explanation: A comic tells a story in pictures.", "isCorrect": false },
      { "text": "A biography", "rationale": "Explanation: A biography tells the true story of a real person's life.", "isCorrect": true }
    ]
  },
  {
    "questionNumber": 27,
    "question": "A short story has talking animals. At the end, it teaches a lesson. What kind of story is it?",
    "hint": "Think of the turtle and the rabbit in a race. Slow and steady wins!",
    "image": "img/questions/ela-fable.svg",
    "imageAlt": "Turtle and rabbit",
    "answerOptions": [
      { "text": "A fable", "rationale": "Explanation: A fable is a short story that teaches a lesson. It often has animals. The lesson is called the moral.", "isCorrect": true },
      { "text": "A science book", "rationale": "Explanation: A science book gives true facts. Its animals do not talk.", "isCorrect": false },
      { "text": "A news story", "rationale": "Explanation: A news story tells about real things that happened.", "isCorrect": false },
      { "text": "A recipe", "rationale": "Explanation: A recipe tells how to cook food. Yum, but no lesson!", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 28,
    "question": "In a poem, the lines are put into groups. There is a space between the groups. What is one group of lines called?",
    "hint": "In a story, a group of sentences is a paragraph. A poem has its own word.",
    "image": "img/questions/ela-stanza.svg",
    "imageAlt": "Memo",
    "answerOptions": [
      { "text": "A stanza", "rationale": "Explanation: A stanza is a group of lines in a poem. It is like a paragraph for poems.", "isCorrect": true },
      { "text": "A chapter", "rationale": "Explanation: A chapter is a big part of a long book.", "isCorrect": false },
      { "text": "A title", "rationale": "Explanation: A title is the name of the poem.", "isCorrect": false },
      { "text": "A caption", "rationale": "Explanation: A caption tells about a picture.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 29,
    "question": "Poems often rhyme. Rhyming words end with the same sound. Which two words rhyme?",
    "hint": "Say each pair out loud. Listen to the end of each word.",
    "image": "img/questions/ela-rhyming-words.svg",
    "imageAlt": "Musical note",
    "answerOptions": [
      { "text": "cat and dog", "rationale": "Explanation: Cat and dog are both pets. But they end with different sounds.", "isCorrect": false },
      { "text": "sun and moon", "rationale": "Explanation: Sun and moon are both in the sky. They do not rhyme.", "isCorrect": false },
      { "text": "frog and log", "rationale": "Explanation: Frog and log both end with the -og sound. They rhyme!", "isCorrect": true },
      { "text": "big and small", "rationale": "Explanation: Big and small are antonyms. They do not rhyme.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 30,
    "question": "You find a hard word in a science book. Where in the book can you look up what it means?",
    "hint": "This part is near the back. The words are in ABC order.",
    "image": "img/questions/ela-glossary.svg",
    "imageAlt": "Left-pointing magnifying glass",
    "answerOptions": [
      { "text": "The glossary", "rationale": "Explanation: The glossary is like a small dictionary at the back of a book. It tells what the hard words mean.", "isCorrect": true },
      { "text": "The table of contents", "rationale": "Explanation: The table of contents is at the front. It shows the chapters and their page numbers.", "isCorrect": false },
      { "text": "The cover", "rationale": "Explanation: The cover shows the title and a picture.", "isCorrect": false },
      { "text": "The title page", "rationale": "Explanation: The title page shows the book's name and who wrote it.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 31,
    "question": "A photo in a book has a short sentence right under it. The sentence tells about the photo. What is it called?",
    "hint": "It helps you understand the picture.",
    "image": "img/questions/ela-caption.svg",
    "imageAlt": "Penguin",
    "answerOptions": [
      { "text": "A heading", "rationale": "Explanation: A heading sits above a section. It tells what the section is about.", "isCorrect": false },
      { "text": "A glossary", "rationale": "Explanation: A glossary tells what hard words mean.", "isCorrect": false },
      { "text": "A caption", "rationale": "Explanation: A caption is the words with a picture. It tells what the picture shows.", "isCorrect": true },
      { "text": "A chapter", "rationale": "Explanation: A chapter is a big part of a book.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 32,
    "question": "In a science book, some words are dark and thick. It is like they are shouting. Why are they printed that way?",
    "hint": "The author wants you to notice these words.",
    "image": "img/questions/ela-bold-words.svg",
    "imageAlt": "Cheering megaphone",
    "answerOptions": [
      { "text": "The printer ran out of ink", "rationale": "Explanation: Silly! The dark print is on purpose.", "isCorrect": false },
      { "text": "They are important words to learn", "rationale": "Explanation: Bold words are important. You can often find them in the glossary.", "isCorrect": true },
      { "text": "They are spelled wrong", "rationale": "Explanation: Bold words are spelled right. They are just important.", "isCorrect": false },
      { "text": "They are names of people", "rationale": "Explanation: Names start with capital letters. Bold print is for important words.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 33,
    "question": "Dictionaries and glossaries put words in ABC order. Which list is in ABC order?",
    "hint": "Look at the first letter of each word.",
    "image": "img/questions/ela-abc-order.svg",
    "imageAlt": "Input symbol for latin letters",
    "answerOptions": [
      { "text": "bee, ant, cat", "rationale": "Explanation: B comes after A. Bee cannot go first.", "isCorrect": false },
      { "text": "cat, bee, ant", "rationale": "Explanation: This list is backwards: C, B, A.", "isCorrect": false },
      { "text": "ant, cat, bee", "rationale": "Explanation: C comes after B. Cat cannot come before bee.", "isCorrect": false },
      { "text": "ant, bee, cat", "rationale": "Explanation: A, B, C! Ant, bee, cat is in ABC order.", "isCorrect": true }
    ]
  },
  {
    "questionNumber": 34,
    "question": "One cat, two cats. But one mouse, two what?",
    "hint": "Some words do not just add -s. They change!",
    "image": "img/questions/ela-plurals-that-change.svg",
    "imageAlt": "Mouse face and mouse face",
    "answerOptions": [
      { "text": "mice", "rationale": "Explanation: One mouse, two mice! Some words change. One child, two children.", "isCorrect": true },
      { "text": "mouses", "rationale": "Explanation: Mouses is not a word. Mouse changes to mice.", "isCorrect": false },
      { "text": "mices", "rationale": "Explanation: Mices is not a word. Mice already means more than one.", "isCorrect": false },
      { "text": "meese", "rationale": "Explanation: Meese is a silly word! The right word is mice.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 35,
    "question": "Some words sound like the noise they name, like buzz and pop. Which word is like that?",
    "hint": "Say it out loud. Does it sound like a noise?",
    "image": "img/questions/ela-sound-words-onomatopoeia.svg",
    "imageAlt": "Ear",
    "answerOptions": [
      { "text": "Happy", "rationale": "Explanation: Happy is a feeling. It does not sound like a noise.", "isCorrect": false },
      { "text": "Table", "rationale": "Explanation: Table is a thing. It does not make a sound.", "isCorrect": false },
      { "text": "Boom", "rationale": "Explanation: Boom sounds like a loud noise! Words like this have a big, fun name: onomatopoeia.", "isCorrect": true },
      { "text": "Slowly", "rationale": "Explanation: Slowly tells how. It does not sound like a noise.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 36,
    "question": "Mr. O says, 'I am so hungry I could eat a horse!' What does he mean?",
    "hint": "Could a person really eat a whole horse?",
    "image": "img/questions/ela-hyperbole.svg",
    "imageAlt": "Horse face and fork and knife with plate",
    "answerOptions": [
      { "text": "He wants to eat a horse", "rationale": "Explanation: No way! He is stretching the truth to make a point.", "isCorrect": false },
      { "text": "He is very, very hungry", "rationale": "Explanation: He is very hungry. Saying something much bigger than true is called hyperbole.", "isCorrect": true },
      { "text": "He is not hungry at all", "rationale": "Explanation: He says he is SO hungry. He is not full.", "isCorrect": false },
      { "text": "He has a pet horse", "rationale": "Explanation: He is talking about being hungry, not about a pet.", "isCorrect": false }
    ]
  }
];
