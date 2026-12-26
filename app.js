const pages = [...document.querySelectorAll('.page')];
function showPage(id) {
  pages.forEach(p => p.classList.toggle('active', p.id === id));
  document.querySelectorAll('[data-page].nav-item').forEach(b => b.classList.toggle('selected', b.dataset.page === id));
  window.scrollTo({top:0, behavior:'smooth'});
}
document.querySelectorAll('[data-page]').forEach(button => {
  button.addEventListener('click', () => showPage(button.dataset.page));
});
document.querySelectorAll('[data-exam]').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('examStatus').textContent = button.dataset.exam + ' પસંદ કરી છે. હવે આ પરીક્ષા માટેનું મટિરિયલ ઉમેરવાનું રહેશે.';
  });
});
document.querySelectorAll('.answer').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.answer').forEach(b => b.classList.remove('correct','wrong'));
    const correct = button.dataset.correct === 'true';
    button.classList.add(correct ? 'correct' : 'wrong');
    document.getElementById('answerStatus').textContent = correct ? 'સાચો જવાબ! શાબાશ.' : 'આ જવાબ સાચો નથી. ફરી પ્રયત્ન કરો.';
  });
});
document.getElementById('sendChat').addEventListener('click', () => {
  const q = document.getElementById('chatInput').value.trim();
  const status = document.getElementById('chatStatus');
  status.textContent = q ? 'AI backend હજી જોડાયેલું નથી. આગળના પગલામાં સુરક્ષિત રીતે જોડશું.' : 'કૃપા કરીને પહેલાં પ્રશ્ન લખો.';
});
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
}
let installPrompt;
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault(); installPrompt = event;
  const btn = document.getElementById('installBtn'); btn.hidden = false;
  btn.addEventListener('click', async () => {
    if (!installPrompt) return;
    installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; btn.hidden = true;
  }, {once:true});
});
