// 📝 Test Words — Shapes & Measuring (11/26/2026)
const twmath3Data = [
  {
    "questionNumber": 1,
    "question": "Some shapes can fold into two halves that match. What do we call the fold line?",
    "hint": "Fold a paper in half. Do the two sides match?",
    "image": "img/questions/math-symmetry.svg",
    "imageAlt": "A heart with a dashed line down the middle",
    "answerOptions": [
      { "text": "A line of symmetry", "rationale": "Explanation: Fold on a line of symmetry. The two sides match.", "isCorrect": true },
      { "text": "A parallel line", "rationale": "Explanation: Parallel lines are two lines that never touch.", "isCorrect": false },
      { "text": "A perimeter", "rationale": "Explanation: Perimeter is the length all the way around a shape.", "isCorrect": false },
      { "text": "An intersecting line", "rationale": "Explanation: Intersecting lines cross each other.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 2,
    "question": "You walk all the way around the edge of a park. What are you measuring?",
    "hint": "You go around the outside. You do not go in the middle.",
    "image": "img/questions/math-perimeter.svg",
    "imageAlt": "A path going all the way around the edge of a park",
    "answerOptions": [
      { "text": "The perimeter", "rationale": "Explanation: Perimeter is the length all the way around the outside.", "isCorrect": true },
      { "text": "The area", "rationale": "Explanation: Area is the flat space inside a shape.", "isCorrect": false },
      { "text": "The volume", "rationale": "Explanation: Volume is how much a box or cup can hold.", "isCorrect": false },
      { "text": "The symmetry", "rationale": "Explanation: Symmetry is about two halves that match.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 3,
    "question": "You want to cover a whole floor with a rug. What are you measuring?",
    "hint": "The rug covers the inside of the floor. It is not just the edge.",
    "image": "img/questions/math-area.svg",
    "imageAlt": "A floor covered with squares",
    "answerOptions": [
      { "text": "The area", "rationale": "Explanation: Area is the flat space inside a shape.", "isCorrect": true },
      { "text": "The perimeter", "rationale": "Explanation: Perimeter is only the edge around the outside.", "isCorrect": false },
      { "text": "The length", "rationale": "Explanation: Length is just one side.", "isCorrect": false },
      { "text": "The width", "rationale": "Explanation: Width is just how wide it is.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 4,
    "question": "We measure angles in degrees. This angle looks like an L. It is 90 degrees. What is it called?",
    "hint": "Look at the corner of a sheet of paper.",
    "image": "img/questions/math-angle-right.svg",
    "imageAlt": "A square corner angle",
    "answerOptions": [
      { "text": "A right angle", "rationale": "Explanation: A right angle is 90 degrees. It is like the corner of a room.", "isCorrect": true },
      { "text": "An acute angle", "rationale": "Explanation: An acute angle is smaller than 90 degrees.", "isCorrect": false },
      { "text": "An obtuse angle", "rationale": "Explanation: An obtuse angle is wider than 90 degrees.", "isCorrect": false },
      { "text": "A straight angle", "rationale": "Explanation: A straight angle is a flat line. It is 180 degrees.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 5,
    "question": "An angle is smaller than 90 degrees. What is it called?",
    "hint": "Think of it as a small, cute angle.",
    "image": "img/questions/math-angle-acute.svg",
    "imageAlt": "A small, narrow angle",
    "answerOptions": [
      { "text": "An acute angle", "rationale": "Explanation: An acute angle is sharp. It is smaller than 90 degrees.", "isCorrect": true },
      { "text": "An obtuse angle", "rationale": "Explanation: An obtuse angle is bigger than 90 degrees.", "isCorrect": false },
      { "text": "A right angle", "rationale": "Explanation: A right angle is 90 degrees, not smaller.", "isCorrect": false },
      { "text": "A reflex angle", "rationale": "Explanation: A reflex angle is bigger than 180 degrees.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 6,
    "question": "An angle is wider than a right angle. It is more than 90 degrees. What is it called?",
    "hint": "This angle is wide open, like a book laid back.",
    "image": "img/questions/math-angle-obtuse.svg",
    "imageAlt": "A wide-open angle",
    "answerOptions": [
      { "text": "An obtuse angle", "rationale": "Explanation: An obtuse angle is wide. It is more than 90 degrees.", "isCorrect": true },
      { "text": "An acute angle", "rationale": "Explanation: An acute angle is smaller than 90 degrees.", "isCorrect": false },
      { "text": "A right angle", "rationale": "Explanation: A right angle is 90 degrees, not more.", "isCorrect": false },
      { "text": "A triangle", "rationale": "Explanation: A triangle is a shape, not one angle.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 7,
    "question": "A straight line makes a straight angle. How many degrees is a straight angle?",
    "hint": "Put two L-shaped corners side by side. How many degrees is that?",
    "image": "img/questions/tw-straight-angle.svg",
    "imageAlt": "Straight ruler",
    "answerOptions": [
      { "text": "90 degrees", "rationale": "Explanation: 90 degrees is a right angle. A right angle looks like an L.", "isCorrect": false },
      { "text": "360 degrees", "rationale": "Explanation: 360 degrees is a full turn, all the way around.", "isCorrect": false },
      { "text": "100 degrees", "rationale": "Explanation: A straight angle is not 100 degrees. A straight angle is two right angles.", "isCorrect": false },
      { "text": "180 degrees", "rationale": "Explanation: A straight angle is as big as two right angles. 90 + 90 = 180.", "isCorrect": true }
    ]
  },
  {
    "questionNumber": 8,
    "question": "A ray starts at a point and goes on forever one way, like a flashlight beam. Which one is a ray?",
    "hint": "A flashlight beam starts at the flashlight. Then where does the beam go?",
    "image": "img/questions/tw-ray.svg",
    "imageAlt": "Electric torch",
    "answerOptions": [
      { "text": "A line with a dot on one end and an arrow on the other end", "rationale": "Explanation: A ray starts at one point. The arrow shows the ray goes on forever that way.", "isCorrect": true },
      { "text": "A line with a dot on each end", "rationale": "Explanation: That is a line segment. A line segment stops at both ends.", "isCorrect": false },
      { "text": "A line with an arrow on each end", "rationale": "Explanation: That is a line. A line goes on forever both ways.", "isCorrect": false },
      { "text": "Just one dot", "rationale": "Explanation: A dot is a point. A ray starts at a point, but then the ray keeps going.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 9,
    "question": "Which tool do we use to measure an angle?",
    "hint": "This tool is shaped like half of a circle.",
    "image": "img/questions/tw-protractor.svg",
    "imageAlt": "Toolbox",
    "answerOptions": [
      { "text": "A ruler", "rationale": "Explanation: A ruler is for length, like inches.", "isCorrect": false },
      { "text": "A protractor", "rationale": "Explanation: A protractor is the tool for angles. You read the degrees on it.", "isCorrect": true },
      { "text": "A scale", "rationale": "Explanation: A scale tells how heavy a thing is.", "isCorrect": false },
      { "text": "A clock", "rationale": "Explanation: A clock tells the time.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 10,
    "question": "Two lines stay the same space apart. They never cross or touch, like train tracks. What are they called?",
    "hint": "Look at the words. Which one has two lines side by side in it, like ll?",
    "image": "img/questions/math-parallel.svg",
    "imageAlt": "Two lines side by side, like train tracks",
    "answerOptions": [
      { "text": "Parallel lines", "rationale": "Explanation: Parallel lines go the same way. They never cross.", "isCorrect": true },
      { "text": "Perpendicular lines", "rationale": "Explanation: Perpendicular lines cross. They make a 90-degree angle.", "isCorrect": false },
      { "text": "Intersecting lines", "rationale": "Explanation: Intersecting lines cross each other.", "isCorrect": false },
      { "text": "Vertical lines", "rationale": "Explanation: Vertical just means the lines go up and down.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 11,
    "question": "Two lines cross. They make a 90-degree right angle. What are they called?",
    "hint": "They make a shape like a + sign or a T.",
    "image": "img/questions/math-perpendicular.svg",
    "imageAlt": "Two lines that cross to make a square corner",
    "answerOptions": [
      { "text": "Perpendicular lines", "rationale": "Explanation: Perpendicular lines cross and make four right angles.", "isCorrect": true },
      { "text": "Parallel lines", "rationale": "Explanation: Parallel lines never cross.", "isCorrect": false },
      { "text": "Straight lines", "rationale": "Explanation: All lines are straight. That word does not tell how they cross.", "isCorrect": false },
      { "text": "Horizontal lines", "rationale": "Explanation: Horizontal just means the lines go left and right.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 12,
    "question": "A polygon is a closed shape with only straight sides. Which shape is NOT a polygon?",
    "hint": "Look for a shape with a curve.",
    "image": "img/questions/tw-polygon.svg",
    "imageAlt": "Up-pointing red triangle and large blue square",
    "answerOptions": [
      { "text": "A triangle", "rationale": "Explanation: A triangle has 3 straight sides. So a triangle is a polygon.", "isCorrect": false },
      { "text": "A square", "rationale": "Explanation: A square has 4 straight sides. So a square is a polygon.", "isCorrect": false },
      { "text": "A circle", "rationale": "Explanation: A circle is round. A circle has no straight sides. So a circle is not a polygon.", "isCorrect": true },
      { "text": "A hexagon", "rationale": "Explanation: A hexagon has 6 straight sides. So a hexagon is a polygon.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 13,
    "question": "This shape has 4 sides. The shape looks like a box that got pushed over. The top and bottom are parallel. The two slanted sides are parallel too. What is this shape?",
    "hint": "Which name has the word 'parallel' hiding inside it?",
    "image": "img/questions/tw-parallelogram.svg",
    "imageAlt": "White right pointing backhand index",
    "answerOptions": [
      { "text": "A parallelogram", "rationale": "Explanation: Both pairs of sides are parallel. That makes a parallelogram. Find 'parallel' in the name!", "isCorrect": true },
      { "text": "A pentagon", "rationale": "Explanation: A pentagon has 5 sides, not 4.", "isCorrect": false },
      { "text": "A triangle", "rationale": "Explanation: A triangle has 3 sides, not 4.", "isCorrect": false },
      { "text": "A circle", "rationale": "Explanation: A circle has no straight sides at all.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 14,
    "question": "A rhombus has 4 sides, and all 4 sides are the same length. Which one is shaped like a rhombus?",
    "hint": "Count the sides. Then check: are all the sides the same length?",
    "image": "img/questions/tw-rhombus.svg",
    "imageAlt": "Straight ruler",
    "answerOptions": [
      { "text": "A stop sign", "rationale": "Explanation: A stop sign has 8 sides. A stop sign is an octagon.", "isCorrect": false },
      { "text": "A diamond on a playing card", "rationale": "Explanation: A diamond on a card has 4 sides that are all the same length. That shape is a rhombus.", "isCorrect": true },
      { "text": "A door", "rationale": "Explanation: A door has 4 sides, but the long sides and short sides are not the same.", "isCorrect": false },
      { "text": "A slice of pizza", "rationale": "Explanation: A slice of pizza has 3 sides, like a triangle.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 15,
    "question": "A line plot uses X marks above a number line. On a paper-airplane line plot, there are 4 X marks above 3 feet. What does that tell you?",
    "hint": "Each X stands for one paper airplane.",
    "image": "img/questions/tw-line-plot.svg",
    "imageAlt": "Airplane",
    "answerOptions": [
      { "text": "3 airplanes flew 4 feet.", "rationale": "Explanation: That mixes up the numbers. The X marks are above 3 feet.", "isCorrect": false },
      { "text": "7 airplanes flew.", "rationale": "Explanation: Do not add 4 and 3. Each X is one airplane.", "isCorrect": false },
      { "text": "4 airplanes flew 3 feet.", "rationale": "Explanation: Each X is one airplane. 4 X marks above 3 feet means 4 airplanes flew 3 feet.", "isCorrect": true },
      { "text": "1 airplane flew 12 feet.", "rationale": "Explanation: Do not multiply 4 and 3. Each X is one airplane.", "isCorrect": false }
    ]
  },
  {
    "questionNumber": 16,
    "question": "Milliliters (mL) measure small amounts of liquid. Which one would you measure in milliliters?",
    "hint": "Which one is a small amount of liquid?",
    "image": "img/questions/tw-milliliters-ml.svg",
    "imageAlt": "Test tube",
    "answerOptions": [
      { "text": "Water in a swimming pool", "rationale": "Explanation: A pool holds a huge amount. We would use liters or gallons.", "isCorrect": false },
      { "text": "Medicine on a spoon", "rationale": "Explanation: A spoon of medicine is a small amount of liquid. Milliliters fit.", "isCorrect": true },
      { "text": "How tall a door is", "rationale": "Explanation: How tall is length. We would use feet or meters.", "isCorrect": false },
      { "text": "How heavy a dog is", "rationale": "Explanation: How heavy is weight. We would use pounds or kilograms.", "isCorrect": false }
    ]
  }
];
