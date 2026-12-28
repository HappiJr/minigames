//colors:
//Have to be rgb instead of rgba, so I can check for them in if statements!!!
const playerNameTitleInactive = "black";
const playerNameTitleActive = "rgb(173, 90, 173)";
const cardBackInactive = "rgb(207, 232, 253)";
const cardBackActive = "rgb(228, 198, 245)";
const cardFrontDarkBlue = "rgb(167, 171, 230)";
const cardFrontLightBlue = "rgb(202, 241, 253)";
const cardFrontGreen = "rgb(198, 245, 204)";
const cardFrontYellow = "rgb(244, 245, 198)";
const cardFrontRed = "rgb(245, 209, 198)";
const showDrawnCardDefaultColor = "rgb(106, 158, 255)";


//game relevant variables:
let playersPresentArray = []; //array filled with booleans that show whether the corresponding player is present or not
let playersPresentCounter;
let cardsOfAllDecks = []; //two dimensional array that stores all the card divs for each deck
let whoseTurn; //saves the number of the player whose currently playing
let cardsInDrawingPile = [5, 10, 15, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10]; //amount of cards, position 0 is for the -2 cards, position to is for the -1 cards and so on
let roundCounter; 
let initialTurns = true; //a boolean that tells you if players are still doing their initial turns (where they have to turn two cards)
let finalTurns = false; //a boolean that tells you if players are doing their final turns
let moveInProgress; //contains a string that lets me check what action the user is currently doing
let cardsInDiscardPile = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; //works like cardsInDrawingPile
let allowedToTurnCards = false; //makes sure that cards are not being turned when they are not supposed to (Timeouts often cause such issues)
let cardAvailableArray = []; //cards that disappear because a colomn matches will get switched to false
let playerMadeTheirLastMove = []; //saves whether a player turned all their cards
let playerWhoEndedFirst = false; //save the player number of the player that turned all their cards around first


//fill cardsOfAllDecks
//this div is two dimensional (first dimension is for each deck, second dimension is for each card)
for (let i = 0; i < document.getElementsByClassName("player").length; i++) {
    cardsOfAllDecks.push([]);
    for(let j = 0; j < 12; j++) {
        cardsOfAllDecks[i].push(document.getElementsByClassName("card")[12*i+j])
    } //for each cards in the deck
} //for every div with class "player"

//fill cardAvailableArray
for (let i = 0; i < document.getElementsByClassName("player").length; i++) {
    cardAvailableArray.push([]);
    for(let j = 0; j < 12; j++) {
        cardAvailableArray[i].push(true);
    } //for each cards in the deck
} //for every div with class "player"

//fill playerMadeTheirLastMove
for (let i = 0; i < document.getElementsByClassName("player").length; i++) {
    cardsOfAllDecks.push(false);
} //for every div with class "player"


//needed html-elements:
const sidebarDiv = document.getElementsByClassName("sidebar")[0];
const openSidebarButton = document.getElementsByClassName("open-sidebar")[0];
const closeSidebarDiv = document.getElementsByClassName("edge")[0]
const submitNamesButton = document.getElementsByClassName("submit-names")[0];
const nameInputsArray = document.getElementsByClassName("name-input");
const discardPileDiv = document.getElementsByClassName("discard-pile")[0];
const drawingPileDiv = document.getElementsByClassName("drawing-pile")[0];
const showDrawnCardDiv = document.getElementsByClassName("show-drawn-card")[0];



//opening and closing sidebar:
openSidebarButton.addEventListener("click", openSidebar);
closeSidebarDiv.addEventListener("click", closeSidebar);

function openSidebar() {
    window.scrollTo(0,0);
    sidebarDiv.style.width = "40%";
    document.body.classList.add("no-scroll");
}

function closeSidebar() {
    sidebarDiv.style.width = "0%";
    document.body.classList.remove("no-scroll");
} 



//submitting names:
submitNamesButton.addEventListener("click", submitNames);

