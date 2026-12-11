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
    document.getElementsByClassName("name-entry-explanation")[0].innerHTML = "";
    for (let i = 0; i < nameInputsArray.length; i++) {
        nameInputsArray[i].disabled = true;
    }
    submitNamesButton.disabled = true;
    submitNamesButton.innerHTML = "Thank you";
    openSidebarButton.innerHTML = "open sidebar";
}