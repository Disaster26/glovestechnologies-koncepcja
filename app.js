(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false')}})}
var ck=document.getElementById('ckok');if(ck)ck.addEventListener('click',function(){localStorage.setItem('gtck','1');document.getElementById('ck').hidden=true});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)})}else{document.querySelectorAll('.rv').forEach(function(el){el.classList.add('on')})}
document.querySelectorAll('.rail').forEach(function(r){var d=false,x=0,s=0,m=0;
r.addEventListener('mousedown',function(e){d=true;m=0;x=e.pageX;s=r.scrollLeft});
window.addEventListener('mousemove',function(e){if(!d)return;var dx=e.pageX-x;m=Math.max(m,Math.abs(dx));if(m>5)r.classList.add('drag');r.scrollLeft=s-dx});
window.addEventListener('mouseup',function(){if(!d)return;d=false;setTimeout(function(){r.classList.remove('drag')},0)})});
document.querySelectorAll('.thumbs button').forEach(function(t){t.addEventListener('click',function(){
var m=document.getElementById('mainimg');m.src=t.dataset.src;m.srcset=t.dataset.srcset||'';m.alt=t.dataset.alt;m.width=+t.dataset.w;m.height=+t.dataset.h;
document.querySelectorAll('.thumbs button').forEach(function(o){o.setAttribute('aria-pressed',o===t)})})});
var f=document.querySelector('form');if(f)f.addEventListener('submit',function(e){e.preventDefault();var p=f.querySelector('.ok');if(!p){p=document.createElement('p');p.className='ok';f.appendChild(p)}p.textContent='Thank you. This is a preview of the new website, so the form does not send messages yet. Please call +48 516 170 856 or write to info@glovestechnologies.com.'});
})();