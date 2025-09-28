score = 0;
cross = true;

audio = new Audio ('src','music.mp3');
audiogo = new Audio ('gameover.mp3');
setTimeout(()=>{
    audio.play();
},100);


document.onkeydown = function (e) {
    if (e.keyCode === 38) {
        dino = document.querySelector(".dino");
        dino.classList.add("animateDino");
        setTimeout(() => {
            dino.classList.remove("animateDino")
        }, 700);
    }
    if (e.keyCode === 39) {
        dino = document.querySelector(".dino");
        dinoX = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));
        dino.style.left = dinoX + 200 + 'px';
    }
    if (e.keyCode === 37) {
        dino = document.querySelector(".dino");
        dinoX = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));
        dino.style.left = (dinoX - 112) + 'px';
    }
};

let obstacle = document.querySelector(".obstacle");
obstacle.style.animation = "obstacleAni 3s linear infinite";



setInterval(() => {
    dino = document.querySelector(".dino");
    gameOver = document.querySelector(".gameOver");
    obstacle = document.querySelector(".obstacle");

    dx = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));
    dy = parseInt(window.getComputedStyle(dino, null).getPropertyValue('top'));

    ox = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('left'));
    oy = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('top'));

    offsetX = Math.abs(dx - ox);
    offsetY = Math.abs(dy - oy);
    if (offsetX < 113 && offsetY < 113) {
        gameOver.style.visibility = "visible";
        obstacle.style.animation = "none";
    }
    else if (offsetX < 145 && cross) {
        score++;
        updateScore(score);
        cross = false;
        setTimeout(() => {
            cross = true;
        }, 1000)
        setTimeout(() => {
            aniDur = parseFloat(window.getComputedStyle(obstacle, null).getPropertyValue('animation-duration'));
            newDur = aniDur - 0.1;
            obstacle.style.animationDuration = nuwDur + 's';
        },500);

    }
}, 10);

function updateScore(score) {
    scoreCont.innerHTML = "Your score" + score;
};
