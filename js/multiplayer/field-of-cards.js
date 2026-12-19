//colors:
const playerNameTitleInactive = "black";
const playerNameTitleActive = "rgb(63, 143, 73)";
const cardBackInactive = "rgb(207, 232, 253)";
const cardBackActive = "rgb(198, 245, 204)";


//game relevant variables:
let playersPresentArray = []; //array fillled with booleans that show whether the corresponding player is present or not
let cardsofAllDecks = []; //two dimensional array that stores all the card divs for each deck
let whoseTurn = 0; //saves the number of the player whose currently playing

//fill cardsOfAllDecks
//this div is two dimensional (first dimension is for each deck, second dimension is for each card)
for (let i = 0; i < document.getElementsByClassName("player").length; i++) {
    cardsofAllDecks.push([]);
    for(let j = 0; j < 12; j++) {
        cardsofAllDecks[i].push(document.getElementsByClassName("card")[12*i+j])
    } //for each cards in the deck
} //for every div with class "player"




//opening and closing sidebar:
const sidebarDiv = document.getElementsByClassName("sidebar")[0];
const openSidebarButton = document.getElementsByClassName("open-sidebar")[0];
const closeSidebarDiv = document.getElementsByClassName("edge")[0];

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
const submitNamesButton = document.getElementsByClassName("submit-names")[0];
const nameInputsArray = document.getElementsByClassName("name-input");

submitNamesButton.addEventListener("click", submitNames);

function submitNames() {
    //reset playerPresentArray (in cause this is the second time the button gets clicked)
    playersPresentArray = [];

    //check what players are present and how many
    let playersPresentCounter = 0;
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

    //set whoseTurn to last player so the next round starts for the first player
    whoseTurn = playersPresentArray.length - 1;

    startRound();
} //startGame

function startRound() {
    startTurn();
} //startRound

function startTurn() {
    //reset player that was playing last round to normal
    document.getElementsByClassName("player-name")[whoseTurn].style.color = playerNameTitleInactive;
    switchColorOfAllCardsInDeck(whoseTurn, cardBackInactive);
 
    //switch turn to next present player
    whoseTurn = findPlayerForNextTurn();
    document.getElementsByClassName("player-name")[whoseTurn].style.color = playerNameTitleActive;
    switchColorOfAllCardsInDeck(whoseTurn, cardBackActive);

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

function switchColorOfAllCardsInDeck(deckIndex, color) {
    for (let i = 0; i < cardsofAllDecks[deckIndex].length; i++) {
        cardsofAllDecks[deckIndex][i].style.backgroundColor = color;
    } //for all cards in deck
} //switchColorOfAllCardsInDeck
