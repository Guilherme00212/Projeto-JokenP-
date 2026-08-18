const machineScore = document.querySelector(".span-score-machine")
const humanScore = document.querySelector(".span-score")
const result = document.querySelector(".Result")

let humanScoreNumber = 0
let machineScoreNumber = 0


const playHuman = (HumanChoice) => {
    playTheGame(HumanChoice, playMachine())
}

const playMachine = () => {

    const choices = ['rock', 'paper', 'scissors'];
    const randomNumber = Math.floor(Math.random() * 3)

    return choices[randomNumber]

}
const playTheGame = (human, machine) => {
    console.log("Humano: " + human + "  Maquina: " + machine)
    if (human === machine) {
        result.innerHTML = "Deu Empate"
    } else if ((human === 'paper' && machine === 'rock') || (human === 'rock' && machine === 'scissors') || (human === 'scissors' && machine === 'paper')) {
       humanScoreNumber++
        humanScore.innerHTML = humanScoreNumber
        result.innerHTML = "Você Ganhou"
    } else {
        machineScoreNumber++
        machineScore.innerHTML = machineScoreNumber
        result.innerHTML = "Você Perdeu!"
    }
}