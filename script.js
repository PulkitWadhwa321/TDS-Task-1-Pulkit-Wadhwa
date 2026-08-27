
const form      = document.getElementById('intakeForm');
const sneakyBtn = document.getElementById('sneakyBtn');
const btnFace   = document.getElementById('btnFace');
const logBar    = document.getElementById('log');
const logText   = document.getElementById('logText');
const logCount  = document.getElementById('logCount');
const cleared   = document.getElementById('cleared');
const arena     = document.getElementById('arena');
const resetBtn  = document.getElementById('resetBtn');


sneakyBtn.classList.add('tamed');
btnFace.textContent = 'Submit application';
logText.textContent = 'Ready to submit.';


form.addEventListener('submit', (e) => {
  e.preventDefault();

  const data   = new FormData(form);
  const name   = (data.get('name') || '').toString().trim();
  const rollNo = (data.get('roll') || '').toString().trim().toUpperCase();

  document.getElementById('rCandidate').textContent = name;
  document.getElementById('rCode').textContent      = clearanceCode(rollNo);

  document.getElementById('clearedDeck').textContent = 
    `Filed for ${rollNo}. Not a single wasted click — someone came in already knowing.`;

  console.log(
    '%c ✔ Filter cleared. Welcome to round two. ',
    'background:#FFC107;color:#3A2E00;padding:6px 12px;border-radius:6px;font-weight:700'
  );

  arena.classList.add('vanish');
  setTimeout(() => {
    arena.hidden   = true;
    cleared.hidden = false;
  }, 420);
});


function clearanceCode(seed) {
  let h = 5381;
  for (let i = 0; i < seed.length; i++) {
    h = ((h << 5) + h + seed.charCodeAt(i)) | 0;
  }
  return 'EC-' + Math.abs(h).toString(36).toUpperCase().padStart(6, '0').slice(0, 6);
}


resetBtn.addEventListener('click', () => {
  logCount.textContent = 'dodges 00';
  logBar.classList.remove('hot');
  logText.textContent  = 'Ready to submit.';
  sneakyBtn.style.transform = 'translate(0px, 0px)';
  form.reset();

  cleared.hidden = true;
  arena.hidden   = false;
  void arena.offsetWidth;
  arena.classList.remove('vanish');
}); 