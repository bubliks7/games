const con = document.querySelector('#con');

const pointsInfo = document.querySelector('#pointsInfo');
const attemptsInfo = document.querySelector('#attemptsInfo');

const pointsSpan = pointsInfo.querySelector('span');
const attSpan = attemptsInfo.querySelector('span');

let arr = ['🐻', '🫏', '👄', '🦴', '🐿️', '🎈', '🎃', '🎗️'];

const start = document.querySelector('#start');
const backBtn = document.querySelector('#back');
const playAgain = document.querySelector('#playAgain');

let points = 0;
let attempts = 0;

let cardOne = null;
let cardTwo = null;
let lock = false;

start.addEventListener('click', () => {
    const changeLvl = document.querySelectorAll('select');

    changeLvl.forEach(element => {
        // console.log(element.value);
        if(element.value == 'easy') arr = ['🐻', '🫏', '👄', '🦴', '🐿️', '🎈', '🎃', '🎗️'];
        else if(element.value == 'mid') arr = ['🐻', '🫏', '👄', '🦴', '🐿️', '🎈', '🎃', '🎗️', '💕', '🐔'];
        else if(element.value == 'hard') arr = ['🐻', '🫏', '👄', '🦴', '🐿️', '🎈', '🎃', '🎗️', '💕', '🐔', '🧟‍♀️', '👀'];

        con.innerHTML = "";
        document.querySelector('section').style.display = "none";
        con.style.display = "grid";

        backBtn.style.display = "block";
        backBtn.addEventListener('click', () => {
            con.style.display = 'none';
            document.querySelector('section').style.display = "block";
            pointsInfo.textContent = "";
            attemptsInfo.textContent = "";
            backBtn.style.display = "none";
        })

        points = 0;
        attempts = 0;
        cardOne = null;
        cardTwo = null;
        lock = false;

        pointsInfo.innerHTML = `Punkty: <span>0</span>`;
        attemptsInfo.innerHTML = `Próby: <span>0</span>`;

        const cards = [...arr, ...arr];
        const shuffled = [...cards].sort(() => Math.random() - 0.5);

        shuffled.forEach(element => {
            const newElement = document.createElement('div');

            newElement.classList.add('card');
            newElement.dataset.symbol = element;
            newElement.textContent = "?";
            con.appendChild(newElement);

            newElement.addEventListener('click', () => {
                if(lock) return;
                if(newElement === cardOne) return;

                newElement.textContent = newElement.dataset.symbol;
                newElement.style.boxShadow = "0px 0px 16px 0px #000000";
                newElement.style.backgroundColor = "blueviolet";
                if(cardOne === null){
                    cardOne = newElement;
                    return;
                }
                cardTwo = newElement;
                check();
            });
        });
    });
});

function check(){
    attempts++;
    attemptsInfo.innerHTML = `Próby: <span>${attempts}</span>`;

    if(cardOne.dataset.symbol === cardTwo.dataset.symbol){
        points++;
        pointsInfo.innerHTML = `Punkty: <span>${points}</span>`;

        cardOne = null;
        cardTwo = null;

       if(points == arr.length){
            document.querySelector('#winMenu').style.display = "flex";
            setTimeout(() => {
                con.style.display = 'none';
                backBtn.style.display = "none";
            }, 2500)

            playAgain.addEventListener('click', () => {
                pointsInfo.textContent = "";
                attemptsInfo.textContent = "";
                document.querySelector('section').style.display = "block";
                document.querySelector('#winMenu').style.display = "none";
            })
       } 
    } else{
        lock = true;

        setTimeout(() => {
            cardOne.style.boxShadow = "none";
            cardTwo.style.boxShadow = "none";

            cardOne.style.backgroundColor = "rgba(0, 0, 0, 0)";
            cardTwo.style.backgroundColor = "rgba(0, 0, 0, 0)";

            cardOne.textContent = "?";
            cardTwo.textContent = "?";
            cardOne = null;
            cardTwo = null;

            lock = false;
        }, 1000)
    }
}

// console.log(cards);
