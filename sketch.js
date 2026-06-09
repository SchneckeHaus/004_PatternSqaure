function gridPattern(x, y, size) {
  let gridSize = floor(random(2, 7));
  let step = size / gridSize;

  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      let subX = x + i * step;
      let subY = y + j * step;
      if ((i + j) % 2 === 0) {
        fill('#E8646A');
      } else {
        noFill();
      }
      rect(subX, subY, step, step);
    }
  }
}

let margin = 50;
let gridDimension = 20;
let sqaureColours = [
  "#e63946", // random pinkish red
  "#457b9d", // random blue
  "#f1faee", // random off-white
  "#a8dadc", // random light blue
  "#1d3557", // random dark blue
  "#ffbe0b", // random yellow
  "#8338ec", // random purple
  "#fb5607"  // random orange
];
let patternColours = [
  "#f72585",
  "#b5179e",
  "#7209b7",
  "#560bad",
  "#480ca8",
  "#3a0ca3",
  "#4361ee",
  "#4cc9f0"
];

function setup() {
  createCanvas(600, 600);
}

function draw() {
  background(220); // Light grey background
  noLoop();

  // Margin setup: [left, right, top, bottom]
  let margins = [margin, margin, margin, margin];
  let [leftmargin, rightmargin, topmargin, bottommargin] = margins;

  // LEARNING NOTE
  // Beginner note: Array destructuring lets you quickly assign values from an array to variables in a single line.
  // The variables you list on the left match the order of items in the array on the right.
  // Example:
  // let colors = ["red", "green", "blue"];
  // let [first, second, third] = colors;
  // Now, first == "red", second == "green", third == "blue"
  // This also works with objects (called object destructuring), but you match by property name instead of position.
  // It's a useful way to write less code when you have multiple items!

  let workareaWidth = width - (leftmargin + rightmargin);
  let workareaHeight = height - (topmargin + bottommargin);

  // Grid System setup
  let gridDimensions = [gridDimension, gridDimension];
  let [row, column] = gridDimensions;

  let rowCount = workareaHeight / column;
  let columnCount = workareaWidth / row;

  // Draw grid system
  for (let i = 0; i < columnCount; i++) {
    for (let y = 0; y < rowCount; y++) {
      let cellX = leftmargin + (i * row)
      let cellY = topmargin + (y * column)
      
      // Use Perlin noise to vary the fill color for each grid cell for a more organic, non-uniform look.
       let n = noise (cellX * 0.1,cellY * 0.2);
       if (n<0.5){
        continue;
       }
       let index = floor (n * sqaureColours.length);
       fill (sqaureColours[index]); 
        
        rect(
        cellX,   // x position
        cellY,  // y position
        row,  // width of each cell
        column  // height of each cell
      );
      
      // TODO: Only draw a grid pattern in some cells, not all.
      // Try: Use a random condition (like random() < 0.2 for 1-in-5 chance) 
      // so that only ~20% of cells show the pattern. Place this check here 
      // before calling gridPattern(cellX, cellY, gridDimension).
      gridPattern (cellX,cellY,gridDimension)
    }
  }
}