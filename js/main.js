// Pricing data (edit here to change prices)
const PRICES=[{t:'30 minutes',p:2500},{t:'1 hour',p:5000,best:true},{t:'2 hours',p:9000}];
const fmt=n=>n.toLocaleString('en-US');
document.getElementById('prices').innerHTML=PRICES.map(x=>`<div class="glass price reveal${x.best?' best':''}"><div class="t">${x.t}</div><div class="p">${fmt(x.p)} <small>UGX</small></div></div>`).join('');

// Gallery: replace "src" with your photos in assets/images/
const SHOTS=['PS5 stations','Multiplayer night','Tournament','The lounge','Controllers','Community'].map((n,i)=>({n,src:`assets/images/game-${i+1}.jpg`}));
const grid=document.getElementById('grid'),lb=document.createElement('div');
lb.className='lb';lb.innerHTML='<div class="lb-box glass"></div><button aria-label="Close">×</button>';document.body.appendChild(lb);
const shade=i=>`linear-gradient(${135+i*25}deg,rgba(255,255,255,${.28-i*.03}),rgba(255,255,255,.04))`;
const inner=(s,i)=>(s.src?`<img src="${s.src}" alt="${s.n}" onerror="this.remove()">`:'')+`<span>${s.n}</span>`;
SHOTS.forEach((s,i)=>{const d=document.createElement('button');d.className='tile glass reveal';d.style.background=shade(i);d.innerHTML=inner(s,i);
  d.onclick=()=>{const b=lb.querySelector('.lb-box');b.style.background=shade(i);b.innerHTML=inner(s,i);lb.classList.add('open')};grid.appendChild(d)});
lb.onclick=e=>{if(e.target===lb||e.target.tagName==='BUTTON')lb.classList.remove('open')};
addEventListener('keydown',e=>e.key==='Escape'&&lb.classList.remove('open'));

// Responsive menu
const burger=document.getElementById('burger'),menu=document.getElementById('menu');
burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
menu.querySelectorAll('a').forEach(a=>a.onclick=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)});

// Contact form validation
const form=document.getElementById('form');
form.onsubmit=e=>{e.preventDefault();let ok=true;
  const rules={name:v=>v.trim().length>=2||'Enter your name.',email:v=>/^\S+@\S+\.\S+$/.test(v)||'Enter a valid email address.',msg:v=>v.trim().length>=10||'Write at least 10 characters.'};
  for(const k in rules){const r=rules[k](form[k].value);form.querySelector(`[data-err=${k}]`).textContent=r===true?'':r;if(r!==true)ok=false}
  const out=document.getElementById('ok');
  if(!ok){out.textContent='';return}
  // Replace with a form service (Formspree, Web3Forms) to receive messages by email
  const t=encodeURIComponent(`Hello PlayStation Zone, I'm ${form.name.value}. ${form.msg.value}`);
  window.open(`https://wa.me/256700000000?text=${t}`,'_blank');
  out.textContent='Message ready. Send it in WhatsApp.';form.reset()};
document.getElementById('y').textContent=new Date().getFullYear();
