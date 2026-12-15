//game relevant variables
let playersPresentArray = [];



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
    //check what players are present and how many
    let playersPresentCounter = 0;
    for (let i = 0; i < nameInputsArray.length; i++) {
        if (nameInputsArray[i].value == "") { //if nameInput empty (no player present)
            playersPresentArray.push = false;
        } else { //if nameInput was not empty (player present)
            playersPresentArray.push = true;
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
        if (nameInputsArray[i].value == "") { //if nameInput empty (no player present)
            const playerDiv = document.getElementsByClassName("player")[i];
            playerDiv.style.width = "0px";
            playerDiv.style.overflow = "hidden";
            playerDiv.style.position = "absolute";
        } else { //if nameInput was not empty (player present)
            document.getElementsByClassName("player-name")[i].innerHTML = nameInputsArray[i].value;
        } //if-else nameInput empty
    } //for all nameInputs

    startRound();
} //startGame

function startRound() {

} //startRound
