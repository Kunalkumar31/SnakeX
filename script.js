const board = document.querySelector('.board');
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");
const restartButton = document.querySelector(".btn-restart");

const blockHeight = 50;
const blockWidth = 50;


//colm-logic...
const cols = Math.floor(board.clientWidth / blockWidth);

//rows-logic..
const rows = Math.floor(board.clientHeight / blockHeight);

//For interval 
let intervalId = null;

//For foode consume 
let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }


//array blocks
const blocks = [];
//sanke array
let snake = [{
    x: 1, y: 3
},
];

//directions
let directions = 'down';


// for(let i=0;i<rows*cols;i++){
//     const block= document.createElement('div');
//     block.classList.add("block");
//     board.appendChild(block);
// }

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div');
        block.classList.add("block");
        board.appendChild(block);
        block.innerText = `${row}-${col}`
        blocks[`${row}-${col}`] = block;

    }
}


function render() {
    //logic
    let head = null;

    blocks[`${food.x}-${food.y}`].classList.add("food");
    if (directions === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    }
    else if (directions === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 }

    }
    else if (directions === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y }

    }
    else if (directions === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y }

    }

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.x >= cols) {
        alert("Game Over");
        clearInterval(intervalId);

        modal.style.display = "flex"
        startGameModal.style.display = "none"
        gameOverModal.style.display = "flex"

        return;
    }

    if (head.x == food.x && head.y == food.y) {

        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food = {
            x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)
        }
        blocks[`${food.x}-${food.y}`].classList.add("food");
        snake.unshift(head);

    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    })

    //At the starting add one element... 
    snake.unshift(head);
    //remove last segment from the array
    snake.pop();

    snake.forEach(segment => {
        // console.log(segment);
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    })
}

// intervalId = setInterval(() => {
//     render();
// }, 500);

startButton.addEventListener("click", () => {
    modal.style.display = "none"
    intervalId = setInterval(() => { render() }, 300)
})

restartButton.addEventListener("click", restartGame);

function restartGame() {
    blocks[`${food.x}-${food.y}`].classList.remove("food")
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
    })
    modal.style.display = "none";
    directions = "down"
    snake = [{ x: 1, y: 3 }]
    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
    intervalId = setInterval(() => { render() }, 300)
}

addEventListener("keydown", (event) => {
    if (event.key == "ArrowUp") {
        directions = "up"
    }
    else if (event.key == "ArrowRight") {
        directions = "right"
    }
    else if (event.key == "ArrowLeft") {
        directions = "left"
    }
    else if (event.key == "ArrowDown") {
        directions = "down"
    }
})