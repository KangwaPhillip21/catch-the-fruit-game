let game = document.getElementById("game");
let basket = document.getElementById("basket");
let score = 0;

document.addEventListener("mousemove", function(e){
basket.style.left = (e.clientX - 150) + "px";
});

function dropFruit(){

let fruit = document.createElement("div");
fruit.className = "fruit";

fruit.style.left = Math.random() * 270 + "px";
fruit.style.top = "0px";

game.appendChild(fruit);

let fall = setInterval(function(){

fruit.style.top = (fruit.offsetTop + 5) + "px";

if(fruit.offsetTop > 370){
clearInterval(fall);
fruit.remove();
}

if(
fruit.offsetTop > 340 &&
fruit.offsetLeft < basket.offsetLeft + 60 &&
fruit.offsetLeft + 30 > basket.offsetLeft
){

score++;
document.getElementById("score").innerText = score;

clearInterval(fall);
fruit.remove();
}

},50);

}

setInterval(dropFruit,1000);