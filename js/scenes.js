function showIntroScene(scene) {
    setBackground("bg-intro");
    const title = createElement("h1", "Hellooooooooooouuuuuuh, Fefabo! 😎");
    const message = createElement("p", "I have a little surprise for you.");
    const button = createElement("button", "Show me!");
    title.classList.add("scene-title");
    message.classList.add("scene-message");
    button.classList.add("primary-button");
    button.addEventListener("click", () => {
        // changeScene(showEnvelopeScene);
        changeScene(showTooEarlyScene);
    });
    scene.append(title, message, button);
}

function showTooEarlyScene(scene) {
    setBackground("bg-too-early");
    // 1. creo gli elementi
    const title = createElement("h1", "It's not ready yet... 😢");
    const message = createElement("p", "");
    const openButton = createElement("button", "Open me ✨");
    openButton.classList.add("open-button");
    const goBackButton = createElement("button", "Go back 🔙");
    const raceContainer = document.createElement("div");
    raceContainer.classList.add("race-container");
    const raceCircuit = document.createElement("img");
    raceCircuit.src = "assets/images/race-circuit1.svg";
    raceCircuit.classList.add("race-circuit");
    const raceCar = document.createElement("img");
    raceCar.src = "assets/images/race-circuit-with-car1.svg";
    raceCar.classList.add("race-car");
    raceContainer.append(raceCircuit, raceCar);
    raceContainer.classList.add("hide");
    title.classList.add("too-early-title");
    message.classList.add("too-early-message");
    const buttonsContainer = document.createElement("div");
    buttonsContainer.classList.add("buttons-container");
    const contentContainer = document.createElement("div");
    contentContainer.classList.add("too-early-container");
    buttonsContainer.append(openButton, goBackButton);
    // Data per sbloccare il regalo: 5 dicembre 2026 00:00:01, JavaScript inizia a contare da 0 i mesi
    const today = new Date();
    // Data di sblocco del regalo
    const unlockDate = new Date(
        birthdayYear,
        birthdayMonth,
        birthdayDay,
        0, 0, 1
    );
    const isUnlocked = today >= unlockDate;
    let clickAttempts = 0;
    let rotation = 0;
    let escapeAttempts = 0;
    let currentX = 0;
    let currentY = 0;
    const maxEscapes = 3;
    const minDistance = 100;
    const maxDistance = 180;
    function escapeButton() {
        const buttonRect = openButton.getBoundingClientRect();
        // recupero la posizoine originale del pulsante
        const baseLeft = buttonRect.left - currentX;
        const baseTop = buttonRect.top - currentY;
        let x, y;
        let validPosition = false;
        // cerco una posizione casuale che rimanga denro lo schermo
        for (let i = 0; i < 100; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = minDistance + Math.random() * (maxDistance - minDistance);
            x = Math.cos(angle) * distance;
            y = Math.sin(angle) * distance;
            const newLeft = baseLeft + x;
            const newTop = baseTop + y;
            const margin = 16;
            if (
                newLeft >= margin &&
                newTop >= margin &&
                newLeft + buttonRect.width <= window.innerWidth - margin &&
                newTop + buttonRect.height <= window.innerHeight - margin
            ) {
                validPosition = true;
                break;
            }
        }
        if (validPosition) {
            currentX = x;
            currentY = y;
            openButton.style.transform = `translate(${x}px, ${y}px)`;
        }
    }
    if (isUnlocked) {
        changeScene(showBirthdayDayUnlockedScene);
        return;
    }
    title.classList.add("hide");

    // 2. imposto classi/event listener
    // Per ora nascosto
    goBackButton.classList.add("hide");
    openButton.addEventListener("click", () => {
        // 1. Le prime tre volte il pulsante scappa
        if (escapeAttempts < maxEscapes) {
            escapeButton();
            escapeAttempts++;
            return;
        }
        // 2. Al quarto click si lascia prendere
        if (escapeAttempts === maxEscapes) {
            currentX = 0;
            currentY = 0;
            openButton.style.transform = "translate(0px, 0px)";
            escapeAttempts++;
            return;
        }
        // 3. Dal quinto click inizia la scena
        title.classList.remove("hide");
        raceContainer.classList.remove("hide");
        const messageIndex = clickAttempts % earlyMessages.length;
        message.textContent = earlyMessages[messageIndex];
        if (clickAttempts > 0) {
            rotation += 360 / earlyMessages.length;
            raceCar.style.transform = `rotate(${rotation}deg)`;
        }
        clickAttempts++;
        if (clickAttempts > earlyMessages.length) {
            goBackButton.classList.remove("hide");
        }
    });
    goBackButton.addEventListener("click", () => {
        changeScene(showIntroScene);
    });
    contentContainer.append(title, message, buttonsContainer, raceContainer);
    scene.append(contentContainer);
}

// funzione di supporto per gli sfondi
function setBackground(background) {
    document.body.classList.remove(
        "bg-intro",
        "bg-too-early",
        "bg-bday-unlocked",
        "bg-cake",
        "bg-envelope"
    );
    removeBokeh();
    document.body.classList.add(background);
}