function submitNames() {
    //reset playerPresentArray (in cause this is the second time the button gets clicked)
    playersPresentArray = [];

    //check what players are present and how many
    playersPresentCounter = 0;
    for (let i = 0; i < nameInputsArray.length; i++) {
        if (nameInputsArray[i].value == "") { //if nameInput empty (no player present)
            playersPresentArray.push(false);
        } else { //if nameInput was not empty (player present)
            playersPresentArray.push(true);
            playersPresentCounter++
        } //if-else nameInput empty
    } //for all nameInputs

    //check if at least 2 players are present
    if (playersPresentCounter < 2) {
        document.getElementsByClassName("name-entry-explanation")[0].innerHTML = "This game can only be played with at least 2 players. Please try again.";
    } else { //if the amount of players is correct
        startGame();
    } //if-else enough players
} //submitNames



function startGame() {
    //disable buttons and change texts
    document.getElementsByClassName("name-entry-explanation")[0].innerHTML = "";
    for (let i = 0; i < nameInputsArray.length; i++) {
        nameInputsArray[i].disabled = true;
    }
    submitNamesButton.disabled = true;
    submitNamesButton.innerHTML = "Thank you";
    openSidebarButton.innerHTML = "open sidebar";
    document.getElementsByClassName("sidebar-second-heading")[0].innerHTML = "Round: 0";

    //delete unused player decks and change titles
    for (let i = 0; i < nameInputsArray.length; i++) {
        if (playersPresentArray[i] == false) { //if no player present
            const playerDiv = document.getElementsByClassName("player")[i];
            playerDiv.style.width = "0px";
            playerDiv.style.overflow = "hidden";
            playerDiv.style.position = "absolute";
        } else { //if player present
            document.getElementsByClassName("player-name")[i].innerHTML = nameInputsArray[i].value;
        } //if-else nameInput empty
    } //for all nameInputs

    //js cannot read the backgroundColor if it was assigned through css
    //so color all the cards in the default color
    for (let i = 0; i < playersPresentArray.length; i++) {
        switchColorOfAllCardsInDeck(i, false, cardBackInactive);
    } //for

    addEventListenersForAllCards();

    //set roundCounter to 0 so it starts with 1
    roundCounter = 0;

    startRound();
} //startGame

function startRound() {
    roundCounter++;
    document.getElementsByClassName("sidebar-second-heading")[0].innerHTML = `Round: ${roundCounter}`;
    
    addSumsToScores();

    resetAllPlayerDecks();
    
    fillUpTheDrawingPile();

    //pick a card from the drawing pile to put on the discard pile
    let numberForDiscardPile = findNumberForCardTurn();
    putCardOnDiscardPile(numberForDiscardPile);
    
    //reset certain variables
    initialTurns = true;
    finalTurns = false;
    playerWhoEndedFirst = false;
    for (let i = 0; i < playerMadeTheirLastMove.length; i++) {
        playerMadeTheirLastMove[i] = false;
    } //for
    for (let i = 0; i < cardAvailableArray.length; i++) {
        for(let j = 0; j < cardAvailableArray[i].length; j++) {
            cardAvailableArray[i][j] = true;
        } //for each cards in the deck
    } //for every div with class "player"

    //set whoseTurn to last player so the next round starts for the first player
    whoseTurn = playersPresentArray.length - 1;
    
    startTurn();
} //startRound

