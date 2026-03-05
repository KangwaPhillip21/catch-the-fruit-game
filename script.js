let game = document.getElementById("game");
let basket = document.getElementById("basket");

let score = 0;
let lives = 3;

// Instead of images, use colors
let fruits = ["red", "yellow", "orange"]; // apple=red, banana=yellow, orange=orange

// Basket moves with mouse
document.addEventListener("mousemove", function(e){
    basket.style.left = (e.clientX - 160) + "px";
});

// Basket moves on touch (for mobile)
document.addEventListener("touchmove", function(e){
    let touch = e.touches[0];
    basket.style.left = (touch.clientX - 160) + "px";
});

function dropFruit() {
    let fruit = document.createElement("div");
    fruit.className = "fruit";
fruit.style.transform = `rotate(${Math.random() * 360}deg)`;
    // Pick a random color for the fruit
    let color = fruits[Math.floor(Math.random() * fruits.length)];
    fruit.style.background = color;

    // Random horizontal position
    fruit.style.left = Math.random() * 270 + "px";
    fruit.style.top = "0px";

    game.appendChild(fruit);

    let fall = setInterval(function() {
        fruit.style.top = (fruit.offsetTop + 5) + "px";

        // Fruit hits bottom
        if (fruit.offsetTop > 390) {
            lives--;
            document.getElementById("lives").innerText = lives;
            clearInterval(fall);
            fruit.remove();

            if (lives <= 0) {
                gameOver();
            }
        }

        // Fruit caught by basket
        if (
            fruit.offsetTop > 350 &&
            fruit.offsetLeft < basket.offsetLeft + 70 &&
            fruit.offsetLeft + 35 > basket.offsetLeft
        ) {
            score++;
            document.getElementById("score").innerText = score;
            clearInterval(fall);
            fruit.remove();
        }
    }, 50);
}

function gameOver() {
    document.getElementById("gameOver").classList.remove("hidden");
}

function restartGame() {
    location.reload();
}

// Drop a fruit every 1 second
setInterval(dropFruit, 1000);let catchSound = new Audio("catch.mp3");
let missSound = new Audio("miss.mp3");

// When fruit is caught
catchSound.play();

// When fruit hits bottom
missSound.play();let speed = 5 + Math.floor(score / 10); // increase speed with score
fruit.style.top = (fruit.offsetTop + speed) + "px";