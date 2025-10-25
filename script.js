main();

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function go_to_bingo_page() {
  const initial_page = document.getElementById('initial-page');
  initial_page.classList.add('hidden');
  const bingo_page = document.getElementById('bingo-page');
  bingo_page.classList.remove('hidden');
}

function get_num_balls() {
  const input = document.querySelector('input[name="num-balls"]:checked');
  const num_balls = parseInt(input.value);
  return num_balls;
}

function start_bingo() {
  go_to_bingo_page();

  const num_balls = get_num_balls();
  const balls = Array.from({ length: num_balls }, (_, i) => i + 1);

  balls.forEach(ball => {
    const ball_div = document.createElement('div');
    ball_div.classList.add('ball');
    ball_div.id = `ball${ball}`;
    ball_div.textContent = ball;
    const balls_div = document.getElementById('balls');
    balls_div.appendChild(ball_div);
  });
  
  shuffle(balls);

  const draw_button = document.getElementById('draw-button');
  draw_button.addEventListener('click', () => {
    if (balls.length === 0) {
      alert('Todas as bolas foram sorteadas!');
      return;
    }
    const drawn_ball = balls.pop();
    const drawn_ball_div = document.getElementById('drawn-ball');
    drawn_ball_div.textContent = drawn_ball;
    const ball_div = document.getElementById(`ball${drawn_ball}`);
    ball_div.classList.add('drawn');
    
    draw_button.disabled = true;
    setTimeout(() => {
      draw_button.disabled = false;
    }, 1000);
  });
}

function main() {
  const start_button = document.getElementById('start-button');
  start_button.addEventListener('click', start_bingo);
}