function startTurn() {
    //check if last player got a matching colomn
    checkForMatchingColomn(whoseTurn);

    //check if the last player made their last move
    checkIfAllCardsAreTurned(whoseTurn);

    //check if drawing pile is empty
    checkIfDrawingPileIsEmpty();

    //reset player that was playing last round to normal
    document.getElementsByClassName("player-name")[whoseTurn].style.color = playerNameTitleInactive;
    if (initialTurns) {switchColorOfAllCardsInDeck(whoseTurn, cardBackActive, cardBackInactive)}
 
    //reset moveInProgress
    if (initialTurns) {moveInProgress = "pickFirstCard"}
    else {moveInProgress = "chooseAction"}

    //switch turn to next present player
    whoseTurn = findPlayerForNextTurn();
    //if the player turned all their cards around already
    if (playerMadeTheirLastMove[whoseTurn] == true) {
        //we are in the final rounds, so do nothing from the usual round
        moveInProgress = "";

        //if this is the player that ended first
        if (playerWhoEndedFirst === false){ 
            playerWhoEndedFirst = whoseTurn;
            //start final turns
            finalTurns = true;
        } 
        
        //if the player who ended first is at turn again (after final turns are done)
        else if (playerWhoEndedFirst == whoseTurn){ 
            setTimeout(startRound, 5000);
            return;
        } //if-else

        //give turn to the next player
        startTurn();
    } //if playerMadeTheirLastMove
    document.getElementsByClassName("player-name")[whoseTurn].style.color = playerNameTitleActive;
    if (initialTurns || finalTurns) {switchColorOfAllCardsInDeck(whoseTurn, cardBackInactive, cardBackActive)}
    else {drawingPileDiv.style.backgroundColor = cardBackActive}

    //reset allowedToTurnCards
    allowedToTurnCards = true;

    //--- save important variables
} //startTurn





function findPlayerForNextTurn() { //look for the next present player and return the value for whoseTurn
    //look for a present player after the one who is currently playing
    for (let i = whoseTurn + 1; i < playersPresentArray.length; i++) {
        if (playersPresentArray[i] == true) {
            return i;
        } //if player is present
    } //for
 
    //look for a present player from the beginning to the one who is currently playing
    for (let i = 0; i < whoseTurn; i++) {
        if (playersPresentArray[i] == true) {
            return i;
        } //if player is present
    } //for
} //findPlayerForNextTurn

function switchColorOfAllCardsInDeck(deckIndex, initialColor, newColor) { 
    //switches the color of all card in the deck, that currently have a certain color
    for (let i = 0; i < cardsOfAllDecks[deckIndex].length; i++) {
        if (cardsOfAllDecks[deckIndex][i].style.backgroundColor == initialColor) {
            cardsOfAllDecks[deckIndex][i].style.backgroundColor = newColor;
        } //if
    } //for all cards in deck
} //switchColorOfAllCardsInDeck

