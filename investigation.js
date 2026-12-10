let playerNameInput = document.getElementById("playerName");
let identifyButton = document.getElementById("identifyButton");
let anonymousNote = document.getElementById("anonymousNote");
let transitionLoader = document.getElementById("transitionLoader");
let progressBar = document.querySelector(".progress-bar");
let caseContent = document.querySelector(".case-content");
identifyButton.addEventListener("click", readName);
let playerName = "";
let progress = 0;
function readName(){
    if(playerNameInput.value.trim() != ""){
        playerName = playerNameInput.value.trim();
        anonymousNote.innerText = `Investigator Registered: ${playerName}`;
        anonymousNote.style.fontSize = "20px";
    }
    else{
        playerName = "Anonymous";
        anonymousNote.innerText = "Investigator Registered: Anonymous";
        anonymousNote.style.fontSize = "20px";
    }
    playerNameInput.disabled = true;
    identifyButton.disabled = true;
    transitionLoader.style.display = "flex";

    let interval = setInterval(() =>{
        progress++;
        progressBar.style.width = `${progress}%`;
        if(progress === 100){
            clearInterval(interval);
            sessionStorage.setItem("playerName", playerName);
            window.location.href = "mission.html";
        }
    }, 50);
}