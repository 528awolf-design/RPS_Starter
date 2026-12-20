//Get Username to use in site
let playerName = prompt('What is your name?');

if (playerName === '' || playerName === null) {
	playerName = 'player'
}
document.querySelector('.loading-screen').classList.add('is-active')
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


//Score bug
let scoreResult
let scoreElaboration
if (playerChoice === computerChoice) {
	scoreResult = "⚖️ The stars have aligned! Both AIs unleash equally powerful magic, leaving the battlefield in a mysterious stalemate!"
	scoreElaboration = "TIE"
} else if (playerChoice === 'grok' && computerChoice === 'trinity') {
	playerWins += 1
	scoreResult = "🐉 With lightning-fast thinking and a fiery comeback, Grok storms the castle and claims victory!"
	scoreElaboration = "WIN"
} else if (playerChoice === 'perplexity' && computerChoice === 'grok') {
	playerWins += 1
	scoreResult = "📚 Armed with ancient knowledge and endless curiosity, Perplexity outsmarts the mighty Grok! A legendary victory!"
	scoreElaboration = "WIN" 
} else if (playerChoice === 'trinity' && computerChoice === 'perplexity') {
	playerWins += 1
	scoreResult = "✨ From the depths of the digital cosmos, Trinity emerges victorious!"
	scoreElaboration = "WIN"
} else {
	computerWins += 1
	scoreResult = "🏆 Alas, the stars have chosen another champion! Your digital destiny shall have to wait another day. Retreat, recharge, and prepare for your next legendary showdown! ✨⚔️"
	scoreElaboration = "LOSE"
}


document.getElementById("playerScore").textContent = playerWins
document.getElementById("computerScore").textContent = computerWins
document.getElementById("roundResult").textContent = scoreResult
document.getElementById("roundElaboration").textContent = scoreElaboration
}

document.querySelectorAll('.model-link[data-choice]').forEach((button) => {
	const choice = button.dataset.choice
	button.addEventListener('click', () => playRound(choice))
	button.addEventListener('dragstart', (event) => {
		event.dataTransfer.setData('text/plain', choice)
	})
})
const dropZone = document.querySelector('.player-column .choice-card')
dropZone.addEventListener('dragover', (event) => {
	event.preventDefault()
})
dropZone.addEventListener('drop', (event) => {
	event.preventDefault()
	const choice = event.dataTransfer.getData('text/plain');
if (choice === 'grok' || choice === 'perplexity' || choice === 'trinity') {
	playRound(choice)
}
})