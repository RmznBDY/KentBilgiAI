const Chatbot = require('./src/chatbot');
const { greeting } = require('./src/utils');

console.log(greeting());

const chatbot = new Chatbot();
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion() {
  rl.question('Siz: ', (input) => {
    if (input.toLowerCase() === 'çıkış') {
      console.log('Hoşça kalın!');
      rl.close();
      return;
    }
    const response = chatbot.processQuery(input);
    console.log('Bot: ' + response);
    askQuestion();
  });
}

askQuestion();