const grid = document.getElementById("grid");

// CREATE GRID
for (let i = 0; i < 25; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");

  cell.ondragover = (e) => e.preventDefault();

  cell.ondrop = (e) => {
    const color = e.dataTransfer.getData("color");
    cell.style.background = color;
  };

  grid.appendChild(cell);
}

// CREATE PIECES
["red", "blue", "green"].forEach(color => {
  const piece = document.createElement("div");

  piece.style.width = "60px";
  piece.style.height = "60px";
  piece.style.background = color;
  piece.draggable = true;

  piece.ondragstart = (e) => {
    e.dataTransfer.setData("color", color);
  };

  document.getElementById("pieces").appendChild(piece);
});
