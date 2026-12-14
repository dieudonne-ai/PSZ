// Theme switch, boot screen, level HUD and trophies
const root=document.documentElement;let booted=false;
document.getElementById('theme').onclick=()=>{const n=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=n;try{localStorage.setItem('psz-theme',n)}catch(e){}};

const boot=document.getElementById('boot');
const go=()=>{if(booted)return;booted=true;boot.classList.add('hide');try{sessionStorage.setItem('psz-boot',1)}catch(e){}setTimeout(()=>boot.remove(),900)};
try{if(sessionStorage.getItem('psz-boot')){booted=true;boot.remove()}}catch(e){}
if(!booted){addEventListener('keydown',go,{once:true});boot.onclick=go}

const SEC={home:['Home',''],about:['About','Newcomer'],gaming:['Gaming','Player one'],pricing:['Pricing','Smart spender'],community:['Community','Team player'],gallery:['Gallery','Collector'],contact:['Contact','Found the zone']};
const lvl=document.getElementById('lvl'),xp=document.getElementById('xp'),tr=document.getElementById('trophy'),got=new Set,queue=[];let busy=false;
const next=()=>{if(busy||!queue.length)return;busy=true;tr.querySelector('b').textContent=queue.shift();tr.classList.add('on');
 setTimeout(()=>{tr.classList.remove('on');setTimeout(()=>{busy=false;next()},600)},3200)};
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const k=e.target.id;
 lvl.textContent=`Level ${Object.keys(SEC).indexOf(k)+1}: ${SEC[k][0]}`;
 if(k!=='home'&&booted&&!got.has(k)){got.add(k);queue.push(SEC[k][1]);next()}}),{rootMargin:'-45% 0px -50% 0px'});
Object.keys(SEC).forEach(k=>{const el=document.getElementById(k);el&&io2.observe(el)});
addEventListener('scroll',()=>{xp.style.width=scrollY/(root.scrollHeight-innerHeight)*100+'%';root.style.setProperty('--sy',scrollY)},{passive:true});
