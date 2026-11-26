// 📝 Test Words — Question Words (11/26/2026): words in math test questions
const twmath1Data = [
  {
    "questionNumber": 1,
    "question": "A math question says, 'Decide whether 9 is an even number.' What does 'decide whether' ask you to do?",
    "hint": "There are only two ways to answer this kind of question.",
    "image": "img/questions/tw-whether.svg",
    "imageAlt": "White heavy check mark and cross mark",
    "answerOptions": [
      { "text": "Say yes or no", "rationale": "Explanation: 'Decide whether' means pick yes or no. Is 9 even? No!", "isCorrect": true },
      { "text": "Tell about the weather", "rationale": "Explanation: Weather is rain or sun. 'Whether' sounds the same, but it means yes or no.", "isCorrect": false },
      { "text": "Count to 9", "rationale": "Explanation: You do not need to count. You need to say yes or no.", "isCorrect": false },
      { "text": "Add 9 and 9", "rationale": "Explanation: The question does not ask you to add. It asks yes or no.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 2,
    "question": "Look at 8 × □ = 40. The box stands for a number we do not know yet. What do we call that number?",
    "hint": "We do not KNOW this number yet.",
    "image": "img/questions/tw-unknown.svg",
    "imageAlt": "Sleuth or spy and black question mark ornament",
    "answerOptions": [
      { "text": "The unknown", "rationale": "Explanation: The unknown is the missing number. In 8 × □ = 40, the unknown is 5.", "isCorrect": true },
      { "text": "The product", "rationale": "Explanation: The product is the answer when you multiply. Here, 40 is the product.", "isCorrect": false },
      { "text": "The sum", "rationale": "Explanation: The sum is the answer when you add. This is a times problem.", "isCorrect": false },
      { "text": "The remainder", "rationale": "Explanation: The remainder is what is left over when you share.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 3,
    "question": "An equation has an equal sign (=). Both sides of the equal sign are worth the same. Which one is an equation?",
    "hint": "Look for the sign with two short lines.",
    "image": "img/questions/tw-equation.svg",
    "imageAlt": "Scales",
    "answerOptions": [
      { "text": "6 + 2 = 8", "rationale": "Explanation: 6 + 2 = 8 has an equal sign. Both sides are worth 8. So this is an equation.", "isCorrect": true },
      { "text": "6 + 2", "rationale": "Explanation: 6 + 2 has no equal sign. That is an expression.", "isCorrect": false },
      { "text": "8 > 6", "rationale": "Explanation: The > sign compares two numbers. The > sign is not an equal sign.", "isCorrect": false },
      { "text": "8 pizzas", "rationale": "Explanation: 8 pizzas is a number and a word. Yum, but not an equation!", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 4,
    "question": "Look at 3 + □ = 10. Which number makes the equation true?",
    "hint": "Try each number in the box. Which one gives 10?",
    "image": "img/questions/tw-makes-the-equation-true.svg",
    "imageAlt": "Scales",
    "answerOptions": [
      { "text": "13", "rationale": "Explanation: 3 + 13 = 16. 16 is not 10.", "isCorrect": false },
      { "text": "7", "rationale": "Explanation: 3 + 7 = 10. Both sides are worth 10. So 7 makes the equation true.", "isCorrect": true },
      { "text": "10", "rationale": "Explanation: 3 + 10 = 13. 13 is not 10.", "isCorrect": false },
      { "text": "3", "rationale": "Explanation: 3 + 3 = 6. 6 is not 10.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 5,
    "question": "Digits are the 10 symbols we use to write numbers: 0, 1, 2, 3, 4, 5, 6, 7, 8 and 9. How many digits are in 4,075?",
    "hint": "Point to each digit in 4,075. Do not count the comma.",
    "image": "img/questions/tw-digit.svg",
    "imageAlt": "Playing card black joker",
    "answerOptions": [
      { "text": "3 digits", "rationale": "Explanation: Did you skip the 0? Zero is a digit too.", "isCorrect": false },
      { "text": "5 digits", "rationale": "Explanation: The comma is not a digit. Only count the numbers.", "isCorrect": false },
      { "text": "4 digits", "rationale": "Explanation: 4,075 has the digits 4, 0, 7 and 5. That is 4 digits.", "isCorrect": true },
      { "text": "4,075 digits", "rationale": "Explanation: That is the whole number. Count the digits inside it.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 6,
    "question": "The sign > means 'is greater than.' The open side faces the bigger number. Which one is true?",
    "hint": "Which number is bigger? The open side should face that number.",
    "image": "img/questions/tw-greater-than.svg",
    "imageAlt": "Crocodile",
    "answerOptions": [
      { "text": "9 > 12", "rationale": "Explanation: 9 is not greater than 12. The open side must face the bigger number.", "isCorrect": false },
      { "text": "12 < 9", "rationale": "Explanation: The < sign means 'is less than.' 12 is not less than 9.", "isCorrect": false },
      { "text": "12 = 9", "rationale": "Explanation: 12 and 9 are not equal.", "isCorrect": false },
      { "text": "12 > 9", "rationale": "Explanation: 12 is greater than 9. The open side faces 12, the bigger number.", "isCorrect": true }
    ]
  },
  {
    "questionNumber": 7,
    "question": "An expression is numbers and signs with NO equal sign. Which one is an expression?",
    "hint": "Is there an equal sign? Then it is not an expression.",
    "image": "img/questions/tw-expression.svg",
    "imageAlt": "Speech balloon",
    "answerOptions": [
      { "text": "7 × 3", "rationale": "Explanation: 7 × 3 has numbers and a sign. There is no equal sign. So 7 × 3 is an expression.", "isCorrect": true },
      { "text": "7 × 3 = 21", "rationale": "Explanation: This one has an equal sign. That makes it an equation.", "isCorrect": false },
      { "text": "21 tacos", "rationale": "Explanation: That is a number and a word. There is no math sign.", "isCorrect": false },
      { "text": "Add the numbers.", "rationale": "Explanation: That is a direction. It is not numbers and signs.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 8,
    "question": "You add two numbers. What is the math word for the answer?",
    "hint": "Look at 5 + 4 = 9. Which word means the answer when you add?",
    "image": "img/questions/math-sum.svg",
    "imageAlt": "5 plus 4 equals 9, with the 9 circled",
    "answerOptions": [
      { "text": "The sum", "rationale": "Explanation: When you add, the answer is the sum. 5 + 4 = 9, so 9 is the sum.", "isCorrect": true },
      { "text": "The difference", "rationale": "Explanation: The difference is the answer when you subtract.", "isCorrect": false },
      { "text": "The product", "rationale": "Explanation: The product is the answer when you multiply.", "isCorrect": false },
      { "text": "The quotient", "rationale": "Explanation: The quotient is the answer when you divide.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 9,
    "question": "You subtract one number from another. What is the math word for the answer?",
    "hint": "Look at 9 − 4 = 5. Which word means the answer when you take away?",
    "image": "img/questions/math-difference.svg",
    "imageAlt": "9 minus 4 equals 5, with the 5 circled",
    "answerOptions": [
      { "text": "The difference", "rationale": "Explanation: When you subtract, the answer is the difference. 9 − 4 = 5, so 5 is the difference.", "isCorrect": true },
      { "text": "The sum", "rationale": "Explanation: The sum is the answer when you add.", "isCorrect": false },
      { "text": "The product", "rationale": "Explanation: The product is the answer when you multiply.", "isCorrect": false },
      { "text": "The quotient", "rationale": "Explanation: The quotient is the answer when you divide.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 10,
    "question": "You multiply two numbers. What is the math word for the answer?",
    "hint": "Look at 3 × 4 = 12. Which word means the answer when you multiply?",
    "image": "img/questions/math-product.svg",
    "imageAlt": "3 times 4 equals 12, with the 12 circled",
    "answerOptions": [
      { "text": "The product", "rationale": "Explanation: When you multiply, the answer is the product. 3 × 4 = 12, so 12 is the product.", "isCorrect": true },
      { "text": "The difference", "rationale": "Explanation: The difference is the answer when you subtract.", "isCorrect": false },
      { "text": "The sum", "rationale": "Explanation: The sum is the answer when you add.", "isCorrect": false },
      { "text": "The quotient", "rationale": "Explanation: The quotient is the answer when you divide.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 11,
    "question": "You divide one number by another. What is the math word for the answer?",
    "hint": "Look at 12 ÷ 3 = 4. Which word means the answer when you divide?",
    "image": "img/questions/math-quotient.svg",
    "imageAlt": "12 divided by 3 equals 4, with the 4 circled",
    "answerOptions": [
      { "text": "The quotient", "rationale": "Explanation: When you divide, the answer is the quotient. 12 ÷ 3 = 4, so 4 is the quotient.", "isCorrect": true },
      { "text": "The product", "rationale": "Explanation: The product is the answer when you multiply.", "isCorrect": false },
      { "text": "The difference", "rationale": "Explanation: The difference is the answer when you subtract.", "isCorrect": false },
      { "text": "The sum", "rationale": "Explanation: The sum is the answer when you add.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 12,
    "question": "You need at least 3 tickets to ride the roller coaster. Which one is enough?",
    "hint": "Can you have more than 3 tickets and still ride?",
    "image": "img/questions/tw-at-least.svg",
    "imageAlt": "Roller coaster",
    "answerOptions": [
      { "text": "2 tickets", "rationale": "Explanation: 2 is less than 3. That is not enough.", "isCorrect": false },
      { "text": "1 ticket", "rationale": "Explanation: 1 is less than 3. That is not enough.", "isCorrect": false },
      { "text": "4 tickets", "rationale": "Explanation: 'At least 3' means 3 or more. 4 is more than 3, so 4 tickets is enough.", "isCorrect": true },
      { "text": "0 tickets", "rationale": "Explanation: No tickets, no ride!", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 13,
    "question": "Round 47 to the nearest ten. Which number do you get?",
    "hint": "Find the two tens that 47 sits between.",
    "image": "img/questions/tw-round-to-the-nearest.svg",
    "imageAlt": "Roller coaster",
    "answerOptions": [
      { "text": "40", "rationale": "Explanation: 40 is the ten below. 47 is closer to 50.", "isCorrect": false },
      { "text": "50", "rationale": "Explanation: 47 is closer to 50 than to 40. So 47 rounds to 50.", "isCorrect": true },
      { "text": "47", "rationale": "Explanation: Rounding changes 47 to the nearest ten. 47 is not a ten.", "isCorrect": false },
      { "text": "100", "rationale": "Explanation: 100 is the nearest hundred, not the nearest ten.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 14,
    "question": "Mr. O wants to know how many kids are at lunch. He does not need the exact number. A close guess is fine. What is a close guess called?",
    "hint": "The guess is close, but not exact.",
    "image": "img/questions/tw-estimate.svg",
    "imageAlt": "Red apple",
    "answerOptions": [
      { "text": "A remainder", "rationale": "Explanation: A remainder is what is left over when you share.", "isCorrect": false },
      { "text": "An estimate", "rationale": "Explanation: An estimate is a close guess, like 'about 300 kids.'", "isCorrect": true },
      { "text": "A digit", "rationale": "Explanation: A digit is one of the number signs from 0 to 9.", "isCorrect": false },
      { "text": "A pattern", "rationale": "Explanation: A pattern goes by a rule, like 2, 4, 6, 8.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 15,
    "question": "Reasonable means the answer makes sense. A robot says a pet cat weighs 900 pounds. Is that reasonable?",
    "hint": "Think about holding a cat. Is a cat as heavy as a cow?",
    "image": "img/questions/tw-reasonable.svg",
    "imageAlt": "Robot face",
    "answerOptions": [
      { "text": "Yes. Any number is reasonable.", "rationale": "Explanation: Some numbers do not make sense for a cat.", "isCorrect": false },
      { "text": "No. A cat can not weigh 900 pounds.", "rationale": "Explanation: A pet cat weighs about 10 pounds. 900 pounds does not make sense.", "isCorrect": true },
      { "text": "Yes. 900 is a big number.", "rationale": "Explanation: Big is not the same as reasonable. 900 pounds is too heavy for a cat.", "isCorrect": false },
      { "text": "No. Cats do not weigh anything.", "rationale": "Explanation: Cats do have weight. A cat weighs about 10 pounds.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 16,
    "question": "A test says, 'Decide whether the shape appears to be a square.' What does 'appears to be' mean?",
    "hint": "You can answer by using your eyes.",
    "image": "img/questions/tw-appears-to-be.svg",
    "imageAlt": "Eyes",
    "answerOptions": [
      { "text": "Is far away", "rationale": "Explanation: 'Appears' is about how a thing looks, not where the thing is.", "isCorrect": false },
      { "text": "Looks like", "rationale": "Explanation: 'Appears to be' means looks like. Does the shape look like a square?", "isCorrect": true },
      { "text": "Was drawn by", "rationale": "Explanation: The question is not about who drew the shape.", "isCorrect": false },
      { "text": "Is bigger than", "rationale": "Explanation: 'Appears to be' does not compare sizes.", "isCorrect": false }
    ]
  }
];
