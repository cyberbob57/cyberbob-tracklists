(()=>{const v=document.querySelector('#parle .parle-v');if(!v)return;const avant=[...v.children];
const stop=()=>{if(v.querySelector('iframe'))v.replaceChildren(...avant)};
const lire=()=>{let f=v.querySelector('iframe');if(f){f.focus();return}document.querySelectorAll('audio').forEach(a=>a.pause());v.dispatchEvent(new Event('play'));
f=document.createElement('iframe');f.title=document.querySelector('#parle .parle-t b').textContent;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;
f.src='https://www.youtube-nocookie.com/embed/'+v.dataset.id+'?autoplay=1&playsinline=1&rel=0';v.replaceChildren(f);f.focus()};
document.querySelectorAll('#parle button').forEach(b=>b.addEventListener('click',lire));
document.addEventListener('play',e=>{if(e.target!==v)stop()},true);document.querySelectorAll('.rdl-b').forEach(b=>b.addEventListener('click',stop))})()