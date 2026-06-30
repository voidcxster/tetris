const canvas = document.querySelector("#gameCanvas");
const ctx = canvas.getContext("2d");

function main() {
    ctx.fillStyle = "gray";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

window.onload = main;
