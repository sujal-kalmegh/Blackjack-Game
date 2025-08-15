let cards = []
let sum = 0
let hasBlackJack = false
let isAlive = false
let message = ""
let messageEl = document.getElementById("message-el")
let sumEl = document.querySelector("#sum-el")
let cardEl = document.querySelector("#card-el")

// let player = {
//  name: "Sujal",
//  chips: 1000 
// }

// let playerEl = document.getElementById("player-el")
// playerEl.textContent = player.name + ": $" + player.chips

function getRandomCard(){
 let randomVar =  Math.floor(Math.random() * 13) + 1
 if(randomVar === 1){
  return 11
 }
 if(randomVar>=11){
  return 10
 }
 return randomVar
}

function startGame(){
 isAlive = true
 let firstCard =  getRandomCard()
 let secondCard = getRandomCard()
 cards = [firstCard, secondCard]
 sum = firstCard + secondCard
 renderGame()
}

function renderGame(){
 cardEl.textContent = "Cards: "
 for(let i = 0; i<cards.length; i++){
  cardEl.textContent += cards[i] + " "
 }
 sumEl.textContent = "Sum: " + sum
 if(sum <= 20){
  message = "Do you want to draw a new card? "
 }
 else if(sum === 21){
  message = "You've got a blackjack!"
  hasBlackJack = true
 }
 else{
  message = "You're out of the game!"
  isAlive = false
 }
 messageEl.textContent = message
}

function newCard(){
 if(isAlive === true && hasBlackJack === false){
  let card = getRandomCard()
  cards.push(card)
  sum += card
  renderGame()
 }

}