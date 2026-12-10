playerName = sessionStorage.getItem("playerName");
let revelationText = document.getElementById("revelationText");
let ramanujaImage = document.getElementById("ramanujaImage");
let downloadButton = document.getElementById("downloadImage");
let successWelcome = document.getElementById("successWelcome");
let downloadCertificate = document.getElementById("downloadCertificate");
let certificateName = document.getElementById("certificateName");
let certificateButton = document.getElementById("downloadCertificate");
let completionDate = new Date();
let certificateDate = document.getElementById("certificateDate");
revelationText.innerText = "After ten sealed chambers and a series of trials, the lost image has finally been recovered. The archives of PROJECT DIVYA are restored. The legacy of Bhagavad Ramanuja endures.";
downloadButton.addEventListener("click", download);
function download(){
    let link = document.createElement("a");
    link.href = ramanujaImage.src;
    link.download = "Bhagavad-Ramanuja.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
successWelcome.innerText = `INVESTIGATOR ${playerName} - MISSION ACCOMPLISHED!`;
certificateName.innerText = playerName;
certificateDate.innerText = completionDate.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
certificateButton.addEventListener("click", function(){
    window.print();
});