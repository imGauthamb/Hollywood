let word;
let lengths = Math.floor(Math.random() * (10 - 5 + 1)) + 5;

async function getWord () {
    let word;
    let validword = false;

    while(!validword){
        try{    
            const response = await fetch(`https://random-word-api.herokuapp.com/word?length=${lengths}`);
            const data = await response.json();
            word = data[0].toLowerCase();
            validword = true;
        }
        catch (e) {
            console.error("Error fetching or validating word:", e);
        }
    }
    
    return word;
}

getWord().then((validword)=>{word = validword.toLowerCase(); Game();});

function Game(){
    let valid = [];

    for(let i=0;i<word.length;i++){
        valid[i] = '0';
    }

    const Hollywood = "HOLLYWOOD";
    const header = document.querySelector('h1');


    for(let i=0;i<Hollywood.length;i++){
        const span = document.createElement('span');
        span.className = "chance";
        span.textContent = Hollywood.charAt(i);
        header.appendChild(span);
    }

    const section = document.getElementById("word-section");

    for(let i = 0; i < word.length; i++){
        const div = document.createElement('div');
        div.className = 'box';
        const input = document.createElement('input');
        input.type = 'text';
        input.maxLength = 1;
        input.className = "letter";
        input.readOnly = true;
        const dash = document.createElement('div');
        dash.className = 'dash';
        div.append(input,dash);
        section.appendChild(div);
    }

    const keyboard = document.getElementById('keyboard');

    const keys = [['a','b','c','d','e','f','g','h','i','j','k','l'],
                ['m','n','o','p','q','r','s','t','u','v','w','x','y','z']];

    keys.forEach(row =>{
        const div = document.createElement('div');
        row.forEach(col =>{
            const key = document.createElement('button');
            key.textContent = col.toUpperCase();
            key.value = col;
            key.className = 'keys'; 
            div.appendChild(key);
        });
        keyboard.appendChild(div);
    });


    let Guesses = 0;
    const key = document.querySelectorAll(".keys");

    let handleEvent = function(event){
        let value = event.target.value;
            if(checkLetter(value)){
                event.target.style.backgroundColor = "green";
                if(valid.join('') == word) win();
            }
            else{
                event.target.style.backgroundColor = "gray";
                document.querySelectorAll(".chance")[Guesses].style.color = 'red';
                Guesses++;
                
                if(Guesses > 8) lose();
            } 
            event.target.disabled = true;
    }

    key.forEach((button)=>{
        button.addEventListener('click',handleEvent);
    });

    let checkLetter = function(value){
        if(word.includes(value)){
            for(let i=0;i<word.length;i++){
                if(word.charAt(i)==value){
                    document.querySelectorAll('.letter')[i].value = value.toUpperCase();
                    valid[i] = value;
                }
            }
            return true;
        }
        else return false;
    }


    let win = function(){
        celebrate();
        removeEvent();
    }

    let lose = function(){
        removeEvent();
        setTimeout(() => alert("You lose the Game"), 0);
    }

    let removeEvent = function(){
        key.forEach((button)=>{
            button.removeEventListener('click',handleEvent);
        }); 
        document.removeEventListener('keypress',handleKeyEvent);
    }

    let handleKeyEvent = function(event){
        let value = event.key.toLowerCase();

        if (/^[a-z]$/.test(value)) {
            let button = null; 

            for (let i = 0; i < key.length; i++) {
                if (key[i].value === value) {
                    button = key[i];
                    break; 
                }
            }

            if (button && !button.disabled) {
                if (checkLetter(value)) {
                    button.style.backgroundColor = "green";
                    if (valid.join('') === word) win();
                } else {
                    button.style.backgroundColor = "gray";
                    document.querySelectorAll(".chance")[Guesses].style.color = 'red';
                    Guesses++;
                    if (Guesses > 8) lose();
                }

                button.disabled = true;
            }
        }
    }

    document.addEventListener('keypress',handleKeyEvent);

    function celebrate() {
        var duration = 3 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function() {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);

            confetti(Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            }));
            confetti(Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            }));
        }, 250);
    }
}



