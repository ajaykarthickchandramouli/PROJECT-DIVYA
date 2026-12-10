let progressBar = document.querySelector(".progress-bar");
let loadMessage = document.getElementById("loadMessage");
let loader = document.getElementById("loader");
let continueButton = document.getElementById("continueButton");
continueButton.style.display = "none";
let progress = 0;
let interval = setInterval(() =>{
    progress++;
    progressBar.style.width = `${progress}%`;
    if(progress == 100){
        clearInterval(interval);
        loadMessage.innerText = "ARCHIVES READY";
        setTimeout(() => {
            continueButton.style.display = "flex";    
        }, 1000);
    }
}, 50);
continueButton.addEventListener("click", openIntroWindow);
function openIntroWindow(){
    window.location.href = "intro.html";
}