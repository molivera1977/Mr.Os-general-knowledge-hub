const mathData = [
  {
    "questionNumber": 1,
    "question": "A fraction shows part of a whole, like 3/4. What do we call the top number?",
    "hint": "The top number tells how many parts you have.",
    "image": "img/questions/math-numerator.svg",
    "imageAlt": "A circle with 3 of 4 parts colored and the fraction 3 over 4",
    "answerOptions": [
      { "text": "The numerator", "rationale": "Explanation: The numerator is the top number. In 3/4, it is 3.", "isCorrect": true },
      { "text": "The denominator", "rationale": "Explanation: The denominator is the bottom number.", "isCorrect": false },
      { "text": "The sum", "rationale": "Explanation: The sum is the answer when you add.", "isCorrect": false },
      { "text": "The product", "rationale": "Explanation: The product is the answer when you multiply.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 2,
    "question": "A fraction shows part of a whole, like 3/4. What do we call the bottom number?",
    "hint": "The bottom number tells how many equal parts make the whole.",
    "image": "img/questions/math-denominator.svg",
    "imageAlt": "A circle with 3 of 4 parts colored and the fraction 3 over 4",
    "answerOptions": [
      { "text": "The denominator", "rationale": "Explanation: The denominator is on the bottom. D is for down! In 3/4, it is 4.", "isCorrect": true },
      { "text": "The numerator", "rationale": "Explanation: The numerator is the top number.", "isCorrect": false },
      { "text": "The quotient", "rationale": "Explanation: The quotient is the answer when you divide.", "isCorrect": false },
      { "text": "The difference", "rationale": "Explanation: The difference is the answer when you subtract.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 3,
    "question": "How many days are in one week?",
    "hint": "Count the days: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
    "image": "img/questions/math-week.svg",
    "imageAlt": "The days of the week on a calendar",
    "answerOptions": [
      { "text": "7 days", "rationale": "Explanation: One week has 7 days.", "isCorrect": true },
      { "text": "5 days", "rationale": "Explanation: 5 is just the school days. A full week has 7.", "isCorrect": false },
      { "text": "10 days", "rationale": "Explanation: That is too many. A week has 7 days.", "isCorrect": false },
      { "text": "12 days", "rationale": "Explanation: 12 is the months in a year. A week has 7 days.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 4,
    "question": "Most years have the same number of days. How many?",
    "hint": "It is the time it takes Earth to go all the way around the Sun.",
    "answerOptions": [
      { "text": "365 days", "rationale": "Explanation: A year on the calendar has 365 days.", "isCorrect": true },
      { "text": "100 days", "rationale": "Explanation: 100 days is only a little more than 3 months.", "isCorrect": false },
      { "text": "30 days", "rationale": "Explanation: 30 days is about one month.", "isCorrect": false },
      { "text": "52 days", "rationale": "Explanation: 52 is the weeks in a year, not the days.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 5,
    "question": "How many weeks are in one year?",
    "hint": "A year has 365 days. A week has 7 days. How many groups of 7 fit?",
    "answerOptions": [
      { "text": "52 weeks", "rationale": "Explanation: 52 × 7 = 364. That is about 365 days. So a year has 52 weeks.", "isCorrect": true },
      { "text": "12 weeks", "rationale": "Explanation: 12 is the months in a year, not the weeks.", "isCorrect": false },
      { "text": "365 weeks", "rationale": "Explanation: 365 is the days in a year, not the weeks.", "isCorrect": false },
      { "text": "24 weeks", "rationale": "Explanation: 24 is the hours in a day.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 6,
    "question": "How many seconds are in one minute?",
    "hint": "Watch the fast hand on a clock. Count the ticks as it goes all the way around.",
    "image": "img/questions/math-clock-seconds.svg",
    "imageAlt": "A clock with a thin red second hand",
    "answerOptions": [
      { "text": "60 seconds", "rationale": "Explanation: One minute has 60 seconds.", "isCorrect": true },
      { "text": "100 seconds", "rationale": "Explanation: Time does not count by 100. It counts by 60.", "isCorrect": false },
      { "text": "24 seconds", "rationale": "Explanation: 24 is the hours in a day.", "isCorrect": false },
      { "text": "7 seconds", "rationale": "Explanation: 7 is the days in a week.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 7,
    "question": "How many minutes are in one hour?",
    "hint": "It is the same number as the seconds in one minute.",
    "image": "img/questions/math-clock.svg",
    "imageAlt": "A clock",
    "answerOptions": [
      { "text": "60 minutes", "rationale": "Explanation: One hour has 60 minutes.", "isCorrect": true },
      { "text": "100 minutes", "rationale": "Explanation: Time does not count by 100. It counts by 60.", "isCorrect": false },
      { "text": "30 minutes", "rationale": "Explanation: 30 minutes is only half an hour.", "isCorrect": false },
      { "text": "12 minutes", "rationale": "Explanation: 12 is the numbers on a clock face.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 8,
    "question": "One day has 24 hours. How many hours are in two days?",
    "hint": "Add 24 two times.",
    "answerOptions": [
      { "text": "48 hours", "rationale": "Explanation: 24 + 24 = 48.", "isCorrect": true },
      { "text": "24 hours", "rationale": "Explanation: 24 hours is only one day. You need two days.", "isCorrect": false },
      { "text": "60 hours", "rationale": "Explanation: 60 is the minutes in an hour. 24 + 24 = 48.", "isCorrect": false },
      { "text": "36 hours", "rationale": "Explanation: 36 hours is only a day and a half. 24 + 24 = 48.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 9,
    "question": "How many inches are in one foot?",
    "hint": "Look at a ruler. Count the big numbers on it.",
    "image": "img/questions/math-ruler.svg",
    "imageAlt": "A ruler that is 1 foot long",
    "answerOptions": [
      { "text": "12 inches", "rationale": "Explanation: One foot has 12 inches. A ruler is one foot long.", "isCorrect": true },
      { "text": "10 inches", "rationale": "Explanation: A foot is not 10 inches. It is 12 inches.", "isCorrect": false },
      { "text": "36 inches", "rationale": "Explanation: 36 inches is a yard, not a foot.", "isCorrect": false },
      { "text": "100 inches", "rationale": "Explanation: 100 is the centimeters in a meter, not the inches in a foot.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 10,
    "question": "How many feet are in one yard?",
    "hint": "A yardstick is the same as some rulers in a row. Each ruler is 1 foot. How many rulers?",
    "image": "img/questions/math-yardstick.svg",
    "imageAlt": "A yardstick above rulers placed end to end",
    "answerOptions": [
      { "text": "3 feet", "rationale": "Explanation: One yard is 3 feet. That is 12 + 12 + 12 = 36 inches.", "isCorrect": true },
      { "text": "12 feet", "rationale": "Explanation: 12 is the inches in a foot, not the feet in a yard.", "isCorrect": false },
      { "text": "10 feet", "rationale": "Explanation: That is too many. A yard is 3 feet.", "isCorrect": false },
      { "text": "5 feet", "rationale": "Explanation: That is too many. A yard is 3 feet.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 11,
    "question": "How many ounces are in one pound?",
    "hint": "A pound has more ounces than a foot has inches. A foot has 12 inches.",
    "answerOptions": [
      { "text": "16 ounces", "rationale": "Explanation: One pound has 16 ounces.", "isCorrect": true },
      { "text": "10 ounces", "rationale": "Explanation: A pound is not 10 ounces. It is 16 ounces.", "isCorrect": false },
      { "text": "12 ounces", "rationale": "Explanation: 12 is the inches in a foot. A pound is 16 ounces.", "isCorrect": false },
      { "text": "24 ounces", "rationale": "Explanation: 24 is the hours in a day. A pound is 16 ounces.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 12,
    "question": "How many centimeters are in one meter?",
    "hint": "Centi is like cents. How many cents make one dollar?",
    "answerOptions": [
      { "text": "100 centimeters", "rationale": "Explanation: Centi means 100. One meter has 100 centimeters.", "isCorrect": true },
      { "text": "10 centimeters", "rationale": "Explanation: 10 is the millimeters in a centimeter.", "isCorrect": false },
      { "text": "1,000 centimeters", "rationale": "Explanation: 1,000 is the meters in a kilometer.", "isCorrect": false },
      { "text": "36 centimeters", "rationale": "Explanation: 36 is the inches in a yard.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 13,
    "question": "How many meters are in one kilometer?",
    "hint": "Kilo means a very big number. A kilometer is a long walk.",
    "answerOptions": [
      { "text": "1,000 meters", "rationale": "Explanation: Kilo means 1,000. One kilometer has 1,000 meters.", "isCorrect": true },
      { "text": "100 meters", "rationale": "Explanation: 100 is the centimeters in a meter.", "isCorrect": false },
      { "text": "10 meters", "rationale": "Explanation: That is too small. A kilometer is much longer.", "isCorrect": false },
      { "text": "10,000 meters", "rationale": "Explanation: That is too many. One kilometer is 1,000 meters.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 14,
    "question": "How many sides does a triangle have?",
    "hint": "Think of a tricycle. How many wheels does it have?",
    "image": "img/questions/math-triangle.svg",
    "imageAlt": "A triangle",
    "answerOptions": [
      { "text": "3", "rationale": "Explanation: A triangle has 3 sides and 3 angles.", "isCorrect": true },
      { "text": "4", "rationale": "Explanation: A shape with 4 sides is a quadrilateral.", "isCorrect": false },
      { "text": "5", "rationale": "Explanation: A shape with 5 sides is a pentagon.", "isCorrect": false },
      { "text": "6", "rationale": "Explanation: A shape with 6 sides is a hexagon.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 15,
    "question": "A square has 4 sides. So does a rectangle. What do we call ANY closed shape with 4 sides?",
    "hint": "Quad means four. Look for that word part.",
    "image": "img/questions/math-quads.svg",
    "imageAlt": "A square, a rectangle and two other 4-sided shapes",
    "answerOptions": [
      { "text": "A quadrilateral", "rationale": "Explanation: Any closed shape with 4 sides is a quadrilateral.", "isCorrect": true },
      { "text": "A pentagon", "rationale": "Explanation: A pentagon has 5 sides.", "isCorrect": false },
      { "text": "A hexagon", "rationale": "Explanation: A hexagon has 6 sides.", "isCorrect": false },
      { "text": "A triangle", "rationale": "Explanation: A triangle has 3 sides.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 16,
    "question": "How many sides does a pentagon have?",
    "hint": "Home plate in baseball is a pentagon. Picture it and count the sides.",
    "image": "img/questions/math-pentagon.svg",
    "imageAlt": "A pentagon",
    "answerOptions": [
      { "text": "5", "rationale": "Explanation: A pentagon has 5 sides.", "isCorrect": true },
      { "text": "6", "rationale": "Explanation: A hexagon has 6 sides.", "isCorrect": false },
      { "text": "8", "rationale": "Explanation: An octagon has 8 sides.", "isCorrect": false },
      { "text": "4", "rationale": "Explanation: A quadrilateral has 4 sides.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 17,
    "question": "How many sides does a hexagon have?",
    "hint": "Hexagon has an X in it. Which number word also has an X?",
    "image": "img/questions/math-hexagon.svg",
    "imageAlt": "A hexagon",
    "answerOptions": [
      { "text": "6", "rationale": "Explanation: A hexagon has 6 sides. Six has an X, like hexagon.", "isCorrect": true },
      { "text": "5", "rationale": "Explanation: A pentagon has 5 sides.", "isCorrect": false },
      { "text": "8", "rationale": "Explanation: An octagon has 8 sides.", "isCorrect": false },
      { "text": "10", "rationale": "Explanation: A decagon has 10 sides.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 18,
    "question": "How many sides does an octagon have?",
    "hint": "Think of an octopus. How many legs does it have?",
    "image": "img/questions/math-octagon.svg",
    "imageAlt": "An octagon",
    "answerOptions": [
      { "text": "8", "rationale": "Explanation: An octagon has 8 sides. A stop sign is an octagon.", "isCorrect": true },
      { "text": "6", "rationale": "Explanation: A hexagon has 6 sides.", "isCorrect": false },
      { "text": "10", "rationale": "Explanation: A decagon has 10 sides.", "isCorrect": false },
      { "text": "12", "rationale": "Explanation: A shape with 12 sides is a dodecagon.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 19,
    "question": "A triangle has ALL three sides the same length. What is it called?",
    "hint": "Listen for a word that sounds like equal.",
    "image": "img/questions/math-tri-equilateral.svg",
    "imageAlt": "A triangle with marks showing all 3 sides the same",
    "answerOptions": [
      { "text": "An equilateral triangle", "rationale": "Explanation: An equilateral triangle has all sides equal. All its angles are equal too.", "isCorrect": true },
      { "text": "An isosceles triangle", "rationale": "Explanation: An isosceles triangle has just 2 sides the same.", "isCorrect": false },
      { "text": "A scalene triangle", "rationale": "Explanation: A scalene triangle has no sides the same.", "isCorrect": false },
      { "text": "A right triangle", "rationale": "Explanation: A right triangle has one 90-degree angle. That is about angles, not sides.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 20,
    "question": "A triangle has exactly TWO sides the same length. What is it called?",
    "hint": "It is not the one with all 3 sides the same. It is not the one with no sides the same.",
    "image": "img/questions/math-tri-isosceles.svg",
    "imageAlt": "A triangle with marks showing 2 sides the same",
    "answerOptions": [
      { "text": "An isosceles triangle", "rationale": "Explanation: An isosceles triangle has 2 sides the same length.", "isCorrect": true },
      { "text": "An equilateral triangle", "rationale": "Explanation: An equilateral triangle has all 3 sides the same, not just 2.", "isCorrect": false },
      { "text": "A scalene triangle", "rationale": "Explanation: A scalene triangle has no sides the same.", "isCorrect": false },
      { "text": "A square", "rationale": "Explanation: A square has 4 sides. It is not a triangle.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 21,
    "question": "A triangle has NO sides the same length. What is it called?",
    "hint": "Every side is a different size. Which name is left?",
    "image": "img/questions/math-tri-scalene.svg",
    "imageAlt": "A triangle with marks showing every side is different",
    "answerOptions": [
      { "text": "A scalene triangle", "rationale": "Explanation: A scalene triangle has 3 sides that are all different.", "isCorrect": true },
      { "text": "An equilateral triangle", "rationale": "Explanation: An equilateral triangle has all sides the same.", "isCorrect": false },
      { "text": "An isosceles triangle", "rationale": "Explanation: An isosceles triangle has 2 sides the same.", "isCorrect": false },
      { "text": "A pentagon", "rationale": "Explanation: A pentagon has 5 sides. It is not a triangle.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 22,
    "question": "You find a quarter under the couch. Lucky you! How many cents is a quarter worth?",
    "hint": "Four of these coins make one dollar.",
    "image": "img/questions/math-quarter-25-cents.svg",
    "imageAlt": "Couch and lamp and coin",
    "answerOptions": [
      { "text": "10 cents", "rationale": "Explanation: 10 cents is a dime. A quarter is worth more.", "isCorrect": false },
      { "text": "5 cents", "rationale": "Explanation: 5 cents is a nickel. A quarter is worth more.", "isCorrect": false },
      { "text": "25 cents", "rationale": "Explanation: A quarter is worth 25 cents. 4 quarters make one dollar.", "isCorrect": true },
      { "text": "50 cents", "rationale": "Explanation: 50 cents is 2 quarters. One quarter is 25 cents.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 23,
    "question": "A piggy bank has only dimes in it. How many dimes make one dollar?",
    "hint": "One dime is 10 cents. One dollar is 100 cents.",
    "image": "img/questions/math-dimes-in-a-dollar.svg",
    "imageAlt": "Pig face and coin",
    "answerOptions": [
      { "text": "10 dimes", "rationale": "Explanation: 10 dimes × 10 cents = 100 cents. That is one dollar!", "isCorrect": true },
      { "text": "4 dimes", "rationale": "Explanation: 4 quarters make a dollar. 4 dimes are only 40 cents.", "isCorrect": false },
      { "text": "100 dimes", "rationale": "Explanation: 100 pennies make a dollar. 100 dimes would be 10 dollars!", "isCorrect": false },
      { "text": "5 dimes", "rationale": "Explanation: 5 dimes are only 50 cents. That is half a dollar.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 24,
    "question": "A big bottle of water holds 1 liter. How many milliliters is that?",
    "hint": "Milli means tiny. It takes a LOT of them to fill a liter.",
    "image": "img/questions/math-1-liter-1-000-milliliters.svg",
    "imageAlt": "Droplet",
    "answerOptions": [
      { "text": "10", "rationale": "Explanation: 10 milliliters is about 2 small spoons. A liter is much more.", "isCorrect": false },
      { "text": "100", "rationale": "Explanation: 100 is less than half a cup. A liter is much more.", "isCorrect": false },
      { "text": "1,000,000", "rationale": "Explanation: That is way too much. It would fill a bathtub!", "isCorrect": false },
      { "text": "1,000", "rationale": "Explanation: 1 liter is 1,000 milliliters. It is like 1 kilometer is 1,000 meters.", "isCorrect": true }
    ]
  },
  {
    "questionNumber": 25,
    "question": "Milk comes in big gallon jugs and small quart cartons. How many quarts fill 1 gallon?",
    "hint": "The word quart sounds like quarter. A quarter is 1 of 4 equal parts.",
    "image": "img/questions/math-4-quarts-1-gallon.svg",
    "imageAlt": "Glass of milk",
    "answerOptions": [
      { "text": "2 quarts", "rationale": "Explanation: 2 quarts are only half a gallon.", "isCorrect": false },
      { "text": "4 quarts", "rationale": "Explanation: 4 quarts = 1 gallon. A quart is a quarter of a gallon!", "isCorrect": true },
      { "text": "10 quarts", "rationale": "Explanation: 10 quarts are more than 2 gallons. Too many!", "isCorrect": false },
      { "text": "2 cups", "rationale": "Explanation: 2 cups make 1 pint. Cups are small. A gallon is big.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 26,
    "question": "A paper clip weighs about 1 gram. A big bottle of water weighs about 1 kilogram. How many grams make 1 kilogram?",
    "hint": "Think about kilometers. How many meters are in 1 kilometer?",
    "image": "img/questions/math-1-kilogram-1-000-grams.svg",
    "imageAlt": "Paperclip",
    "answerOptions": [
      { "text": "100", "rationale": "Explanation: 100 grams is like 100 paper clips. A kilogram is more.", "isCorrect": false },
      { "text": "10", "rationale": "Explanation: 10 grams is like 10 paper clips. That is very light.", "isCorrect": false },
      { "text": "12", "rationale": "Explanation: 12 goes with inches in a foot, not grams.", "isCorrect": false },
      { "text": "1,000", "rationale": "Explanation: 1 kilogram is 1,000 grams. Kilo means 1,000, like in kilometer.", "isCorrect": true }
    ]
  },
  {
    "questionNumber": 27,
    "question": "Your birthday comes once a year. How many months are in one year?",
    "hint": "Start with January. Count until you get to December.",
    "image": "img/questions/math-12-months-in-a-year.svg",
    "imageAlt": "Birthday cake",
    "answerOptions": [
      { "text": "7 months", "rationale": "Explanation: 7 is the number of days in a week.", "isCorrect": false },
      { "text": "12 months", "rationale": "Explanation: 12 months make one year, from January to December.", "isCorrect": true },
      { "text": "52 months", "rationale": "Explanation: 52 is the number of weeks in a year.", "isCorrect": false },
      { "text": "365 months", "rationale": "Explanation: 365 is the number of days in a year.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 28,
    "question": "You eat breakfast at 7 o'clock in the morning. How do we write that time?",
    "hint": "Morning times use the letter that comes first in the ABCs.",
    "image": "img/questions/math-a-m-and-p-m.svg",
    "imageAlt": "Pancakes and alarm clock",
    "answerOptions": [
      { "text": "7:00 a.m.", "rationale": "Explanation: a.m. is for the hours from midnight to noon. Breakfast at 7 is a.m.", "isCorrect": true },
      { "text": "7:00 p.m.", "rationale": "Explanation: p.m. is for after noon. 7:00 p.m. is in the evening, near bedtime.", "isCorrect": false },
      { "text": "7:00 noon", "rationale": "Explanation: Noon is 12:00, the middle of the day. It is not 7:00.", "isCorrect": false },
      { "text": "70:00", "rationale": "Explanation: Clocks do not show 70:00. A clock has only 12 hours.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 29,
    "question": "Recess is half an hour long. How many minutes is half an hour?",
    "hint": "One hour is 60 minutes. Cut it in half.",
    "image": "img/questions/math-half-an-hour-30-minutes.svg",
    "imageAlt": "A picture and alarm clock",
    "answerOptions": [
      { "text": "60 minutes", "rationale": "Explanation: 60 minutes is a whole hour. Half an hour is less.", "isCorrect": false },
      { "text": "30 minutes", "rationale": "Explanation: Half of 60 is 30. So half an hour is 30 minutes.", "isCorrect": true },
      { "text": "15 minutes", "rationale": "Explanation: 15 minutes is a quarter hour. Half an hour is more.", "isCorrect": false },
      { "text": "50 minutes", "rationale": "Explanation: 50 is not half of 60. 30 + 30 = 60.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 30,
    "question": "A million is a HUGE number! Which one is one million?",
    "hint": "Count the commas. One million has two.",
    "image": "img/questions/math-one-million.svg",
    "imageAlt": "Shocked face with exploding head",
    "answerOptions": [
      { "text": "1,000", "rationale": "Explanation: 1,000 is one thousand. That is much smaller.", "isCorrect": false },
      { "text": "100,000", "rationale": "Explanation: 100,000 is one hundred thousand. Close, but too small.", "isCorrect": false },
      { "text": "1,000,000", "rationale": "Explanation: 1,000,000 is one million. It has 6 zeros!", "isCorrect": true },
      { "text": "10,000,000", "rationale": "Explanation: 10,000,000 is ten million. That is too big.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 31,
    "question": "An even number can be split into 2 equal groups, with nothing left. Which number is even?",
    "hint": "Try to share that many cookies between 2 friends.",
    "image": "img/questions/math-even-numbers.svg",
    "imageAlt": "Cookie",
    "answerOptions": [
      { "text": "7", "rationale": "Explanation: 7 cookies: each friend gets 3, and 1 is left over. So 7 is odd.", "isCorrect": false },
      { "text": "13", "rationale": "Explanation: 13 is odd. 6 and 6 make 12, with 1 left over.", "isCorrect": false },
      { "text": "14", "rationale": "Explanation: 14 is even. Each friend gets 7, with none left over. Even numbers end in 0, 2, 4, 6 or 8.", "isCorrect": true },
      { "text": "9", "rationale": "Explanation: 9 is odd. 4 and 4 make 8, with 1 left over.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 32,
    "question": "A skater spins all the way around one time. That is a full turn. How many degrees is a full turn?",
    "hint": "A right angle is 90 degrees. A full turn has 4 right angles in it.",
    "image": "img/questions/math-a-full-turn-360-degrees.svg",
    "imageAlt": "Ice skate",
    "answerOptions": [
      { "text": "90 degrees", "rationale": "Explanation: 90 degrees is a quarter turn. That is a right angle.", "isCorrect": false },
      { "text": "180 degrees", "rationale": "Explanation: 180 degrees is a half turn. The skater would face the back.", "isCorrect": false },
      { "text": "100 degrees", "rationale": "Explanation: 100 degrees is not a turn we use. It sounds like a hot day!", "isCorrect": false },
      { "text": "360 degrees", "rationale": "Explanation: 360 degrees is a full turn. That is why a full spin is called a 360!", "isCorrect": true }
    ]
  }
];
