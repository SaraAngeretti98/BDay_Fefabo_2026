
function createBokeh() {
    const container = document.getElementById("bokeh-container");
    container.classList.add("active");
    container.replaceChildren();

    const numberOfDots = 100;

    const colors = [
        "rgba(20, 35, 65, 0.38)",
        "rgba(35, 55, 85, 0.32)",
        "rgba(255, 239, 210, 0.55)",
        "rgba(255, 248, 230, 0.42)",
        "rgba(230, 145, 75, 0.38)",
        "rgba(245, 180, 125, 0.32)"
    ];

    for (let i = 0; i < numberOfDots; i++) {
        const dot = document.createElement("span");
        dot.classList.add("bokeh-dot");

        // posizione
        dot.style.left = Math.random() * 100 + "%";
        dot.style.top = Math.random() * 100 + "%";

        // dimensione
        const size = Math.random() * 35 + 15;
        dot.style.width = size + "px";
        dot.style.height = size + "px";

        // colore
        dot.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        // profondità diversa
        dot.style.filter = `blur(${Math.random() * 2 + 1}px)`;

        // animazione non sincronizzata
        dot.style.animationDelay =
            Math.random() * 5 + "s";
        dot.style.animationDuration =
            Math.random() * 5 + 6 + "s";

        container.appendChild(dot);
    }
}

function removeBokeh() {
    const container = document.getElementById("bokeh-container");
    container.classList.remove("active");
    container.replaceChildren();
}
