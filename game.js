'use strict';

const answers = [
    'It is certain.', 'It is decidedly so.', 'Without a doubt.', 'Yes, definitely.',
    'You may rely on it.', 'As I see it, yes.', 'Most likely.', 'Outlook good.',
    'Yes.', 'Signs point to yes.', 'Reply hazy, try again.', 'Ask again later.',
    'Better not tell you now.', 'Cannot predict now.', 'Concentrate and ask again.',
    'Don’t count on it.', 'My reply is no.', 'My sources say no.', 'Outlook not so good.',
    'Very doubtful.'
];

function chooseAnswer(random) {
    return answers[Math.floor(random() * answers.length)];
}

function replayChoice(text) {
    const phrase = text.toLowerCase().replace(/[^a-z ]/g, '').trim().replace(/ +/g, ' ');
    if (/^(yes( please)?|yeah|yep|sure|try again)$/.test(phrase)) return 'yes';
    if (/^(no( thanks| thank you)?|nope|nah|stop)$/.test(phrase)) return 'no';
    return null;
}

module.exports = { chooseAnswer, replayChoice };
