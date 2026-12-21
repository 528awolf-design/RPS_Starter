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

//Set badge variables
let winBadge = document.getElementById('roundElaboration').value
let loseBadge = document.getElementById('roundElaboration').value
let tieBadge = document.getElementById('roundElaboration').value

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
const elaboration = document.getElementById('roundElaboration')
if (playerChoice === computerChoice) {
	playerWins += 0;
	scoreResult = "⚖️ The stars have aligned! Both AIs unleash equally powerful magic, leaving the battlefield in a mysterious stalemate!"
	elaboration.classList.remove('win','lose','tie')
	elaboration.textContent = 'TIE'
	elaboration.classList.add('tie')
} else if (playerChoice === 'grok' && computerChoice === 'trinity') {
	playerWins += 1
	scoreResult = "🐉 With lightning-fast thinking and a fiery comeback, Grok storms the castle and claims victory!"
	elaboration.classList.remove('win','lose','tie')
	elaboration.textContent = 'WIN'
	elaboration.classList.add('win')
} else if (playerChoice === 'perplexity' && computerChoice === 'grok') {
	playerWins += 1
	scoreResult = "📚 Armed with ancient knowledge and endless curiosity, Perplexity outsmarts the mighty Grok! A legendary victory!"
	elaboration.classList.remove('win','lose','tie')
	elaboration.textContent = 'WIN'
	elaboration.classList.add('win')
} else if (playerChoice === 'trinity' && computerChoice === 'perplexity') {
	playerWins += 1
	scoreResult = "✨ From the depths of the digital cosmos, Trinity emerges victorious!"
	elaboration.classList.remove('win','lose','tie')
	elaboration.textContent = 'WIN'
	elaboration.classList.add('win')
} else {
	computerWins += 1
	scoreResult = "🏆 Alas, the stars have chosen another champion! Your digital destiny shall have to wait another day. Retreat, recharge, and prepare for your next legendary showdown! ✨⚔️"
	elaboration.classList.remove('win','lose','tie')
	elaboration.textContent = 'LOSE'
	elaboration.classList.add('lose')
}

//Best of 3 scores
const roundsByFormat = {bo3: 3, bo5: 5, bo7: 7}
const format = document.getElementById('roundChoice').value
const totalRounds = roundsByFormat[format];
const winsNeeded = Math.floor(totalRounds / 2) + 1

let winMessage
if (playerWins === winsNeeded) {
	playerWins = 0
	computerWins = 0
	winMessage = "🎉 Congratulations, " + playerName + "! You have triumphed over the digital realm and emerged victorious in this epic battle of wits! The stars themselves bow to your brilliance! 🌟"
	//player wins
} else if (computerWins === winsNeeded) {
	playerWins= 0
	computerWins = 0
	winMessage = "😔 Unfortunately, " + playerName + ", the digital realm has chosen another champion. The stars have spoken, and it seems your journey is not yet complete. 🌌"
	//computer wins
}
if (winMessage) {
	document.getElementById('resultMessage').textContent = winMessage
	document.getElementById('resultDialog').showModal()
}
document.getElementById("playerScore").textContent = playerWins
document.getElementById("computerScore").textContent = computerWins
document.getElementById("roundResult").textContent = scoreResult
}

//Drag & drop feature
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