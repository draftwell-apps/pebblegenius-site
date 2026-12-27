/* Support: type a word and only the questions with it stay. */
(() => {
  const box = document.querySelector('.find'), input = document.getElementById('find'), none = document.querySelector('.none');
  box.hidden = false;
  input.addEventListener('input', () => {
    const w = input.value.trim().toLowerCase();
    let n = 0;
    document.querySelectorAll('.group:not(.write)').forEach(g => {
      let any = false;
      g.querySelectorAll('article').forEach(a => { const ok = a.textContent.toLowerCase().includes(w); a.hidden = !ok; any ||= ok; n += ok; });
      g.hidden = !any;
    });
    none.textContent = !w ? '' : n ? `${n} ${n === 1 ? 'answer' : 'answers'} with “${input.value.trim()}”.` : `Nothing here about “${input.value.trim()}”. Please write to us.`;
  });
})();
