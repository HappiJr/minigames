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