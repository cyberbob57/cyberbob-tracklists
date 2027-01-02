(()=>{const v=document.querySelector('#parle .parle-v');if(!v)return;v.querySelector('button').addEventListener('click',()=>{
document.querySelectorAll('audio').forEach(a=>a.pause());v.dispatchEvent(new Event('play'));
const f=document.createElement('iframe');f.title=document.querySelector('#parle .parle-t b').textContent;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;
f.src='https://www.youtube-nocookie.com/embed/'+v.dataset.id+'?autoplay=1&playsinline=1&rel=0';v.replaceChildren(f);f.focus()})})()