function addEventListenersForAllCards() {
    //addEventListeners for cards in decks
    for (let i = 0; i < cardsOfAllDecks.length; i++) {
        for (let j = 0; j < cardsOfAllDecks[i].length; j++) {
            //when the user clicks on the cards, it clicks on the parent element
            //so add an eventlistener to the parent and from there, select the child
            cardsOfAllDecks[i][j].parentElement.addEventListener("click", (event) => {
                let cardDiv = event.target.children[0];
                //only react if the card belongs to the player currently playing and the card is available
                if (cardDiv.parentElement.parentElement.parentElement == document.getElementsByClassName("deck")[whoseTurn] && cardAvailableArray[i][j]) {
                    //if we're in initial turns and if the card hasnt been turned yet
                    if (initialTurns && cardDiv.style.backgroundColor == cardBackActive) { 
                        if (allowedToTurnCards) {
                            turnCard(cardDiv);
                            if (moveInProgress == "pickFirstCard") {
                                moveInProgress = "pickSecondCard";
                            } else if (moveInProgress == "pickSecondCard") {
                                allowedToTurnCards = false;
                                if (whoseTurn > findPlayerForNextTurn()) {
                                    initialTurns = false;
                                    setTimeout(startTurnAlternative, 2000);

                                    //this function starts the next Turn for when the initial turns end
                                    function startTurnAlternative() {
                                        //reset player that was playing last round to normal
                                        document.getElementsByClassName("player-name")[whoseTurn].style.color = playerNameTitleInactive;
                                        switchColorOfAllCardsInDeck(whoseTurn, cardBackActive, cardBackInactive);

                                        //the player with the highest sum is at turn next (if two people have the same sum, the first person with that sum begins)
                                        let highestSumAndPosition = [-5, null] //start with an unachievably low number, so the first sum is definitely higher
                                        for (let i = 0; i < playersPresentArray.length; i++) { //go through all the decks
                                            if (getSumOfAllCardsInDeck(i) > highestSumAndPosition[0]) { //if the new decks sum is higher then the last highest sum found
                                                highestSumAndPosition[0] = getSumOfAllCardsInDeck(i); //replace the sum
                                                highestSumAndPosition[1] = i; //save the decks position
                                            } //if new sum is higher
                                        } //for all decks
                                        whoseTurn = highestSumAndPosition[1];
                    
                                        document.getElementsByClassName("player-name")[whoseTurn].style.color = playerNameTitleActive;
                                        drawingPileDiv.style.backgroundColor = cardBackActive

                                        //reset moveInProgress
                                        moveInProgress = "chooseAction";
                    
                                        //reset allowedToTurnCards
                                        allowedToTurnCards = true;

                                        //--- save important variables
                                    } //startTurnAlternative
                                } else {
                                    setTimeout(startTurn, 2000);
                                } //if-else last player is at turn
                            } //if-else moveInProgress
                        } //if allowedToTurnCards
                    } //if initial turns

                    //if player is in final turns
                    if (finalTurns && cardDiv.style.backgroundColor == cardBackActive && allowedToTurnCards) {
                        allowedToTurnCards = false; //dont turn more cards until it checked if all cards are already turned
                        turnCard(cardDiv);
                    } //if final turns

                    //if player is choosing this card as a spot for a drawn card
                    else if (moveInProgress == "chooseSpotForDrawnCard") {
                        moveInProgress = ""; //dont do anything untill the next turn
                        if (cardDiv.style.backgroundColor == cardBackActive) { //if the card has not been turned yet
                            switchColorOfAllCardsInDeck(whoseTurn, cardBackActive, cardBackInactive);
                            turnCard(cardDiv);
                            //() => myFunction() stops the function from being executed immediately if its an argument of a different function
                            setTimeout(() => swapCards(showDrawnCardDiv, cardDiv), 2500);
                        } else { //if the card has already been turned
                            switchColorOfAllCardsInDeck(whoseTurn, cardBackActive, cardBackInactive)
                            swapCards(showDrawnCardDiv, cardDiv);
                        } //if-else card has been turned yet
                    } //if moveInProgress

                    //if player is choosing this card as a spot for a discarded card
                    else if (moveInProgress == "chooseSpotForDiscardedCard") {
                        moveInProgress = ""; //dont do anything untill the next turn
                        if (cardDiv.style.backgroundColor == cardBackActive) { //if the card has not been turned yet
                            switchColorOfAllCardsInDeck(whoseTurn, cardBackActive, cardBackInactive);
                            turnCard(cardDiv);
                            //() => myFunction() stops the function from being executed immediately if its an argument of a different function
                            setTimeout(() => swapCards(discardPileDiv, cardDiv), 2500);
                        } else { //if the card has already been turned
                            switchColorOfAllCardsInDeck(whoseTurn, cardBackActive, cardBackInactive)
                            swapCards(discardPileDiv, cardDiv);
                        } //if-else card has been turned yet
                    } //if moveInProgress

                    //if player is choosing a card to turn
                    else if (moveInProgress == "chooseCardToTurn" && cardDiv.style.backgroundColor == cardBackActive) {
                        moveInProgress = ""; //do nothing till next turn
                        turnCard(cardDiv);
                        setTimeout(() => switchColorOfAllCardsInDeck(whoseTurn, cardBackActive, cardBackInactive), 1000);
                        setTimeout(startTurn, 2500);
                    } //if moveInProgress
                } //if the card is active
            }); //EventListener for cards in decks
        } //second for
    } //first for

    
    //addEventListener for drawing pile
    drawingPileDiv.addEventListener("click", () => {
        if (moveInProgress == "chooseAction") {
            moveInProgress = ""; //do nothing for the time being
            drawingPileDiv.style.backgroundColor = cardBackInactive;
            turnCard(showDrawnCardDiv);
            setTimeout(afterCardWasDrawn, 1000);

            function afterCardWasDrawn() {
                showDrawnCardDiv.style.border = "solid black 3px";
                switchColorOfAllCardsInDeck(whoseTurn, cardBackInactive, cardBackActive);
                moveInProgress = "chooseSpotForDrawnCard";
                checkIfDrawingPileIsEmpty();
            } //afterCardWasDrawn
        } //if moveInProgress
    }); //EventListener for drawing pile


    //addEventlistener for discard pile
    discardPileDiv.addEventListener("click", () => {
        if (moveInProgress == "chooseAction") {
            moveInProgress = "chooseSpotForDiscardedCard";
            drawingPileDiv.style.backgroundColor = cardBackInactive;
            discardPileDiv.style.border = "solid black 3px";
            switchColorOfAllCardsInDeck(whoseTurn, cardBackInactive, cardBackActive);
        } //if mIP == chooseAction

        else if (moveInProgress == "chooseSpotForDiscardedCard") {
            moveInProgress = "chooseAction";
            drawingPileDiv.style.backgroundColor = cardBackActive;
            discardPileDiv.style.border = "none";
            switchColorOfAllCardsInDeck(whoseTurn, cardBackActive, cardBackInactive);
        } //if mIP == chooseSpotForDiscardedCard

        else if (moveInProgress == "chooseSpotForDrawnCard") {
            moveInProgress = ""; //do nothing in the meantime
            putCardOnDiscardPile(showDrawnCardDiv.innerHTML);

            //remove card from showDrawnCard pile
            showDrawnCardDiv.style.border = "none";
            showDrawnCardDiv.innerHTML = "";
            showDrawnCardDiv.style.backgroundColor = showDrawnCardDefaultColor;

            //prepare for the player to turn a card
            switchColorOfAllCardsInDeck(whoseTurn, cardBackInactive, cardBackActive);
            moveInProgress = "chooseCardToTurn";
        } //if mIP == chooseSpotForDrawnCard
    }); //EventListener for discard pile
} //addEventListenersForAllCards

