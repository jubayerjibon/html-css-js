const board = document.querySelector('.board');
const startButton = document.querySelector('.btn_start');
const restartButton = document.querySelector('.btn_restart');
const modal = document.querySelector(".modal");
const modalText = document.querySelector(".modal_text");
const scoreBox = document.querySelector("#score");
const highScoreBox = document.querySelector("#high_score");
const timeBox = document.querySelector("#time");

const blockHeight = 20;
const blockWidth = 20;

const cols = Math.floor(board.clientWidth/blockWidth);
const rows = Math.floor(board.clientHeight/blockHeight);


// modal.style.display = "none";
// score var
let score = 0;
let highScore = Number(localStorage.getItem("highScore")) || 0;
highScoreBox.innerText = highScore;

// initialized starting modal text
modalText.innerText = "Welcome To Snake Game.";
const blocks = [];
// initial snake with head, body, tail
let snake = [
    {x:8, y:15},
];

// direction 4;
let direction = "up";

// interval id
let intervalId = null;

// food coordinate randomly
let food = {x: Math.floor(Math.random()*rows), y: Math.floor(Math.random()*cols)};
// draw the board
for(let row=0; row<rows; row++){
    for(let col=0; col<cols; col++){
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        //block.innerText = `${row}-${col}`;
        // stor all blocks to the blocks array like 2d (but it's not 2d)
        blocks[`${row}-${col}`] = block;
    }
}


const render = () => {
    let head = null;

    // appear the food
    blocks[`${food.x}-${food.y}`].classList.add("food");

    // logic for direction control
    if(direction === "left"){
        // calculating the head
        head = {x: snake[0].x, y: snake[0].y - 1}
    }else if (direction === "right"){
        head = {x: snake[0].x, y: snake[0].y + 1}
    }else if (direction === "down"){
        head = {x: snake[0].x + 1, y: snake[0].y}
    }else if (direction === "up"){
        head = {x: snake[0].x - 1, y: snake[0].y}
    }

    // game over alert
    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols){
        
        restartGame();
    }

    // food consuming logic
    if(head.x == food.x && head.y == food.y){
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        // recalculate the food
        food = {x: Math.floor(Math.random()*rows), y: Math.floor(Math.random()*cols)};
        blocks[`${food.x}-${food.y}`].classList.add("food");

        // increase the size of snake
        snake.unshift(head);
        
        // score calculate
        score++;
        scoreBox.innerText = score;
        

    }

    // clearing the block
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });
    // add the new calculated blocks to the snake to the front
    snake.unshift(head);
    snake.pop();

    snake.forEach((segment)=>{
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    });
}



// start button event function
startButton.addEventListener('click', ()=>{
    modal.style.display = "none";
    intervalId = setInterval(()=>{render()},300);
});

// restart button event function
const restartGame = () => {
    clearInterval(intervalId);
    modal.style.display="flex";
    modalText.innerText = `Ohhh! Game is over. Score: ${score}`;
    startButton.style.display = "none";
    restartButton.style.display = "initial";
    
    highScore = highScore<score ? score : highScore;
    // save the high score to the local storage.
    localStorage.setItem("highScore", highScore.toString());
    score = 0;
    scoreBox.innerText = score;


    restartButton.addEventListener('click', ()=>{
        clearInterval(intervalId);
        highScoreBox.innerText = highScore;
        // reset the food
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        modal.style.display = "none";
        // reinitialize the sanke.
        snake = [{x:8, y:15}];
        food = {x: Math.floor(Math.random()*rows), y: Math.floor(Math.random()*cols)};
        intervalId = setInterval(()=>{render()}, 300);
    });
}

// take event from the keyboard
addEventListener("keydown", (event) => {
    if(event.key == "ArrowUp"){
        direction = "up";
    }else if (event.key == "ArrowDown"){
        direction = "down";
    }else if (event.key == "ArrowRight"){
        direction = "right";
    }else if (event.key == "ArrowLeft"){
        direction = "left";
    }
});