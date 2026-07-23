let score = 0;

let time = 30;

let timer;

let isPlaying = false;

let molePosition = Math.floor(Math.random() * 9);

let highScore = 0;

let hitSound = new Audio("sounds/チェンバーボイス1.mp3");

let nohitSound = new Audio("sounds/遠すぎる.mp3");

let startSound = new Audio("sounds/遊びたいのか相手になろう.mp3");

function startGame() { 

    score = 0;
    document.getElementById("score").textContent = "スコア" + score;

    startSound.play();

    showMole();

    isPlaying = true;

    clearInterval(timer);
    
    time = 30;

    document.getElementById("time").textContent = "残り時間:" + time;

    document.getElementById("status").textContent = "ゲーム開始";

    timer = setInterval(function () {
    time = time -1;
    document.getElementById("time").textContent = "残り時間:" + time;

    if (time <= 0) {
        isPlaying = false;

        clearInterval(timer);

        gameOverImage();

        document.getElementById("time").textContent = "ゲーム終了";
    }

},1000);

}

function hitMole(number) {

    if(isPlaying === false){
        return;
    }

    if(number === molePosition){
        score ++;
        document.getElementById("score").textContent = "スコア:" + score;

        hitSound.currentTime = 0;
        hitSound.play();

        if(score > highScore) {
    highScore = score ;
    document.getElementById("highScore").textContent = "ハイスコア:" + highScore;
}
        showMole();
    }
    else{
        score --;
        document.getElementById("score").textContent = "スコア:" + score;

        nohitSound.currentTime = 0;
        nohitSound.play();
    }

}

function showMole() {
    
    for(let i = 0; i < 9; i++){
        document.getElementById("img" + i).src = "images/tako icon.png";
    }

    molePosition = Math.floor(Math.random() * 9);

    document.getElementById("img" + molePosition).src = "images/chember icon.png";
}

function gameOverImage() {
    for(let i = 0; i < 9; i++){
        document.getElementById("img" + i).src = "images/gameover.jpg";
    }
}