// 📝 Test Words — Numbers & Fractions (11/26/2026)
const twmath2Data = [
  {
    "questionNumber": 1,
    "question": "A frog ate 3 flies. A toad ate 6 times as many flies. How do you find how many flies the toad ate?",
    "hint": "Listen for the word 'times.'",
    "image": "img/questions/tw-times-as-many.svg",
    "imageAlt": "Frog face",
    "answerOptions": [
      { "text": "Add: 6 + 3", "rationale": "Explanation: 'Times as many' does not mean add. 'Times' means multiply.", "isCorrect": false },
      { "text": "Subtract: 6 − 3", "rationale": "Explanation: 'Times as many' does not mean take away.", "isCorrect": false },
      { "text": "Multiply: 6 × 3", "rationale": "Explanation: 'Times as many' means multiply. 6 × 3 = 18 flies.", "isCorrect": true },
      { "text": "Divide: 6 ÷ 3", "rationale": "Explanation: The toad ate MORE, not less. Multiply.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 2,
    "question": "Look at the pattern 3, 6, 9, 12. The rule is 'add 3.' What do we call each number in the pattern?",
    "hint": "Each number has a place: first, second, third…",
    "image": "img/questions/tw-pattern-term.svg",
    "imageAlt": "Frog face",
    "answerOptions": [
      { "text": "The rule", "rationale": "Explanation: The rule tells how the pattern grows. Here, the rule is 'add 3.'", "isCorrect": false },
      { "text": "A term", "rationale": "Explanation: Each number in a pattern is a term. 3 is the first term. 6 is the second term.", "isCorrect": true },
      { "text": "A remainder", "rationale": "Explanation: A remainder is what is left over when you share.", "isCorrect": false },
      { "text": "A fraction", "rationale": "Explanation: A fraction is part of a whole. These are whole numbers.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 3,
    "question": "Factors are numbers you multiply to get a product. 2 × 9 = 18, so 2 and 9 are factors of 18. Which number is also a factor of 18?",
    "hint": "Can you make rows of 18 cookies with that many in each row?",
    "image": "img/questions/tw-factor.svg",
    "imageAlt": "Cookie",
    "answerOptions": [
      { "text": "5", "rationale": "Explanation: No whole number times 5 makes 18. So 5 is not a factor of 18.", "isCorrect": false },
      { "text": "36", "rationale": "Explanation: 36 is bigger than 18. A factor of 18 can not be bigger than 18.", "isCorrect": false },
      { "text": "8", "rationale": "Explanation: 8 × 2 = 16 and 8 × 3 = 24. Neither one makes 18.", "isCorrect": false },
      { "text": "6", "rationale": "Explanation: 3 × 6 = 18. So 6 is a factor of 18.", "isCorrect": true }
    ]
  },
  {
    "questionNumber": 4,
    "question": "Skip count by 5: 5, 10, 15, 20… These numbers are multiples of 5. Which number is a multiple of 5?",
    "hint": "Keep skip counting by 5. Do you say this number?",
    "image": "img/questions/tw-multiple.svg",
    "imageAlt": "Frog face",
    "answerOptions": [
      { "text": "35", "rationale": "Explanation: 5, 10, 15, 20, 25, 30, 35. You say 35, so 35 is a multiple of 5.", "isCorrect": true },
      { "text": "32", "rationale": "Explanation: Skip counting by 5 goes 30, 35. It skips 32.", "isCorrect": false },
      { "text": "12", "rationale": "Explanation: Skip counting by 5 goes 10, 15. It skips 12.", "isCorrect": false },
      { "text": "51", "rationale": "Explanation: Skip counting by 5 goes 50, 55. It skips 51.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 5,
    "question": "A prime number has only 2 factors: 1 and the number itself. Which number is prime?",
    "hint": "Try to put that many chairs in equal rows. Can you only make 1 long row?",
    "image": "img/questions/tw-prime.svg",
    "imageAlt": "Chair",
    "answerOptions": [
      { "text": "9", "rationale": "Explanation: 3 × 3 = 9. So 9 has more than 2 factors.", "isCorrect": false },
      { "text": "10", "rationale": "Explanation: 2 × 5 = 10. So 10 has more than 2 factors.", "isCorrect": false },
      { "text": "15", "rationale": "Explanation: 3 × 5 = 15. So 15 has more than 2 factors.", "isCorrect": false },
      { "text": "7", "rationale": "Explanation: The only way to make 7 is 1 × 7. 7 has just 2 factors, so 7 is prime.", "isCorrect": true }
    ]
  },
  {
    "questionNumber": 6,
    "question": "A composite number has MORE than 2 factors. Mr. O can put 8 cookies in 1 row, 2 rows or 4 rows. Is 8 prime or composite?",
    "hint": "Count the ways Mr. O can make equal rows.",
    "image": "img/questions/tw-composite.svg",
    "imageAlt": "Cookie",
    "answerOptions": [
      { "text": "Composite", "rationale": "Explanation: 8 has the factors 1, 2, 4 and 8. That is more than 2, so 8 is composite.", "isCorrect": true },
      { "text": "Prime", "rationale": "Explanation: A prime number has just 2 factors. 8 has 4.", "isCorrect": false },
      { "text": "Neither one", "rationale": "Explanation: A number bigger than 1 is always prime or composite.", "isCorrect": false },
      { "text": "Both", "rationale": "Explanation: A number can not be both. 8 has more than 2 factors.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 7,
    "question": "You share 13 stickers with 4 friends. Each friend gets 3 stickers. 1 sticker is left over. What do we call the left-over sticker?",
    "hint": "This word means the part that stays behind.",
    "image": "img/questions/tw-remainder.svg",
    "imageAlt": "White medium star",
    "answerOptions": [
      { "text": "The quotient", "rationale": "Explanation: The quotient is how many each friend gets. Here, that is 3.", "isCorrect": false },
      { "text": "The product", "rationale": "Explanation: The product is the answer to a times problem.", "isCorrect": false },
      { "text": "The remainder", "rationale": "Explanation: The remainder is what is left over after you share. Here, the remainder is 1 sticker.", "isCorrect": true },
      { "text": "The factor", "rationale": "Explanation: Factors are the numbers in a times problem.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 8,
    "question": "Equivalent means worth the same. Two pizzas are the same size. Which two fractions are equivalent?",
    "hint": "Picture the two pizzas. Which pair shows the same amount?",
    "image": "img/questions/tw-equivalent.svg",
    "imageAlt": "Slice of pizza and slice of pizza",
    "answerOptions": [
      { "text": "1/2 and 1/4", "rationale": "Explanation: 1/4 is smaller than 1/2. They are not worth the same.", "isCorrect": false },
      { "text": "1/2 and 2/4", "rationale": "Explanation: 1/2 and 2/4 cover the same amount of pizza. So they are equivalent.", "isCorrect": true },
      { "text": "1/3 and 1/2", "rationale": "Explanation: 1/3 is less than 1/2.", "isCorrect": false },
      { "text": "2/3 and 3/2", "rationale": "Explanation: 3/2 is more than a whole pizza. 2/3 is less than a whole.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 9,
    "question": "0.7 is a decimal. The dot is called the decimal point. How do you read 0.7?",
    "hint": "Look at the first place after the decimal point.",
    "image": "img/questions/tw-decimal-tenths.svg",
    "imageAlt": "Chocolate bar",
    "answerOptions": [
      { "text": "Seven hundredths", "rationale": "Explanation: Seven hundredths is 0.07. Hundredths are two places after the point.", "isCorrect": false },
      { "text": "Seventy", "rationale": "Explanation: Seventy is 70. That is much bigger than 0.7.", "isCorrect": false },
      { "text": "Seven tenths", "rationale": "Explanation: The first place after the decimal point is the tenths place. 0.7 is seven tenths.", "isCorrect": true },
      { "text": "Seven", "rationale": "Explanation: 7 is a whole number. 0.7 is less than 1.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 10,
    "question": "A mixed number has a whole number and a fraction together, like 2 1/2 pizzas. Which one is a mixed number?",
    "hint": "Look for a whole number AND a fraction side by side.",
    "image": "img/questions/tw-mixed-number.svg",
    "imageAlt": "Slice of pizza",
    "answerOptions": [
      { "text": "3/4", "rationale": "Explanation: 3/4 is a fraction. There is no whole number with the fraction.", "isCorrect": false },
      { "text": "34", "rationale": "Explanation: 34 is a whole number. There is no fraction.", "isCorrect": false },
      { "text": "3 + 4", "rationale": "Explanation: 3 + 4 is an addition problem.", "isCorrect": false },
      { "text": "3 1/4", "rationale": "Explanation: 3 1/4 has a whole number (3) and a fraction (1/4). So 3 1/4 is a mixed number.", "isCorrect": true }
    ]
  }
];
