let playerName = sessionStorage.getItem("playerName");
let welcomeMessage = document.getElementById("welcomeMessage");
welcomeMessage.innerText = `WELCOME, ${playerName}. YOUR INVESTIGATION BEGINS NOW.`;
let answerInput = document.getElementById("answer001");
let unlockButton = document.getElementById("unlock001");
let enigmaHeading = document.getElementById("enigmaHeading");
let enigmaText = document.getElementById("enigmaText");
let doorHeading = document.getElementById("doorHeading");
let doorDescription = document.getElementById("doorDescription");
let attempt = document.getElementById("attempt");
let answer = "";
let currentDoor = 1;
let skippedDoors = 0;
let checkingSkippedDoors = false;
let attempts = {
    1:0,
    2:0,
    3:0,
    4:0,
    5:0,
    6:0,
    7:0,
    8:0,
    9:0,
    10:0
};
let doorStatus = {
    1:"Active",
    2:"locked",
    3:"locked",
    4:"locked",
    5:"locked",
    6:"locked",
    7:"locked",
    8:"locked",
    9:"locked",
    10:"locked"
};
let answerMessage = document.getElementById("answerMessage");
unlockButton.addEventListener("click", checkAnswer);
function checkAnswer() {
    answer = Number(answerInput.value);
    if(currentDoor == 1){
        if(checkingSkippedDoors != true){
            doorStatus[currentDoor] = "Active";
        }
        if(unlockButton.innerText === "RETRY"){
            answerInput.value = "";
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "UNLOCK SEAL";
            return;
        }
        if(checkingSkippedDoors === true && unlockButton.innerText === "PROCEED TO DOOR 001"){
            doorHeading.innerText = "DOOR001 - THE FIRST SEAL";
            doorDescription.innerText = "The first seal stands between you and the next chamber. Solve the challenge to unlock the passage. Ten sealed doors stand between you and the truth.";
            enigmaHeading.innerText = "THE FIRST ENIGMA";
            enigmaText.innerText = "A seeker sought the path, but the answer came from above.\n A trusted intermediary carried the words, \n A divine exchange that shaped a great Acharya's course.\n\nFind the number of instructions conveyed in this encounter."
            answerInput.value = "";
            answerMessage.style.display = "none";
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "UNLOCK SEAL";
            attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
            return;

        }
        if(answer === 6){
            doorStatus[currentDoor] = "Completed";
            if(checkingSkippedDoors === true){
                skippedDoors--;
                checkSkipped();
                return;
            }
            answerMessage.style.display = "flex";
            answerMessage.innerText = "SEAL BROKEN. THE NEXT PASSAGE IS OPEN.";
            unlockButton.innerText = "PROCEED TO DOOR 002";
            currentDoor++;
        }
        else{
            if(checkingSkippedDoors === true){
                answerMessage.style.display = "flex";
                answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED.";
                answerInput.value = "";
                unlockButton.innerText = "UNLOCK SEAL";
                unlockButton.style.fontSize = "13px";
                return;
            }
            answerMessage.style.display = "flex";
            answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED.";
            unlockButton.innerText = "RETRY";
            unlockButton.style.fontSize = "30px"
            attempts[currentDoor]++;
            attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
            if(unlockButton.innerText === "RETRY"){
                answerInput.value = "";
            }
            if(attempts[currentDoor] >= 3){
                skippedDoors++;
                doorStatus[currentDoor] = "Skipped";
                currentDoor++;
                unlockButton.style.fontSize = "13px";
                unlockButton.innerText = "SKIP TO DOOR 002";
            }
            return;
        }
    }
    else if(currentDoor == 2){
        if(unlockButton.innerText === "PROCEED TO DOOR 002" || unlockButton.innerText === "SKIP TO DOOR 002"){
            if(checkingSkippedDoors != true){
                doorStatus[currentDoor] = "Active"; 
            } 
            attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
            enigmaHeading.innerText = "THE SECOND ENIGMA";
            doorHeading.innerText = "DOOR002 - THE SECOND SEAL";  
            doorDescription.innerText = "The second seal guards the passage beyond the first chamber. A new challenge awaits those who have crossed the first threshold.";   
            answerInput.value = "";  
            answerMessage.style.display = "none";  
            unlockButton.innerText = "UNLOCK SEAL";     
            unlockButton.style.fontSize = "13px";     
            enigmaText.innerText = "An ancient inquiry into the nature of the Supreme,\nIts aphorisms interpreted by an illustrious Acharya.\n\n Through Sri Bhashyam, Bhagavad Ramanuja\nrevealed the meaning of this sacred work.\n\nHow many aphorisms form its foundation?"; 
            return;
        }
        if(unlockButton.innerText === "RETRY"){
            answerInput.value = "";
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "UNLOCK SEAL";
            return;
        }
        if(answer === 545){
            doorStatus[currentDoor] = "Completed";
            if(checkingSkippedDoors === true){
                skippedDoors--;
                checkSkipped();
                return;
            }
            answerMessage.style.display = "flex";
            answerMessage.innerText = "SEAL BROKEN. THE NEXT PASSAGE IS OPEN.";
            unlockButton.innerText = "PROCEED TO DOOR 003"
            currentDoor++;
        }
        else{
            if(checkingSkippedDoors === true){
                answerMessage.style.display = "flex";
                answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED.";
                answerInput.value = "";
                unlockButton.innerText = "UNLOCK SEAL";
                unlockButton.style.fontSize = "13px";
                return;
            }
            answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED";
            attempts[currentDoor]++;
            attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
            answerMessage.style.display = "flex";
            unlockButton.innerText = "RETRY";
            unlockButton.style.fontSize = "30px";
            if(attempts[currentDoor] >= 3){
                skippedDoors++;
                doorStatus[currentDoor] = "Skipped";
                currentDoor++;
                unlockButton.style.fontSize = "13px";
                unlockButton.innerText = "SKIP TO DOOR 003";
                return;
            }
        }
    }
    else if(currentDoor == 3){
        if(unlockButton.innerText === "PROCEED TO DOOR 003" || unlockButton.innerText === "SKIP TO DOOR 003"){
        if(checkingSkippedDoors != true){
            doorStatus[currentDoor] = "Active";
        }
        attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
        doorHeading.innerText = "DOOR003 - THE THIRD SEAL";
        enigmaHeading.innerText = "THE THIRD ENIGMA";
        doorDescription.innerText = "The third seal guards a legacy of devotion. Beyond it lies the voice of those whose verses immortalised the glory of Narayana.";
        answerInput.value = "";
        answerMessage.style.display = "none";
        unlockButton.innerText = "UNLOCK SEAL";
        unlockButton.style.fontSize = "13px";
        enigmaText.innerText = "A company of poet-saints sang in praise of the Supreme,\nTheir devotion flowing through Tamil verses.\n\nTheir hymns became a treasure for generations,\nPreserving the glory of Sriman Narayana.";
        return;
        }
        if(unlockButton.innerText === "RETRY"){
            answerInput.value = "";
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "UNLOCK SEAL";
            return;
        }
        if(answer === 12){
            doorStatus[currentDoor] = "Completed";
            if(checkingSkippedDoors === true){
                skippedDoors--;
                checkSkipped();
                return;
            }
            answerMessage.style.display = "flex";
            answerMessage.innerText = "SEAL BROKEN. THE NEXT PASSAGE IS OPEN.";
            unlockButton.innerText = "PROCEED TO DOOR 004";
            currentDoor++;            
        }
        else{
            if(checkingSkippedDoors === true){
                answerMessage.style.display = "flex";
                answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED.";
                answerInput.value = "";
                unlockButton.innerText = "UNLOCK SEAL";
                unlockButton.style.fontSize = "13px";
                return;
            }
            attempts[currentDoor]++;
            attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
            answerMessage.style.display = "flex";
            answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED";
            unlockButton.innerText = "RETRY";
            unlockButton.style.fontSize = "30px";
            if(attempts[currentDoor] >= 3){
                skippedDoors++;
                doorStatus[currentDoor] = "Skipped";
                currentDoor++;
                unlockButton.style.fontSize = "13px";
                unlockButton.innerText = "SKIP TO DOOR 004";
            }
        }
    }
    else if(currentDoor == 4){
        if(unlockButton.innerText === "PROCEED TO DOOR 004" || unlockButton.innerText === "SKIP TO DOOR 004"){
            attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
            if(checkingSkippedDoors != true){
                doorStatus[currentDoor] = "Active";
            }
            doorHeading.innerText = "DOOR004 - THE FOURTH SEAL";
            enigmaHeading.innerText = "THE FOURTH ENIGMA";
            doorDescription.innerText = "The fourth seal guards a number shared by two sacred teachings. Discover the connection, solve the enigma, and the next chamber shall open.";
            enigmaText.innerText = "A sacred dialogue, divided into chapters,\nIts wisdom illuminated by an illustrious Acharya.\n\nA lineage of preceptors preserves another count,\nA number shared by both traditions.\n\nWhat is this number?";
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "UNLOCK SEAL";
            answerInput.value = "";
            answerMessage.style.display = "none";
            return;
        }
        if(unlockButton.innerText === "RETRY"){
            answerInput.value = "";
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "UNLOCK SEAL";
            return;
        }
        if(answer === 18){
            doorStatus[currentDoor] = "Completed";
            if(checkingSkippedDoors === true){
                skippedDoors--;
                checkSkipped();
                return;
            }
            answerMessage.style.display = "flex";
            answerMessage.innerText = "SEAL BROKEN. THE DOOR IS OPEN.";
            unlockButton.innerText = "PROCEED TO DOOR 005";
            currentDoor++;
        }
        else{
            if(checkingSkippedDoors === true){
                answerMessage.style.display = "flex";
                answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED.";
                answerInput.value = "";
                unlockButton.innerText = "UNLOCK SEAL";
                unlockButton.style.fontSize = "13px";
                return;
            }
            attempts[currentDoor]++;
            attempt.innerText = `Attempts: ${attempts[currentDoor]}`;
            answerMessage.style.display = "flex";
            answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED";
            unlockButton.style.fontSize = "30px";
            unlockButton.innerText = "RETRY";
            if(attempts[currentDoor] >= 3){
                skippedDoors++;
                doorStatus[currentDoor] = "Skipped";
                currentDoor++;
                unlockButton.style.fontSize = "13px";
                unlockButton.innerText = "SKIP TO DOOR 005";
            }
        }
    }
    else if(currentDoor == 5){
        if(unlockButton.innerText === "PROCEED TO DOOR 005" || unlockButton.innerText === "SKIP TO DOOR 005"){
            if(checkingSkippedDoors != true){
                doorStatus[currentDoor] = "Active";
            }
            attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
            doorHeading.innerText = "DOOR005 - THE FIFTH SEAL";
            doorDescription.innerText = "The fifth seal concerns an initiation that marks a disciple's entry into the sacred tradition of the Acharyas.";
            enigmaHeading.innerText = "THE FIFTH ENIGMA";
            enigmaText.innerText = "An Acharya bestows what binds a disciple to the Sampradaya.\nThe body, the name, the sacred words and worship\nall bear witness to this ancient initiation.\n\nHow many distinct Samskaras constitute this initiation?";
            answer = "";
            answerInput.value = "";
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "UNLOCK SEAL";
            answerMessage.style.display = "none";
            return;
        }
        if(unlockButton.innerText === "RETRY"){
            answerInput.value = "";
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "UNLOCK SEAL";
            return;   
        }
        if(answer === 5){
            doorStatus[currentDoor] = "Completed";
            if(checkingSkippedDoors === true){
                skippedDoors--;
                checkSkipped();
                return;
            }
            unlockButton.innerText = "PROCEED TO DOOR 006";
            answerMessage.style.display = "flex";
            answerMessage.innerText = "SEAL BROKEN. THE DOOR IS OPEN.";
            currentDoor++;
        }
        else{
            if(checkingSkippedDoors === true){
                answerMessage.style.display = "flex";
                answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED.";
                answerInput.value = "";
                unlockButton.innerText = "UNLOCK SEAL";
                unlockButton.style.fontSize = "13px";
                return;
            }
            attempts[currentDoor]++;
            attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
            answerMessage.style.display = "flex";
            answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED";
            unlockButton.style.fontSize = "30px";
            unlockButton.innerText = "RETRY";
            if(attempts[currentDoor] >= 3){
                skippedDoors++;
                doorStatus[currentDoor] = "Skipped";
                currentDoor++;
                unlockButton.style.fontSize = "13px";
                unlockButton.innerText = "SKIP TO DOOR 006";
            }
        }
    }
    else if(currentDoor == 6){
        if(unlockButton.innerText === "PROCEED TO DOOR 006" || unlockButton.innerText === "SKIP TO DOOR 006"){
            if(checkingSkippedDoors != true){
                doorStatus[currentDoor] = "Active";
            }
            attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
            doorHeading.innerText = "DOOR006 - THE SIXTH SEAL";
            doorDescription.innerText = "The sixth seal leads to the ancient Vedic glory of a sacred abode, where the Lord resides amidst a celestial mountain range.";
            enigmaHeading.innerText = "THE SIXTH ENIGMA";
            enigmaText.innerText = "An ancient hymn speaks of a sacred mountain,\nA divine abode praised in the oldest of revelations.\n\nIts Lord is hailed by pilgrims across the ages,\nAnd the mountain bears a name that reveals its nature.\n\nHow many distinct peaks form this sacred abode?";
            answer = "";
            answerInput.value = "";
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "UNLOCK SEAL";
            answerMessage.style.display = "none";
            return;
        }
        if(unlockButton.innerText === "RETRY"){
            answerInput.value = "";
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "UNLOCK SEAL";
            return;
        }
        if(answer === 7){
            doorStatus[currentDoor] = "Completed";
            if(checkingSkippedDoors === true){
                skippedDoors--;
                checkSkipped();
                return;
            }
            unlockButton.innerText = "PROCEED TO DOOR 007";
            answerMessage.style.display = "flex";
            answerMessage.innerText = "SEAL BROKEN. THE DOOR IS OPEN.";
            currentDoor++;
        }
        else{
            if(checkingSkippedDoors === true){
                answerMessage.style.display = "flex";
                answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED.";
                answerInput.value = "";
                unlockButton.innerText = "UNLOCK SEAL";
                unlockButton.style.fontSize = "13px";
                return;
            }
            attempts[currentDoor]++;
            attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
            answerMessage.style.display = "flex";
            answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED.";
            unlockButton.style.fontSize = "30px";
            unlockButton.innerText = "RETRY";
            if(attempts[currentDoor] >= 3){
                skippedDoors++;
                doorStatus[currentDoor] = "Skipped";
                currentDoor++;
                unlockButton.style.fontSize = "13px";
                unlockButton.innerText = "SKIP TO DOOR 007";
            }
        }
    }
    else if(currentDoor == 7){
        if(unlockButton.innerText === "PROCEED TO DOOR 007" || unlockButton.innerText === "SKIP TO DOOR 007"){
            if(checkingSkippedDoors != true){
                doorStatus[currentDoor] = "Active";
            }
            attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
            doorHeading.innerText = "DOOR007 - THE SEVENTH SEAL";
            doorDescription.innerText = "The seventh seal guards the story of an Acharya whose extraordinary devotion restored a treasure of Tamil revelation to the world.";
            enigmaHeading.innerText = "THE SEVENTH ENIGMA";
            enigmaText.innerText = "A lost ocean of hymns awaited its return,\nA seeker turned to a short garland of verses.\nThrough unwavering repetition, the hidden treasure was revealed.\nHow many recitations did the Acharya undertake?";
            answer = "";
            answerInput.value = "";
            answerMessage.style.display = "none";
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "UNLOCK SEAL";
            return;
        }
        if(unlockButton.innerText === "RETRY"){
            answerInput.value = "";
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "UNLOCK SEAL";
            return;
        }
        if(answer === 12000){
            doorStatus[currentDoor] = "Completed";
            if(checkingSkippedDoors === true){
                skippedDoors--;
                checkSkipped();
                return;
            }
            unlockButton.innerText = "PROCEED TO DOOR 008";
            answerMessage.style.display = "flex";
            answerMessage.innerText = "SEAL BROKEN. THE DOOR IS OPEN.";
            currentDoor++;
        }
        else{
            if(checkingSkippedDoors === true){
                answerMessage.style.display = "flex";
                answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED.";
                answerInput.value = "";
                unlockButton.innerText = "UNLOCK SEAL";
                unlockButton.style.fontSize = "13px";
                return;
            }
            attempts[currentDoor]++;
            attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
            answerInput.value = "";
            unlockButton.style.fontSize = "30px";
            unlockButton.innerText = "RETRY";
            answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED";
            if(attempts[currentDoor] >= 3){
                skippedDoors++;
                doorStatus[currentDoor] = "Skipped";
                currentDoor++;
                unlockButton.style.fontSize = "13px";
                unlockButton.innerText = "SKIP TO DOOR 008";
            }
        }
    }
    else if(currentDoor == 8){
        if(unlockButton.innerText == "PROCEED TO DOOR 008" || unlockButton.innerText === "SKIP TO DOOR 008"){
            if(checkingSkippedDoors != true){
                doorStatus[currentDoor] = "Active";
            }
            attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
            doorHeading.innerText = "DOOR008 - THE EIGHTH SEAL";
            doorDescription.innerText = "The eighth seal conceals a numerical secret hidden within an ancient Sanskrit system of encoding.";
            enigmaHeading.innerText = "THE EIGHTH ENIGMA";
            enigmaText.innerText = "An ancient system concealed numbers within letters,\nWhere sounds became symbols and words held values.\n\nSeek the Sanskrit name of the preceptor,\nLet its consonants reveal their hidden worth.\n\nCombine their values through multiplication,\nAnd discover the number that breaks this seal.";
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "UNLOCK SEAL";
            answer = "";
            answerInput.value = "";
            answerMessage.style.display = "none";
            return;
        }
        if(unlockButton.innerText == "RETRY"){
            answerInput.value = "";
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "UNLOCK SEAL";
            return;
        }
        if(answer === 6){
            console.log("Door 8 comparison:", answer, answer === 6, typeof answer);
            doorStatus[currentDoor] = "Completed";
            if(checkingSkippedDoors === true){
                skippedDoors--;
                checkSkipped();
                return;
            }
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "PROCEED TO DOOR 009";
            answerMessage.style.display = "flex";
            answerMessage.innerText = "SEAL BROKEN. THE DOOR IS OPEN.";
            currentDoor++;
        }
        else{
            if(checkingSkippedDoors === true){
                answerMessage.style.display = "flex";
                answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED.";
                answerInput.value = "";
                unlockButton.innerText = "UNLOCK SEAL";
                unlockButton.style.fontSize = "13px";
                return;
            }
            attempts[currentDoor]++;
            attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
            answerInput.value = "";
            unlockButton.style.fontSize = "30px";
            unlockButton.innerText = "RETRY";
            answerMessage.style.display = "flex";
            answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED.";
            if(attempts[currentDoor] >= 3){
                skippedDoors++;
                unlockButton.style.fontSize = "13px";
                unlockButton.innerText = "SKIP TO DOOR 009";
                doorStatus[currentDoor] = "Skipped";
                currentDoor++;
            }
        }
    }
    else if(currentDoor == 9){
        if(unlockButton.innerText == "PROCEED TO DOOR 009" || unlockButton.innerText === "SKIP TO DOOR 009"){
        if(checkingSkippedDoors != true){
            doorStatus[currentDoor] = "Active";
        }
        attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
        doorHeading.innerText = "DOOR009 - THE NINTH SEAL";
        doorDescription.innerText = "The ninth seal guards a teaching upheld in Sri Vaishnava Siddhanta, concerning the instruments through which the embodied self perceives and acts in the world.";
        enigmaHeading.innerText = "THE NINTH ENIGMA";
        enigmaText.innerText = "Within the Siddhanta upheld by the Acharyas,\nThe instruments of the self are counted.\n\nFive receive impressions from the world,\nFive carry out actions within it.\n\nYet one more completes this sacred count,\nServing as the mind among the senses.\n\nHow many Indriyas are recognised in this teaching?";
        answer = "";
        answerInput.value = "";
        unlockButton.style.fontSize = "13px";
        unlockButton.innerText = "UNLOCK SEAL";
        answerMessage.style.display = "none";
        return;
    }
    if(unlockButton.innerText === "RETRY"){
        answerInput.value = "";
        unlockButton.style.fontSize = "13px";
        unlockButton.innerText = "UNLOCK SEAL";
        return;
    }
    if(answer === 11){
        doorStatus[currentDoor] = "Completed";
        if(checkingSkippedDoors === true){
            skippedDoors--;
            checkSkipped();
            return;
        }
        unlockButton.style.fontSize = "13px";
        unlockButton.innerText = "PROCEED TO DOOR 010";
        answerMessage.style.display = "flex";
        answerMessage.innerText = "SEAL BROKEN. THE DOOR IS OPEN.";
        currentDoor++;
    }
    else{
        if(checkingSkippedDoors === true){
            answerMessage.style.display = "flex";
            answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED.";
            answerInput.value = "";
            unlockButton.innerText = "UNLOCK SEAL";
            unlockButton.style.fontSize = "13px";
            return;
        }
        attempts[currentDoor]++;
        attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
        answerInput.value = "";
        unlockButton.style.fontSize = "30px";
        unlockButton.innerText = "RETRY";
        answerMessage.style.display = "flex";
        answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED";
        if(attempts[currentDoor] >= 3){
            skippedDoors++;
            doorStatus[currentDoor] = "Skipped";
            currentDoor++;
            unlockButton.style.fontSize = "13px";
            unlockButton.innerText = "SKIP TO DOOR 010";
        }
        return;
    }
   }
   else if(currentDoor == 10){
    if(unlockButton.innerText == "PROCEED TO DOOR 010" || unlockButton.innerText === "SKIP TO DOOR 010"){
        if(checkingSkippedDoors != true){
            doorStatus[currentDoor] = "Active";
        }
        attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
        doorHeading.innerText = "DOOR010 - THE LAST SEAL";
        doorDescription.innerText = "The final seal guards the entrance to the lost archive. Its key lies within a sacred invocation, encoded through an ancient Sanskrit numerical system. Only those who decipher its hidden values shall reach the truth.";
        enigmaHeading.innerText = "THE TENTH ENIGMA";
        enigmaText.innerText = "श्रीमते रामानुजाय नमः\n A salutation to the Acharya conceals the final key.\n\nThree words form this sacred invocation,\nEach bearing numbers hidden within its sounds.\n\nLet the consonants reveal their values,\nAnd let the ancient system guide your calculation.\n\nDecode each word independently,\nRead the values in their prescribed order,\nThen combine the three results through addition.\n\nWhat number unlocks the final seal?";
        answer = "";
        answerInput.value = "";
        unlockButton.innerText = "UNLOCK SEAL";
        unlockButton.style.fontSize = "13px";
        answerMessage.style.display = "none";
        return;
    }
    if(unlockButton.innerText === "RETRY"){
        answerInput.value = "";
        unlockButton.style.fontSize = "13px";
        unlockButton.innerText = "UNLOCK SEAL";
        return;
    }
    if(answer === 18754){
        doorStatus[currentDoor] = "Completed";
        if(checkingSkippedDoors === true){
            skippedDoors--;
            checkSkipped();
            return;
        }
        unlockButton.style.fontSize = "13px";
        unlockButton.innerText = "RETRIEVE THE IMAGE";
        answerMessage.innerText = "LAST SEAL BROKEN! IMAGE ACCESSIBLE!";
        answerMessage.style.display = "flex";
        checkingSkippedDoors = true;
        checkSkipped();
        return;
    }
    else{
        if(checkingSkippedDoors === true){
            answerMessage.style.display = "flex";
            answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED.";
            answerInput.value = "";
            unlockButton.innerText = "UNLOCK SEAL";
            unlockButton.style.fontSize = "13px";
            return;
        }
        attempts[currentDoor]++;
        attempt.innerText = `Attempt: ${attempts[currentDoor]}`;
        answerInput.value = "";
        unlockButton.style.fontSize = "30px";
        unlockButton.innerText = "RETRY";
        answerMessage.style.display = "flex";
        answerMessage.innerText = "ACCESS DENIED. THE SEAL REMAINS LOCKED";
        if(attempts[currentDoor] >= 3){
            skippedDoors++;
            doorStatus[currentDoor] = "Skipped";
            unlockButton.style.fontSize = "8px";
            unlockButton.style.height = "65px";
            unlockButton.innerText = "SKIP TO FINISH PREVIOUSLY SKIPPED DOORS";
            checkingSkippedDoors = true;
            checkSkipped();
            return;
        }
        return;
    }
  }
    else if(currentDoor == 11){
        if(unlockButton.innerText === "RETRIEVE THE IMAGE"){
            window.location.href = "success.html";
        }
    }
}
function checkSkipped(){
    if(skippedDoors > 0){
        for(let i = 1; i <= 10; i++){
            if(doorStatus[i] === "Skipped"){
                currentDoor = i;
                unlockButton.innerText = `PROCEED TO DOOR 00${currentDoor}`;
                unlockButton.style.height = "";
                unlockButton.style.fontSize = "13px";
                checkAnswer();
                return;
            }
        }
    }
    if(skippedDoors === 0){
        currentDoor = 11;
        unlockButton.innerText = "RETRIEVE THE IMAGE";
    }
}
