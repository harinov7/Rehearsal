const display = document.querySelector(".showDisplay h1");
const buttons = document.querySelectorAll(".induk button");

let currentInput = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "C") {
            currentInput = "";
        } 
        else if (value === "=") {
            currentInput = eval(currentInput);
        } 
        else if (value === "x") {
            currentInput += "*";
        } 
        else {
            currentInput += value;
        }

        display.textContent = currentInput;
    });
});

const induk = document.querySelector(".induk")

document.getElementById("showTool").onclick = () => induk.style.display = "inline"

let displayProgram = document.getElementById("displayProgram")

console.log(`ini adalah angka ${displayProgram.textContent} dan variabel jenis ${typeof (displayProgram.textContent)}`)
document.getElementById("decreaseButton").onclick = () => displayProgram.textContent--

document.getElementById("resetButton").onclick = () => displayProgram.textContent = 0

document.getElementById("increaseButton").onclick = () => displayProgram.textContent++