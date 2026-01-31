const canvas = document.getElementById("canvas");
const clearBtn = document.getElementById("clearBtn");
const brushSize = document.getElementById("brushSize");

let isDrawing = false;
let currentLine = null;

function getMousePosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
    };
}

canvas.addEventListener("mousedown", (event) => {
    isDrawing = true;

    currentLine = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "polyline"
    );

    const pos = getMousePosition(event);

    currentLine.setAttribute("points", `${pos.x},${pos.y}`);
    currentLine.setAttribute("stroke", "red");      // fixed color
    currentLine.setAttribute("stroke-width", brushSize.value);

    canvas.appendChild(currentLine);
});

canvas.addEventListener("mousemove", (event) => {
    if (!isDrawing || !currentLine) return;

    const pos = getMousePosition(event);

    let points = currentLine.getAttribute("points");
    points += ` ${pos.x},${pos.y}`;

    currentLine.setAttribute("points", points);
});

canvas.addEventListener("mouseup", () => {
    isDrawing = false;
    currentLine = null;
});

canvas.addEventListener("mouseleave", () => {
    isDrawing = false;
    currentLine = null;
});

clearBtn.addEventListener("click", () => {
    canvas.innerHTML = "";
});
