function showIntroScene(scene) {
    setBackground("bg-intro");
    const title = createElement("h1", "Helloooooooooouuuuuh, Fefabo! 😎");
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
    // const today = new Date();
    const today = testBirthdayDate;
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

function showBirthdayDayUnlockedScene(scene) {
    setBackground("bg-bday-unlocked");
    createBokeh();
    // 1. creo gli elementi
    const title = createElement("h1", "Happy Birthday!!! 🥳");
    // const message = createElement("p", "I've been waiting for you... 💜");
    const letsGoButton = createElement("button", "Let's go! ✨");
    // 2. imposto classi/event listener
    letsGoButton.addEventListener("click", () => {
        changeScene(showCakeScene);
    });
    scene.append(title, letsGoButton);
}

// nuova funzione di supporto
function createCandle(position) {
    const candle = document.createElement("div");
    candle.classList.add("candle");
    
    candle.style.left = position + "%";
    
    const candleImage = document.createElement("img");
    candleImage.src = "assets/images/candle1.png";
    
    const flameImage = document.createElement("img");
    flameImage.src = "assets/images/flame1.png";
    flameImage.classList.add("flame");
    
    candle.append(candleImage, flameImage);
    
    return {
        element: candle,
        flame: flameImage
    };
}

// nuova funzione di supporto
function relightRandomCandle(candles) {
    const unlitCandles = candles.filter(
        candle => candle.flame.style.display === "none"
    );

    const randomIndex = Math.floor(Math.random() * unlitCandles.length);
    const candle = unlitCandles[randomIndex];

    candle.flame.style.display = "block";
}

let explodingCakeContainer;

function showCakeScene(scene) {
    setBackground("bg-cake");
    const title = createElement("h1", "Make a wish! ✨");
    title.classList.add("cake-title");
    const loading = createElement("p", "Preparing your cake...");
    loading.classList.add("cake-message");
    scene.append(title, loading);

    setTimeout(() => {
        const candlesHint = createElement("p", "Blow out all the candles!");
        candlesHint.classList.add("hide", "cake-message");
        const cakeContainer = document.createElement("div");
        cakeContainer.classList.add("cake-container");
        cakeContainer.classList.add("hide");

        const cake = document.createElement("img");
        cake.src = "assets/images/cake-full2.svg";
        cake.classList.add("cake");

        cakeContainer.append(cake);
        
        // NUOVO BLOCCO: contenitore dell'effetto neve
        explodingCakeContainer = document.createElement("div");
        explodingCakeContainer.classList.add("exploding-cake-container");

        // 1a immagine: parte superiore della neve
        const snowTop = document.createElement("img");
        snowTop.src = "assets/images/snow1.png";
        snowTop.classList.add("snow1-cake-scene");

        // 2a immagine: parte inferiore della neve
        const snowMiddle = document.createElement("img");
        snowMiddle.src = "assets/images/snow5.png";
        snowMiddle.classList.add("snow5-cake-scene");

        // 3a immagine: parte inferiore della neve
        const snowBottom = document.createElement("img");
        snowBottom.src = "assets/images/snow6.png";
        snowBottom.classList.add("snow6-cake-scene");

        // aggiungo al contenitore
        explodingCakeContainer.append(snowTop, snowMiddle, snowBottom);

        scene.append(candlesHint);
        document.body.append(explodingCakeContainer);

        const candlePositions = [30, 40, 50, 60, 70];
        const candles = [];

        candlePositions.forEach(position => {
            const candle = createCandle(position);
            candles.push(candle);
            cakeContainer.append(candle.element);
        });

        cake.onload = () => {
            loading.remove();
            candlesHint.classList.remove("hide");
            candlesHint.classList.add("show");
            cakeContainer.classList.remove("hide");
        };

        let candlesLeft = 5;
        let prankCount = 0;
        const maxPranks = 5;

        candles.forEach(candle => {
            candle.element.addEventListener("click", () => {
                if (candle.flame.style.display === "none") {
                    return;
                }
                candle.flame.style.display = "none";
                candlesLeft--;

                if (candlesLeft === 0) {
                    prankCount++;

                    if (prankCount <= maxPranks) {
                        setTimeout(() => {
                            relightRandomCandle(candles);
                            candlesLeft = 1;
                        }, 750);
                    } else {
                        setTimeout(() => {
                            cakeContainer.classList.add("cake-wobble");
                            // quando finisce l'animazione della torta
                            setTimeout(() => {
                                // compare la glassa con l'effetto splat
                                explodingCakeContainer.classList.add("show");
                                setTimeout(() => {
                                    changeScene(showEnvelopeScene);
                                }, 1500);
                            }, 2500);
                        }, 250);
                    }
                }
            });
        });
        scene.append(cakeContainer);
    }, 250);
}

function showEnvelopeScene(scene) {
    setBackground("bg-envelope");
    const title = createElement("h1", "Happy birthday, Fabio! 🎉");
    const loading = createElement("p", "Just a little second...");
    scene.append(title, loading);

    setTimeout(() => {
        const envelopeContainer = document.createElement("div");
        envelopeContainer.classList.add("envelope-container");

        // BUSTA
        const envelopeBack = document.createElement("img");
        envelopeBack.src = "assets/images/envelope-back.png";
        envelopeBack.classList.add("envelope-back");

        const paper = document.createElement("img");
        paper.src = "assets/images/letter-paper-empty.png";
        paper.classList.add("envelope-paper");
        
        const letterText = document.createElement("div");
        letterText.classList.add("letter-text");

        letterText.innerHTML = `
            <p class="letter-date">05/12/2026</p>
            <p>Caro Fabio,</p>
            <p>tanti tanti auguri!!</p>
            <p>Ho scelto il blu notte e l'arancione per questo bigliettino perché mi sembravano i colori che più ti rappresentano. L'arancione per quell'energia e quella vivacità che porti con te, e che inevitabilmente finiscono per contagiare chi ti sta intorno, riuscendo a far ridere perfino chi pensa di non aver neanche un sorriso in sé. Il blu notte, invece, per quel senso di tranquillità, sicurezza e familiarità che riesci a trasmettere, un po' come un posto in cui sai di poter tornare e sentirti a casa.</p>
            <p>Credo che una delle tue qualità più belle sia proprio il modo in cui riesci a far sentire le persone intorno a te. Che si tratti di amici di vecchia data o di persone entrate da poco nella tua vita, hai sempre il modo di far capire loro che ci sei. Sai interessarti davvero a quello che succede agli altri, coinvolgerli, ascoltarli e, quando serve, dispensare consigli che sono spesso tanto graditi quanto sorprendentemente precisi e diretti al punto. E hai anche questa curiosa capacità di azzeccare il momento in cui qualcuno ha più bisogno di sentirsi ascoltato, magari ancora prima che se ne renda conto. Il tutto intervallato da qualche battuta che, devo ammetterlo, ogni tanto riesce addirittura ad essere anche divertente.</p>
            <p>Sei uno dei miei migliori amici e, senza troppi giri di parole, uno di quelli che chiunque sarebbe fortunato ad avere nella propria vita, ma che non tutti sanno meritarsi. Io sono decisamente grata di averti nella mia e spero di riuscire, nel tempo, a essere anche solo una parte dell'amico che sei tu per me. Perché se c'è qualcuno che merita di avere accanto persone capaci di esserci allo stesso modo, quello sei sicuramente tu.</p>
            <p>Spero che quest'anno ti riservi qualche bella avventura, un po' di novità, più occasioni possibili per divertirti e, soprattutto, un sacco di motivi per essere felice.</p>
            <p>E adesso basta con i sentimentalismi, che rischio seriamente di mettermi a vomitare.</p>
            <p>Buon compleanno!</p>
            <p class="letter-signature">Sara</p>
        `;

        const letter = document.createElement("div");
        letter.classList.add("letter");

        const letterWindow = document.createElement("div");
        letterWindow.classList.add("letter-window");

        letterWindow.append(letterText);

        letter.append(paper, letterWindow);

        const circleImage = document.createElement("img");
        circleImage.src = "assets/images/circle-game.png";
        circleImage.classList.add("interlude-image");

        const envelopeFront = document.createElement("img");
        envelopeFront.src = "assets/images/envelope-front.png";
        envelopeFront.classList.add("envelope-front");

        const envelopeFlapClose = document.createElement("img");
        envelopeFlapClose.src = "assets/images/envelope-flap-out.png";
        envelopeFlapClose.classList.add("envelope-flap-close");

        const envelopeFlapOpen = document.createElement("img");
        envelopeFlapOpen.src = "assets/images/envelope-flap-in.png";
        envelopeFlapOpen.classList.add("envelope-flap-open");

        // SIGILLO
        const sealContainer = document.createElement("div");
        sealContainer.classList.add("seal-container");
        
        const sealTop = document.createElement("img");
        sealTop.src = "assets/images/seal-top.png";
        sealTop.classList.add("seal-top");

        const sealBottom = document.createElement("img");
        sealBottom.src = "assets/images/seal-bottom.png";
        sealBottom.classList.add("seal-bottom");

        const sealLeft = document.createElement("img");
        sealLeft.src = "assets/images/seal-left.png";
        sealLeft.classList.add("seal-left");

        const sealRight = document.createElement("img");
        sealRight.src = "assets/images/seal-right.png";
        sealRight.classList.add("seal-right");

        sealContainer.append(sealTop, sealBottom, sealLeft, sealRight);
        
        const pieces = [
            sealTop,
            sealRight,
            sealBottom,
            sealLeft
        ];

        const envelopeImages = [
            envelopeBack,
            paper,
            envelopeFront,
            envelopeFlapClose,
            envelopeFlapOpen,
            sealTop,
            sealBottom,
            sealLeft,
            sealRight,
            circleImage
        ];

        envelopeContainer.append(envelopeBack, letter, circleImage, envelopeFront, envelopeFlapClose, envelopeFlapOpen, sealContainer);

        loading.remove();
        const scrollHint = createElement("p", "Scroll from the top to read more!");
        scrollHint.classList.add("hide");

        scene.append(scrollHint, envelopeContainer);

        explodingCakeContainer.classList.add("dripping");

        let imagesLoaded = 0;

        function checkImageLoaded() {
            imagesLoaded++;

            // if (imagesLoaded === envelopeImages.length) {
            //     explodingCakeContainer.classList.add("dripping");
            // }
        }

        envelopeImages.forEach(image => {
            if (image.complete) {
                checkImageLoaded();
            } else {
                image.addEventListener("load", checkImageLoaded, { once: true });
                image.addEventListener("error", checkImageLoaded, { once: true });
            }
        });

        // animazioni
        let piecesLeft = 4;

        // nuova funzione di supporto
        function dropSealPieces() {
            let index = 0;
            setTimeout(() => {
                function next() {
                    if (index >= pieces.length) return;
                    const piece = pieces[index];
                    piece.classList.add("fall");
                    piece.addEventListener("animationend", () => {
                        index++;
                        if (index >= pieces.length) {
                            setTimeout(() => {
                                openEnvelope();
                            }, 50);
                            return;
                        }
                        next();
                    }, { once: true });
                }
                next();
            }, 375);
        }

        // nuova funzione di supporto
        function openEnvelope() {
            envelopeFlapClose.classList.add("close-flap-anim");
        
            envelopeFlapClose.addEventListener("animationend", () => {
                envelopeFlapOpen.classList.add("open-flap-anim");
            }, { once: true });
        
            setTimeout(() => {
                setTimeout(() => {
        
                    // 1. esce l'img
                    circleImage.classList.add("rise");
        
                    circleImage.addEventListener("animationend", () => {
        
                        // 2. rimane visibile per 3 secondi
                        setTimeout(() => {
        
                            // 3. riscende
                            circleImage.classList.remove("rise");
                            void circleImage.offsetWidth;
                            circleImage.classList.add("sink");
        
                            circleImage.addEventListener("animationend", () => {
        
                                // 4. la tolgo
                                circleImage.remove();
        
                                // 5. ora la lettera
                                letter.classList.add("rise");
        
                                letter.addEventListener("animationend", () => {
                                    envelopeFront.classList.add("fade-out");
                                    envelopeFlapClose.classList.add("fade-out");
                                    envelopeFlapOpen.classList.add("fade-out");
                                    envelopeBack.classList.add("fade-out");
        
                                    setTimeout(() => {
                                        letterText.classList.add("show");
                                        sealContainer.remove();
        
                                        setTimeout(() => {
                                            scrollHint.classList.remove("hide");
                                            scrollHint.classList.add("show");
                                        }, 1250);
                                    }, 1250);
                                }, { once: true });
                            }, { once: true });
                        }, 3000);
                    }, { once: true });
                }, 1250);
            }, 750);
        }

        sealContainer.addEventListener("click", () => {
            if (piecesLeft === 4) {
                sealTop.classList.add("detach", "detach-top");
            }
            else if (piecesLeft === 3) {
                sealBottom.classList.add("detach", "detach-bottom");
            }
            else if (piecesLeft === 2) {
                sealRight.classList.add("detach", "detach-right");
            }
            else if (piecesLeft === 1) {
                sealLeft.classList.add("detach", "detach-left");
            }
            piecesLeft--;

            if (piecesLeft === 0) {
                dropSealPieces();
            }
        });
    }, 1875);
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