function turnCard(card) {
    let number = findNumberForCardTurn();
    
    //make the card thin (makes it look like its being turned)
    card.style.width = "10%";
    //it needs to wait for a few seconds
    setTimeout(showTheOtherSide, 1000);

    function showTheOtherSide() {
        //change the color, depending on the type
        card.style.backgroundColor = findColorForNumber(number);

        //write down the number
        card.innerHTML = `${number}`
        //expand the card
        card.style.width = "100%";

        //if final turns and all cards are turned
        if (finalTurns && checkIfAllCardsAreTurned(whoseTurn)) {
            startTurn();
        } else {
            allowedToTurnCards = true;
        }
    } //showTheOtherSide
} //turnCard

function findNumberForCardTurn() {
    //count how many cards are in the drawing pile
    let cardsInDrawingPileCounter = 0;
    for (let i = 0; i < cardsInDrawingPile.length; i++) {
        cardsInDrawingPileCounter += cardsInDrawingPile[i];
    } //for

    //choose a random number that chooses one of all the cards in the drawing pile
    let randomNumber = Math.floor(Math.random() * cardsInDrawingPileCounter + 1) //range from 1 to amountOfCardsInDrawingPile
    
    //find the position in cardsInDrawingPile that the type of card belonging to the random number would have
    let positionInArray = null;
    for (let i = 0; i < cardsInDrawingPile.length; i++) { //go through all positions in cardsInDrawingPile
        if (randomNumber > cardsInDrawingPile[i]) { //if the random number is larger than the amount of cards in this position
            randomNumber -= cardsInDrawingPile[i]; //subtract the amount of cards from the randomNumber and keep looking
        } else { //if the randomNumber ends with this position (randomNumber belongs to this position)
            if (positionInArray == null) { //if positionInArray hasn't been found yet (because the for keeps going even after you found the position)
                positionInArray = i; //set positionInArray to the position you are currently in
            } //if
        } //if-else
    } //for

    //remove the picked card from the drawing pile
    cardsInDrawingPile[positionInArray]--;

    //return the number belonging to this array-position
    return (positionInArray - 2);
} //findNumberForCardTurn

