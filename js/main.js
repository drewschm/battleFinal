const typeChart = {
    fire: { strongAgainst: ["grass"], weakAgainst: ["water"] },
    water: { strongAgainst: ["fire"], weakAgainst: ["grass"] },
    grass: { strongAgainst: ["water"], weakAgainst: ["fire"] }
};

// function typeCalc() {
//     const atkType = typeChart[atk]
//     if (atkType.strongAgainst.includes()) {
//         wrapper.innerHTML = "Super Effective! Multiplier: 2x"
//     }
//     else if (atkType.weakAgainst.includes()) {
//         wrapper.innerHTML = "Not Very Effective... Multiplier: 0.5x"
//     }
//     else {
//         wrapper.innerHTML = "Effective. Multiplier: 0.5x"
//     }
// }

function showSelectScreen(){
    fetch("./data/pokedex.json")
        .then(response => response.json())
    .then(data => {
        const card = document.getElementById('cardSpace');
        const selectCard = document.getElementById('battleSpace');
        const clearButton = document.getElementById('resetButton');
        clearButton.addEventListener('click', () => {
            selectCard.innerHTML = "";
        })
        for (let item of data.pokemon) {
            const cardPicker = document.createElement("div")
            cardPicker.className = "cardStyle";
            cardPicker.innerHTML += '<img src="' + item.sprite + '" alt="pokemon"><br>' + item.name + '<br>' + item.type;

            cardPicker.addEventListener('click', () => {
                const pickCard = cardPicker.cloneNode(true);
                selectCard.appendChild(pickCard)
                const randomCard = data.pokemon[Math.floor(Math.random() * data.pokemon.length)];
                const pickOpCard = document.createElement("div")
                pickOpCard.className = "cardStyle";
                pickOpCard.innerHTML += "Opponent<br>" + '<img src="' + randomCard.sprite + '" alt="pokemon"><br>' + randomCard.name + '<br>' + randomCard.type;
                selectCard.appendChild(pickOpCard)
            })
            card.appendChild(cardPicker)
        }
    })
}


function startBattle(id){

}
showSelectScreen();