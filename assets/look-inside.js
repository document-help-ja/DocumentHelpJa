/* Look inside slider, shared by the four book pages (29 Dec 2026).
   Computer: one book page at a time, sliding across.
   Phone: a long page is split into halves (data-h="1", "2"... on its parts, data-n on the page) so the page and its button fit one screen. */
(()=>{
const main=document.getElementById('main'),track=main&&main.querySelector('.track'),box=main&&main.querySelector('.turner');if(!track||!box)return;
const pg=[...track.children],say=box.querySelector('p'),bk=box.querySelector('.bk'),nx=box.querySelector('.nx');
const wide=matchMedia('(min-width:900px)'),calm=matchMedia('(prefers-reduced-motion:reduce)');let i=0,h=1;
const parts=p=>wide.matches?1:+(p.dataset.n||1);
const cut=(p,n)=>p.querySelectorAll('[data-h]').forEach(e=>e.classList.toggle('ho',!e.dataset.h.split(' ').includes(String(n))));
const mark=()=>{h=Math.min(h,parts(pg[i]));pg.forEach((p,k)=>p.classList.toggle('on',k===i));cut(pg[i],h);
say.textContent='Page '+(i+1)+' of '+pg.length;bk.disabled=i===0&&h===1;
nx.textContent=h<parts(pg[i])?'See the rest →':i===pg.length-1?(document.querySelector('.cmp')?'Compare books ↓':'Get the book ↓'):'Next →'};
const tall=()=>{let m=0;pg.forEach(p=>{for(let n=1;n<=parts(p);n++){cut(p,n);p.style.alignSelf='start';m=Math.max(m,p.getBoundingClientRect().height);p.style.alignSelf=''}cut(p,1)});return m};
/* small phones: shrink the pages slightly (never below 82%) so the button still shows */
const size=()=>{const z=v=>pg.forEach(p=>p.style.zoom=v);track.style.minHeight='';z('');if(wide.matches)return mark();
const room=innerHeight-176;let m=tall(),k=1;while(m>room&&k>.82){k=Math.max(.82,k-.02);z(k);m=tall()}
track.style.minHeight=Math.ceil(m)+'px';mark()};
const slide=how=>track.scrollTo({left:i*track.clientWidth,behavior:how});
const show=()=>{mark();if(wide.matches)return slide(calm.matches?'auto':'smooth');
const t=pg[i].getBoundingClientRect().top;if(t<92||box.getBoundingClientRect().bottom>innerHeight)pg[i].scrollIntoView({block:'start'})};
pg.forEach(p=>p.classList.add('pg'));main.classList.add('js-turn');
nx.onclick=()=>{if(h<parts(pg[i]))h++;else if(i<pg.length-1){i++;h=1}else return main.querySelector('.cmp,.nd,.buy').scrollIntoView({block:'start'});show()};
bk.onclick=()=>{if(h>1)h--;else if(i>0){i--;h=parts(pg[i])}show()};
let wait;track.addEventListener('scroll',()=>{clearTimeout(wait);wait=setTimeout(()=>{if(wide.matches){i=Math.round(track.scrollLeft/track.clientWidth);h=1;mark()}},120)});
let w=innerWidth;addEventListener('resize',()=>{if(innerWidth===w)return;w=innerWidth;size();mark();if(wide.matches)slide('auto')});
mark();size();if(document.fonts)document.fonts.ready.then(size);addEventListener('load',size);track.querySelectorAll('img').forEach(m=>{m.loading='eager';m.addEventListener('load',size)});
})();
