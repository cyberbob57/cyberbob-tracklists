(()=>{const s=document.getElementById('direct-radio');if(!s)return;const D=Date.parse(s.dataset.debut),F=Date.parse(s.dataset.fin);
const C=s.querySelector('.rd-cpt'),L=s.querySelector('.rd-lect'),a=s.querySelector('audio'),b=s.querySelector('.rd-play'),T=s.querySelector('.rd-titre'),E=s.querySelector('.rd-etat'),S=s.querySelector('.rd-secours');
const n2=x=>String(x).padStart(2,'0');let ti=0,iv=0;
const titre=()=>fetch(s.dataset.enCours,{cache:'no-store'}).then(r=>r.json()).then(j=>{const x=j&&j.now_playing&&j.now_playing.song;T.textContent=x&&x.text?'♪ '+x.text:''}).catch(()=>{});
const maj=()=>{const n=Date.now();if(n>=F){try{a.pause()}catch(_){}clearInterval(iv);clearInterval(ti);s.remove();return}
if(n>=D){if(L.hidden){L.hidden=false;C.hidden=true;s.classList.add('live');E.textContent='EN DIRECT';titre();ti=setInterval(titre,30000)}return}
const x=Math.floor((D-n)/1000),c=C.querySelectorAll('b'),j=Math.floor(x/86400);c[0].parentElement.hidden=!j;c[0].textContent=j;c[1].textContent=n2(Math.floor(x%86400/3600));c[2].textContent=n2(Math.floor(x%3600/60));c[3].textContent=n2(x%60);C.hidden=false};
b.addEventListener('click',()=>{if(a.paused){a.src=s.dataset.flux;a.play().catch(()=>{S.hidden=false})}else{a.pause();a.removeAttribute('src');a.load()}});
a.addEventListener('playing',()=>{s.classList.add('joue');b.textContent='⏸ Couper le son';S.hidden=true});
a.addEventListener('pause',()=>{s.classList.remove('joue');b.textContent='▶ Écouter en direct'});
a.addEventListener('error',()=>{if(a.getAttribute('src'))S.hidden=false});
maj();iv=setInterval(maj,1000)})()