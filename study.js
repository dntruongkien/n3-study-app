'use strict';
const decks = {goi: [], bunpou: [], kanji: []};
for (let n = 1; n <= 3; n++) {
  for (const w of window['GOI_UNIT'+n+'_DATA'].words) {
    decks.goi.push({id:w.id, term:w.kanji || w.kana, reading:w.kana, meaning:w.meaningVi});
  }
  for (const g of window['BUNPOU_UNIT'+n+'_DATA'].grammarList) {
    decks.bunpou.push({id:g.id, term:g.pattern, meaning:g.meaningVi, example:g.examples?.[0]?.jp, translation:g.examples?.[0]?.vi});
  }
  for (const k of window['KANJI_WEEK'+n+'_DATA'].kanjiList) {
    const c = k.compounds.find(x => x.word.includes(k.kanji) && x.reading && x.vi);
    decks.kanji.push({id:k.bookNum || k.id, term:k.kanji, example:c.word, reading:c.reading, meaning:c.vi});
  }
}
extension.goi.forEach(([term,reading,meaning],i) => decks.goi.push({id:311+i,term,reading,meaning}));
extension.bunpou.forEach(([term,meaning,example,translation],i) => decks.bunpou.push({id:29+i,term,meaning,example,translation}));
extension.kanji.forEach(([id,term,example,reading,meaning]) => decks.kanji.push({id:Number(id),term,example,reading,meaning}));
decks.kanji.sort((a,b) => a.id-b.id);

const labels = {
  goi:['Mimi Kara Oboeru · Từ vựng','Unit 1–5 · 510 từ'],
  bunpou:['Mimi Kara Oboeru · Ngữ pháp','Unit 1–5 · 50 mẫu'],
  kanji:['Nihongo So-matome · Kanji','200 chữ theo thứ tự sách']
};
const el = id => document.getElementById(id);
const savedBook = localStorage.getItem('study.book');
let book = Object.hasOwn(decks,savedBook) ? savedBook : 'goi';
let index = 0;
let testing = false;

function restorePosition() {
  const saved = Number(localStorage.getItem('study.position.'+book));
  index = Number.isInteger(saved) && saved >= 0 && saved < decks[book].length ? saved : 0;
}
function move(target) {
  if (!Number.isInteger(target) || !decks[book][target]) return;
  index = target;
  localStorage.setItem('study.position.'+book,String(index));
  render();
}
function shuffled(items) {
  const result = [...items];
  for (let i=result.length-1; i>0; i--) {
    const j=Math.floor(Math.random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}
function details(item) {
  return [item.reading,item.meaning,item.example && book==='bunpou' ? item.example : '',item.translation].filter(Boolean).join('\n');
}
function render() {
  const list = decks[book];
  const item = list[index];
  const readingQuiz = book === 'kanji';
  el('title').textContent = labels[book][0];
  el('scope').textContent = labels[book][1];
  document.querySelectorAll('[data-book]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.book===book)));
  el('cards').setAttribute('aria-pressed', String(!testing));
  el('quiz').setAttribute('aria-pressed', String(testing));
  el('position').textContent = 'Mục '+item.id+' / '+list.length;
  el('number').max = list.length;
  el('number').value = item.id;
  el('prev').disabled = index === 0;
  el('next').disabled = index === list.length-1 || testing;
  el('word').textContent = readingQuiz && testing ? item.example : item.term;
  el('context').textContent = readingQuiz && !testing ? item.example : '';
  el('prompt').textContent = testing ? (readingQuiz?'Chọn cách đọc của từ.':'Chọn nghĩa phù hợp.') : (readingQuiz?'Thử đọc từ và nhớ nghĩa.':'Thử nhớ nghĩa trước khi lật thẻ.');
  el('answer').textContent = '';
  el('options').replaceChildren();
  el('reveal').hidden = testing;
  el('reveal').onclick = () => { el('answer').textContent = details(item); el('reveal').hidden = true; };
  if (!testing) return;
  const field = readingQuiz ? 'reading' : 'meaning';
  const right = item[field];
  const others = [...new Set(list.filter(x => x.term !== item.term).map(x => x[field]))].filter(x => x && x !== right);
  for (const choice of shuffled([right,...shuffled(others).slice(0,3)])) {
    const btn = document.createElement('button');
    btn.textContent = choice;
    btn.onclick = () => {
      for (const b of el('options').children) {
        b.disabled = true;
        if (b.textContent === right) b.classList.add('correct');
      }
      if (choice !== right) btn.classList.add('wrong');
      el('answer').textContent = (choice === right ? 'Đúng.' : 'Chưa đúng. Đáp án: '+right)+'\n'+details(item);
      el('next').disabled = index === list.length-1;
    };
    el('options').append(btn);
  }
}
document.querySelectorAll('[data-book]').forEach(b => b.onclick = () => {
  book = b.dataset.book;
  localStorage.setItem('study.book',book);
  restorePosition();
  render();
});
el('cards').onclick = () => { testing=false; render(); };
el('quiz').onclick = () => { testing=true; render(); };
el('prev').onclick = () => move(index-1);
el('next').onclick = () => move(index+1);
el('jump').onsubmit = event => { event.preventDefault(); move(Number(el('number').value)-1); };
restorePosition();
render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});