function swapCards(cardFromPile, cardFromDeck) {
    //save the number from the card in deck
    let numberFromDeck = cardFromDeck.innerHTML;

    //put the card from the pile into the deck
    cardFromDeck.innerHTML = cardFromPile.innerHTML;
    cardFromDeck.style.backgroundColor = findColorForNumber(cardFromDeck.innerHTML);

    //remove card from pile
    if (cardFromPile == showDrawnCardDiv) {cardFromPile.style.backgroundColor = showDrawnCardDefaultColor}
    else if (cardFromPile = discardPileDiv) {cardsInDiscardPile[+cardFromPile.innerHTML+2]--}
    cardFromPile.innerHTML = "";
    cardFromPile.style.border = "none";

    //discard pile from deck
    putCardOnDiscardPile(numberFromDeck);

    startTurn();
} //swapCards

function getSumOfAllCardsInDeck(deckIndex) {
	let sumCounter = 0;
	for (let i = 0; i < cardsOfAllDecks[deckIndex].length; i++) {
		sumCounter += +cardsOfAllDecks[deckIndex][i].innerHTML;
	} //for all cards in this deck
	return sumCounter;
} //getSumOfAllCardsInDeck

function putCardOnDiscardPile(number) {
	//change the color, depending on the type
    discardPileDiv.style.backgroundColor = findColorForNumber(number);
    
    //write down the number
    discardPileDiv.innerHTML = `${number}`;

    //add the card to the discard-pile-array
    cardsInDiscardPile[+number+2] += 1;
} //putCardOnDiscardPile

function findColorForNumber(number) { //returns the color that a div must display depending on its number
    if (number < 0) {return cardFrontDarkBlue}
    else if (number == 0) {return cardFrontLightBlue}
    else if (number >= 1 && number <= 4) {return cardFrontGreen}
    else if (number >= 5 && number <= 8) {return cardFrontYellow}
    else if (number > 8) {return cardFrontRed}
} //findColorForNumber

function checkForMatchingColomn(player) { //check if all three cards in one of the colomns match and if yes, disable them
    let colomnArray = document.getElementsByClassName("deck")[player].children;
    for (let i = 0; i < colomnArray.length; i++){
        //if all cards in the colomn are the same and not empty
        if (colomnArray[i].children[0].children[0].innerHTML !== ""
            && colomnArray[i].children[0].children[0].innerHTML == colomnArray[i].children[1].children[0].innerHTML
            && colomnArray[i].children[1].children[0].innerHTML == colomnArray[i].children[2].children[0].innerHTML
        ) { 
            //put the three cards on the discard pile
            let number = colomnArray[i].children[0].children[0].innerHTML;
            discardPileDiv.style.backgroundColor = findColorForNumber(number);
            discardPileDiv.innerHTML = `${number}`;
            cardsInDiscardPile[+number+2] += 3;

            //make the cards disappear
            colomnArray[i].children[0].children[0].innerHTML = "";
            colomnArray[i].children[1].children[0].innerHTML = "";
            colomnArray[i].children[2].children[0].innerHTML = "";
            colomnArray[i].style.position = "absolute";
            colomnArray[i].style.overflow = "hidden";
            colomnArray[i].style.width = "0%";
            colomnArray[i].style.height = "0%";

            //disable them
            cardAvailableArray[player][3*i+0] = false;
            cardAvailableArray[player][3*i+1] = false;
            cardAvailableArray[player][3*i+2] = false;
        } //if cards are the same
    } //for all the colomns
} //checkForMatchingColomn

