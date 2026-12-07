
const containerDiv = document.querySelector("#container");
const resetBtn = document.querySelector("#reset-btn");
const resizeBtn = document.querySelector("#resize-btn");

function createGrid(size) {

    containerDiv.innerHTML = "";

    for (let i = 0; i < size * size; i++) {

        const gridDivs = document.createElement("div");

        gridDivs.classList.add("grid-divs");

        gridDivs.style.width = `${100 / size}%`;

        gridDivs.addEventListener("mouseenter", () => {
            gridDivs.style.backgroundColor = "black";
        });

        containerDiv.append(gridDivs);
    }
}

// Create the default 16 x 16 grid.
createGrid(16);


// Reset button clears the existing grid.
resetBtn.addEventListener("click", () => {

    const gridDivs = document.querySelectorAll(".grid-divs");

    gridDivs.forEach((gridDiv) => {
        gridDiv.style.backgroundColor = "white";
    });

});


// Change grid size.
resizeBtn.addEventListener("click", () => {

    const size = Number(prompt("Enter the number of squares per side (1-100):"));

    if (!Number.isInteger(size) || size < 1 || size > 100) {
        alert("Please enter a number between 1 and 100.");
        return;
    }

    createGrid(size);

});
