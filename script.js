let questions=[];

const question1={
category:"Geography",
question:"Which is the only sea in the world that does not have any land coastlines?",
choices:["Sargasso Sea","Caribbean Sea","Mediterranean Sea"],
answer:"Sargasso Sea"
};

const question2={
category:"Science & Nature",
question:"What is the primary substance that makes up the tusks of an elephant?",
choices:["Keratin","Calcium phosphate","Ivory"],
answer:"Ivory"
};

const question3={
category:"History & Art",
question:"Who painted the iconic ceiling of the Sistine Chapel in Vatican City?",
choices:["Leonardo da Vinci","Michelangelo","Raphael"],
answer:"Michelangelo"
};

const question4={
category:"Language & Words",
question:"What is the specific, formal name for the plastic or metal tip found at the end of a shoelace?",
choices:["Aglet","Grommet","Eyelet"],
answer:"Aglet"
};

const question5={
category:"Pop Culture & Brands",
question:"Which major global company features a green twin-tailed mermaid (siren) as its official logo?",
choices:["Dunkin'","Starbucks","Caribou Coffee"],
answer:"Starbucks"
};

questions.push(question1,question2,question3,question4,question5);

//random questions generation
function getRandomQuestion(questions){
  const randomIndex=Math.floor(Math.random()* questions.length);

  return questions[randomIndex];
}

function getRandomComputerChoice(choices){
  const randomIndex=Math.floor(Math.random()*choices.length);
  
  return choices[randomIndex];
}

function getResults(question, computerChoice) {
  if (question.answer === computerChoice) {
    return "The computer's choice is correct!";
  } else {
    return `The computer's choice is wrong. The correct answer is: ${question.answer}`;
  }
}

//Test
const randomQuestion = getRandomQuestion(questions);

const computerChoice = getRandomComputerChoice(
  randomQuestion.choices
);

const result = getResults(
  randomQuestion,
  computerChoice
);

console.log(randomQuestion.question);
console.log("Computer chose:", computerChoice);
console.log(result);
