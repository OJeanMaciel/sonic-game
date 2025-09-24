const sonic = document.querySelector('.sonic');
const obstacle = document.querySelector('.obstacle');

const restartModal = document.getElementById('restartModal');
const restartBtn = document.getElementById('restartBtn');

let score = 0;
const counter = document.getElementById('counter');

const jump = () => {
    sonic.classList.add('jump');

    setTimeout(() => {
        sonic.classList.remove('jump');
    }, 500);
}


const scoreInterval = setInterval(() => {
    score++;
    counter.textContent = score;
}, 1);

const loop = setInterval(() => {
    
    const obstaclePosition = obstacle.offsetLeft;
    const sonicPosition = +window.getComputedStyle(sonic).bottom.replace('px', '');

    if ( obstaclePosition < 120 && obstaclePosition > 0 && sonicPosition < 80 ) {
        obstacle.style.animation = 'none';
        obstacle.style.left = `${obstaclePosition}px`;

        sonic.style.animation = 'none';
        sonic.style.left = `${sonicPosition}px`;

        sonic.src = './images/sonic_over.png';
        sonic.style.width = '120px';
        sonic.style.marginLeft = '20px';

        clearInterval(loop);

        clearInterval(scoreInterval);

        restartModal.style.display = 'flex';
    }
        
}, 10)

document.addEventListener('keydown', jump);

restartBtn.addEventListener('click', () => {
    window.location.reload();
});