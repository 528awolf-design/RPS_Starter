//Get Username to use in site
let playerName = prompt('What is your name?');

if (playerName === '' || playerName === null) {
	playerName = 'your'
}

document.getElementById('greeting').textContent = playerName + "\'s choice";
document.getElementById('playerLabel').textContent = playerName

//Set scoring variables
let playerWins = 0
let computerWins = 0

//Function that plays the game
function playRound(playerChoice) {
	console.log('Player picked: ' + playerChoice);

//Get the computer choice
let randomNumber = Math.floor(Math.random() * 3);
let computerChoice;

if (randomNumber === 0) {
	computerChoice = 'grok'
} else if (randomNumber === 1) {
	computerChoice = 'perplexity'
} else {
	computerChoice = 'trinity'
}
console.log('Computer\'s choice:  '+ computerChoice)

//Show choices as images
document.getElementById('playerImg').src = 'images/' + playerChoice + '.png'
document.getElementById('computerImg').src = 'images/' + computerChoice + '.png'
}
