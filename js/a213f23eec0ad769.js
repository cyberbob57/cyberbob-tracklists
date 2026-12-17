(()=>{const Z=document.getElementById('radios-direct');if(!Z)return;const a=new Audio();a.preload='none';let cur=null;
const tit=c=>fetch(c.dataset.titre,{cache:'no-store'}).then(r=>r.json()).then(j=>{const t=c.dataset.format=='radioking'?[j.artist,j.title].filter(Boolean).join(' - '):(j&&j.now_playing&&j.now_playing.song&&j.now_playing.song.text)||'';
c.querySelector('.rdl-t').textContent=t?'♪ '+t:''}).catch(()=>{});
const tous=()=>Z.querySelectorAll('.rdl').forEach(tit);tous();setInterval(()=>{if(!document.hidden)tous()},30000);
const etat=()=>Z.querySelectorAll('.rdl').forEach(c=>{const on=c===cur&&!a.paused;c.classList.toggle('joue',on);c.querySelector('.rdl-b').textContent=on?'⏸':'▶';
c.querySelector('.rdl-b').setAttribute('aria-label',(on?'Arrêter ':'Écouter en direct ')+c.dataset.nom)});
Z.querySelectorAll('.rdl-b').forEach(b=>b.addEventListener('click',()=>{const c=b.closest('.rdl');if(cur===c&&!a.paused){a.pause();a.removeAttribute('src');a.load();cur=null;etat();return}
document.querySelectorAll('audio').forEach(x=>{if(x!==a)x.pause()});cur=c;a.src=c.dataset.flux;c.classList.remove('panne');a.play().catch(()=>{c.classList.add('panne')});etat()}));
a.addEventListener('playing',etat);a.addEventListener('pause',etat);a.addEventListener('error',()=>{if(cur&&a.getAttribute('src'))cur.classList.add('panne');etat()});
document.addEventListener('play',e=>{if(e.target!==a&&!a.paused){a.pause();etat()}},true)})()