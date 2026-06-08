const container = document.querySelector('#container');
const warning = document.querySelector('#warning');

const paper = document.querySelector('#paper');
const rock = document.querySelector('#rock');
const scissors = document.querySelector('#scissors');

const choices = ['paper', 'rock', 'scissors'];

container.querySelectorAll('div').forEach(element => {
    element.addEventListener('click', () => {
        const computerChoice = choices[Math.floor(Math.random() * 3)];

        let result = '';
        let playerChoice = '';

        let playerTranslate = '';
        let computerTranslate = '';

        if(element.id == "paper"){
            playerChoice = "paper";
            playerTranslate = "papier";
        } else if(element.id == "rock"){
            playerChoice = "rock";
            playerTranslate = "kamień";
        } else if(element.id == "scissors"){
            playerChoice = "scissors";
            playerTranslate = "nożyce";
        }

        if (playerChoice === computerChoice) {
            warning.style.color = 'yellow';
            result = 'Zremisowałeś!';
        }
        else if (
            playerChoice === 'paper' && computerChoice === 'rock' ||
            playerChoice === 'rock' && computerChoice === 'scissors' ||
            playerChoice === 'scissors' && computerChoice === 'paper'
        ) {
            warning.style.color = 'green';
            result = 'Wygrałeś!!';
        } else {
            warning.style.color = 'red';
            result = 'Przegrałeś :(';
        }

        switch (computerChoice) {
            case "paper":
                computerTranslate = "papier";
                break;
            case "rock":
                computerTranslate = "kamień";
                break;
            case "scissors":
                computerTranslate = "nożyce";
                break;
            default:
                break;
        }

        warning.textContent = `Wybrałeś ${playerTranslate} a komputer wybrał ${computerTranslate} więc ${result}`;
        
    });
})