const openers = require('./data/openers');
const actions = require('./data/actions');
const modifiers = require('./data/modifiers');
const closings = require('./data/closings');

const getRandomElement = (array) => {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
};

const generateMessage = () => {
  const opener = getRandomElement(openers);
  const action = getRandomElement(actions);
  const modifier = getRandomElement(modifiers);
  const closing = getRandomElement(closings);

  return `${opener}, ${action} ${modifier} — ${closing}`;
};

console.log('\n🎲 Your message for today:\n');
console.log(generateMessage());
console.log('');