function checkIfAllCardsAreTurned(player) {
    //check if all cards are turned
    let allCardsAreTurned = true;
    for (let i = 0; i < cardsOfAllDecks[player].length; i++){
        if (cardsOfAllDecks[player][i].style.backgroundColor == cardBackInactive 
            || cardsOfAllDecks[player][i].style.backgroundColor == cardBackActive){
            allCardsAreTurned = false;
        } //if a card has not been turned
    } //for all cards in the deck

    //if all of them are turned
    if (allCardsAreTurned) {
        playerMadeTheirLastMove[player] = true;
        return true;
    } //if allCardsAreTurned
    return false;
} //checkIfAllCardsAreTurned

function addSumsToScores() {
    let scoreDivs = document.getElementsByClassName("score");
    for (let i = 0; i < playersPresentArray.length; i++) {
        scoreDivs[i].innerHTML = +scoreDivs[i].innerHTML + getSumOfAllCardsInDeck(i);
    } //for all players

    //check if the ending player had the lowest sum
    let lowestSumAndPosition = [200, null] //start with an unachievably high number, so the first sum is definitely lower
    for (let i = 0; i < playersPresentArray.length; i++) { //go through all the decks
        if (playersPresentArray[i] && getSumOfAllCardsInDeck(i) < lowestSumAndPosition[0]) { //if the new decks sum is lower then the last lowest sum found
            lowestSumAndPosition[0] = getSumOfAllCardsInDeck(i); //replace the sum
            lowestSumAndPosition[1] = i; //save the decks position
        } //if new sum is higher
    } //for all decks
    if (playerWhoEndedFirst !== false && lowestSumAndPosition[1] !== playerWhoEndedFirst) {
        if (getSumOfAllCardsInDeck(playerWhoEndedFirst) !== lowestSumAndPosition[0]) {
            //add their sum to the score again
            scoreDivs[playerWhoEndedFirst].innerHTML = +scoreDivs[playerWhoEndedFirst].innerHTML + getSumOfAllCardsInDeck(playerWhoEndedFirst);
        } //if the player who ended doesnt share the lowest sum
    } //if the player who ended first does not have the lowest sum
} //addSumsToScores

function resetAllPlayerDecks() {
    //reset the colomn that have disappeared
    for (let i = 0; i < playersPresentArray.length; i++) {
        let colomnArray = document.getElementsByClassName("deck")[i].children
        for (let j = 0; j < colomnArray.length; j++) {
            colomnArray[j].style.position = "";
            colomnArray[j].style.width = "75px";
            colomnArray[j].style.height = "390px";
        } //for all colomns
    } //for all players

    //for all the cards in decks
    for (let i = 0; i < cardsOfAllDecks.length; i++) {
        for (let j = 0; j < cardsOfAllDecks[i].length; j++) {
            //add their number to the discard pile
            if (cardsOfAllDecks[i][j].innerHTML !== ""){ //if the card in not empty
                cardsInDiscardPile[+cardsOfAllDecks[i][j].innerHTML+2]++;
            } //if

            //reset them to normal
            cardsOfAllDecks[i][j].innerHTML = "";
            cardsOfAllDecks[i][j].style.backgroundColor = cardBackInactive;
        } //for all cards
    } //for all decks
} //resetAllPlayerDecks

function fillUpTheDrawingPile() {
    for (let i = 0; i < cardsInDrawingPile.length; i++) {
        cardsInDrawingPile[i] += cardsInDiscardPile[i];
        cardsInDiscardPile[i] = 0;
    } //for all card types
} //fillUpTheDrawingPile

function checkIfDrawingPileIsEmpty() {
    //check if it is empty
    let drawingPileEmpty = true;
    for (let i = 0; i < cardsInDrawingPile.length; i++) {
        if (cardsInDrawingPile[i] !== 0) {
            drawingPileEmpty = false;
        } //if there is a card of that type in the drawing pile
    } //for all card types

    if (drawingPileEmpty) {
        fillUpTheDrawingPile();

        //put the card on top of the discard pile back in the array
        putCardOnDiscardPile(discardPileDiv.innerHTML);
    } //if drawing pile is empty
} //checkIfDrawingPileIsEmpty
 