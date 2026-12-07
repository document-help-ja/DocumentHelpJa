/* Back-to-top button, shared by every page */
(function(){
  document.querySelectorAll('.top-btn').forEach(function(b){b.remove();});
  var b=document.createElement('button');b.type='button';b.className='ln-top';b.setAttribute('aria-label','Back to the top');b.title='Back to the top';b.textContent='↑';
  b.addEventListener('click',function(){var r=matchMedia('(prefers-reduced-motion:reduce)').matches;window.scrollTo({top:0,behavior:r?'auto':'smooth'});});
  document.body.appendChild(b);
  function f(){b.classList.toggle('show',window.scrollY>500);}
  addEventListener('scroll',f,{passive:true});f();
})();
