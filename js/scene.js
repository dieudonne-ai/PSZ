// 3D: extruded logo + wireframe PS5 controller (Three.js)
(()=>{if(!window.THREE)return;
const T=THREE,root=document.documentElement,mouse={x:0,y:0};
addEventListener('pointermove',e=>{mouse.x=e.clientX/innerWidth-.5;mouse.y=e.clientY/innerHeight-.5});
const dark=()=>root.dataset.theme!=='light';
const loop=fn=>{const t=e=>{requestAnimationFrame(t);fn(e/1000)};requestAnimationFrame(t)};
function mk(el,z){const r=new T.WebGLRenderer({alpha:true,antialias:true}),s=new T.Scene(),c=new T.PerspectiveCamera(35,1,.1,100);c.position.z=z;
 r.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(r.domElement);
 const fit=()=>{const w=el.clientWidth,h=el.clientHeight;r.setSize(w,h,false);c.aspect=w/h;c.updateProjectionMatrix()};fit();addEventListener('resize',fit);
 const o={r,s,c,vis:true};new IntersectionObserver(e=>o.vis=e[0].isIntersecting).observe(el);return o}

// Logo: stacked layers give real depth
const lg=document.getElementById('logo3d');
if(lg)new T.TextureLoader().load('assets/logo/logo.png',tex=>{
 const A=mk(lg,6),N=18,W=4.6,H=W*tex.image.height/tex.image.width,g=new T.Group(),mats=[];
 for(let i=0;i<N;i++){const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:tex},c:{value:new T.Color()}},
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D t;uniform vec3 c;varying vec2 v;void main(){float l=texture2D(t,v).r;gl_FragColor=vec4(c,smoothstep(.3,.6,l));}'});
  mats.push(m);const p=new T.Mesh(new T.PlaneGeometry(W,H),m);p.position.z=-i*.03;g.add(p)}
 A.s.add(g);lg.classList.add('on');
 loop(t=>{if(!A.vis)return;const d=dark(),f=new T.Color(d?'#ffffff':'#111111'),b=new T.Color(d?'#3c3c3c':'#a3aab0');
  mats.forEach((m,i)=>m.uniforms.c.value.copy(b).lerp(f,i?(1-i/N)*.35:1));
  g.rotation.y=Math.sin(t*.7)*.4+mouse.x*.9;g.rotation.x=mouse.y*.45;g.position.y=Math.sin(t*1.2)*.07;A.r.render(A.s,A.c)})});

// Controller: procedural DualSense-style model, neon wireframe edges
const pd=document.getElementById('pad3d');
if(pd){const B=mk(pd,9),G=new T.Group(),items=[];B.s.add(G);
 const part=(geo,x,y,z,rx)=>{const f=new T.Mesh(geo,new T.MeshBasicMaterial({transparent:true,opacity:.93,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1}));
  f.add(new T.LineSegments(new T.EdgesGeometry(geo,15),new T.LineBasicMaterial()));f.position.set(x,y,z);if(rx)f.rotation.x=rx;G.add(f);items.push(f)};
 const s=new T.Shape();s.moveTo(-1.1,.55);s.bezierCurveTo(-.6,.8,.6,.8,1.1,.55);s.bezierCurveTo(1.7,.45,2,-.2,1.9,-1);
 s.bezierCurveTo(1.85,-1.5,1.4,-1.55,1.2,-1.1);s.bezierCurveTo(1.05,-.7,.8,-.55,.4,-.55);s.lineTo(-.4,-.55);
 s.bezierCurveTo(-.8,-.55,-1.05,-.7,-1.2,-1.1);s.bezierCurveTo(-1.4,-1.55,-1.85,-1.5,-1.9,-1);s.bezierCurveTo(-2,-.2,-1.7,.45,-1.1,.55);
 const body=new T.ExtrudeGeometry(s,{depth:.5,bevelEnabled:true,bevelThickness:.18,bevelSize:.14,bevelSegments:3,curveSegments:22});body.translate(0,.2,-.25);part(body,0,0,0);
 [-.65,.65].forEach(x=>part(new T.CylinderGeometry(.3,.3,.24,26),x,-.25,.5,Math.PI/2));
 part(new T.BoxGeometry(.62,.2,.16),-1.3,.2,.5);part(new T.BoxGeometry(.2,.62,.16),-1.3,.2,.5);
 [[0,.24],[0,-.24],[.24,0],[-.24,0]].forEach(([dx,dy])=>part(new T.TorusGeometry(.1,.035,8,18),1.3+dx,.2+dy,.5));
 part(new T.BoxGeometry(1.2,.5,.1),0,.3,.5);
 let last='';
 loop(t=>{if(!B.vis)return;const d=dark(),k=d+'';
  if(k!==last){last=k;items.forEach(f=>{f.material.color.set(d?'#0a1318':'#e9eef1');f.children[0].material.color.set(d?'#5fe3ff':'#127f9c')})}
  G.rotation.y=Math.sin(t*.5)*.9+mouse.x*.7;G.rotation.x=-.45+mouse.y*.4;G.rotation.z=Math.sin(t*.3)*.08;G.position.y=Math.sin(t*1.1)*.12;B.r.render(B.s,B.c)})}
})();
