const demo = document.querySelector('#distillationDemo');
const startButton = document.querySelector('#startDistillation');
const statusText = document.querySelector('#simulationStatus');

const stages = [
  'المرحلة ١: يسخن السائل في الدورق.',
  'المرحلة ٢: يتحول جزء منه إلى بخار ويمر في الأنبوب.',
  'المرحلة ٣: يبرد البخار ويتكاثف في وعاء الاستقبال.',
];
let timers = [];

function startSimulation() {
  timers.forEach(window.clearTimeout);
  timers = [];
  demo.classList.remove('is-running');
  void demo.offsetWidth;
  demo.classList.add('is-running');
  startButton.setAttribute('aria-pressed', 'true');
  startButton.innerHTML = 'أعد تشغيل المحاكاة <span aria-hidden="true">↻</span>';
  statusText.textContent = stages[0];

  timers.push(window.setTimeout(() => { statusText.textContent = stages[1]; }, 2100));
  timers.push(window.setTimeout(() => { statusText.textContent = stages[2]; }, 4600));
  timers.push(window.setTimeout(() => { statusText.textContent = 'اكتملت المحاكاة. أعد تشغيلها لمشاهدة المراحل مرة أخرى.'; }, 7200));
}

startButton.addEventListener('click', startSimulation);

