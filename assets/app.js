(() => {
 'use strict';
 const search = document.querySelector('#topic-search');
 const buttons = [...document.querySelectorAll('.filter')];
 const cards = [...document.querySelectorAll('[data-topic]')];
 let category = '全部专题';
 function filter() {
   const query = search.value.trim().toLocaleLowerCase();
   let visible = 0;
   cards.forEach(card => {
     const match = (category === '全部专题' || card.dataset.category === category) && card.dataset.search.toLocaleLowerCase().includes(query);
     card.hidden = !match;
     if (match) visible++;
   });
   document.querySelector('#result-status').textContent = `显示 ${visible} / ${cards.length} 个专题`;
   document.querySelector('#empty').hidden = visible !== 0;
 }
 buttons.forEach(button => button.addEventListener('click', () => {
   category = button.dataset.category;
   buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
   filter();
 }));
 search.addEventListener('input', filter);
})();
