const projects = [
 {name:"FinBot",image:"assets/projects/finbot.jpg",category:"Automação",color:"#3d7fba",icon:"chart",description:"Agente financeiro para organizar gastos, receitas e relatórios pelo WhatsApp, com painel web.",tech:"Python · Node.js · Flask",repo:"finbot-borba-tech"},
 {name:"WhatsApp Pro",image:"assets/projects/whatsapp-pro.jpg",category:"Automação",color:"#328e86",icon:"stream",description:"Painel local para gerenciar conexões e automações de mensagens no WhatsApp.",tech:"Flask · Node.js · SQLite",private:true},
 {name:"SkinDraw",image:"assets/projects/skindraw.jpg",category:"Plataforma",color:"#a34dbb",icon:"cube",description:"Aplicação web para gestão e apresentação de rifas digitais, com área de participantes e administração.",tech:"Flask · React · SQLite",private:true},
 {name:"Centro de Comando CS2",image:"assets/projects/centro-comando-cs2.jpg",category:"Dashboard",color:"#704aab",icon:"orbit",description:"Painel de acompanhamento de partidas de CS2 em uma segunda tela, integrado ao aplicativo PhoneBox.",tech:"PhoneBox · Dashboard",repo:"Monitoramento_De_partidas_cs2_nax_cfg"},
 {name:"StreamHub",image:"assets/projects/streamhub.jpg",category:"Plataforma",color:"#7546d8",icon:"stream",description:"Central de transmissões com audiência e chats de diferentes plataformas em um único painel.",tech:"Python · React · APIs",private:true}
];
const icons = {
 cube:'<g fill="none" stroke="currentColor" stroke-width="1.6"><path d="m120 20 48 26v49l-48 26-48-26V46z M72 46l48 27 48-27 M120 73v48"/><path opacity=".5" d="m120 32 36 20-36 20-36-20z M84 57v32l26 15 M156 57v32l-26 15"/></g>',
 stream:'<g fill="none" stroke="currentColor" stroke-width="1.6"><rect x="62" y="24" width="116" height="78" rx="9"/><path d="M62 42h116 M78 87l15-19 15 9 19-27 15 18 19-11"/><path opacity=".5" d="M78 33h13 M100 33h5 M105 102v12 M135 102v12 M90 115h60"/></g>',
 chart:'<g fill="none" stroke="currentColor" stroke-width="1.8"><path d="M66 104h111 M76 99V73h18v26 M105 99V58h18v41 M134 99V42h18v57 M68 60l31-15 24 1 32-23 17 2"/><path d="m162 18 11 7-7 10"/></g>',
 orbit:'<g fill="none" stroke="currentColor" stroke-width="1.5"><ellipse cx="120" cy="70" rx="59" ry="22" transform="rotate(-28 120 70)"/><ellipse cx="120" cy="70" rx="59" ry="22" transform="rotate(32 120 70)"/><ellipse cx="120" cy="70" rx="59" ry="22" transform="rotate(90 120 70)"/><circle cx="120" cy="70" r="9"/></g>'
};
const filters=["Todos","Plataforma","Automação","Dashboard"];
let active="Todos";
const cards=document.querySelector("#cards");
const dialog=document.querySelector("#detail");
function render(){
 document.querySelector(".filters").innerHTML=filters.map(f=>'<button class="filter '+(active===f?'active':'')+'" aria-pressed="'+(active===f)+'" data-filter="'+f+'">'+f+'</button>').join("");
 const list=projects.filter(p=>active==="Todos"||p.category===active);
 cards.innerHTML=list.map(p=>'<article class="card"><div class="visual" style="--glow:'+p.color+'88;color:'+p.color+'"><svg viewBox="0 0 240 140" aria-hidden="true"><g style="color:#d8c7ff">'+icons[p.icon]+'</g></svg><img class="project-image" src="'+p.image+'" alt="" loading="lazy" onload="this.classList.add(&quot;loaded&quot;)" onerror="this.remove()"></div><div class="card-body"><div class="tag">'+p.category+'</div><h3>'+p.name+'</h3><p>'+p.description+'</p><button class="detail-btn" data-index="'+projects.indexOf(p)+'">Ver detalhes <span>↗</span></button></div></article>').join("");
 document.querySelector(".empty").hidden=list.length>0;
}
document.querySelector(".filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;active=b.dataset.filter;render();document.querySelector('[data-filter="'+active+'"]').focus()});
cards.addEventListener("click",e=>{
 const b=e.target.closest("[data-index]");if(!b)return;
 const p=projects[Number(b.dataset.index)];
 document.querySelector("#detail-content").innerHTML='<div class="tag">'+p.category+'</div><h2>'+p.name+'<span style="color:#ad86ff">.</span></h2><p>'+p.description+'</p><p><strong>Tecnologias</strong><br>'+p.tech+'</p>'+(p.private?'':'<a class="primary" href="https://github.com/Maxborbadev/'+p.repo+'" target="_blank" rel="noopener noreferrer">Abrir no GitHub ↗</a>');
 dialog.showModal();
});
document.querySelector(".close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
const menu=document.querySelector(".menu"),nav=document.querySelector("#navigation");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Fechar menu":"Abrir menu")});
nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Abrir menu")}});
document.querySelector("#year").textContent=new Date().getFullYear();
render();

// A shaded, projected parametric knot.
const canvas=document.querySelector("#sculpture"),ctx=canvas.getContext("2d");
let angle=0;
const tau=Math.PI*2;
function draw(){
 const box=canvas.getBoundingClientRect(),w=box.width,h=box.height,dpr=Math.min(devicePixelRatio||1,2);
 if(!w||!h)return;
 canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);
 const scale=Math.min(w/7.7,h/6.1);
 function center(t){return [(2+0.72*Math.cos(3*t))*Math.cos(2*t),(2+0.72*Math.cos(3*t))*Math.sin(2*t),0.72*Math.sin(3*t)]}
 const sub=(a,b)=>a.map((v,i)=>v-b[i]);
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const norm=a=>{let l=Math.hypot(...a);return a.map(v=>v/l)};
 function rotate(p){
  let [x,y,z]=p;let a=.35+angle;[x,z]=[x*Math.cos(a)+z*Math.sin(a),-x*Math.sin(a)+z*Math.cos(a)];
  a=.55;[y,z]=[y*Math.cos(a)-z*Math.sin(a),y*Math.sin(a)+z*Math.cos(a)];
  a=-.34;return [x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),z];
 }
 function surface(t,v){
  const c=center(t),tan=norm(sub(center(t+.001),center(t-.001))),n=norm(cross(tan,[0,0,1])),b=norm(cross(tan,n));
  const rad=.43;
  return rotate(c.map((x,i)=>x+rad*(n[i]*Math.cos(v)+b[i]*Math.sin(v))));
 }
 const project=p=>[w*.5+p[0]*scale*(1+p[2]*.035),h*.49-p[1]*scale*(1+p[2]*.035)];
 const rows=190,cols=32,mesh=[];
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
  const t=i*tau/rows,v=j*tau/cols,dt=tau/rows,dv=tau/cols;
  const pts=[surface(t,v),surface(t+dt,v),surface(t+dt,v+dv),surface(t,v+dv)];
  const normal=norm(cross(sub(pts[1],pts[0]),sub(pts[3],pts[0])));
  const light=Math.abs(normal[0]*-.38+normal[1]*.52+normal[2]*.76);
  const shine=Math.pow(light,12),rim=Math.pow(1-Math.abs(normal[2]),2);
  const value=Math.min(1,.13+.48*light+.5*shine+.13*rim);
  mesh.push({pts:pts.map(project),z:pts.reduce((s,p)=>s+p[2],0)/4,value,shine,j});
 }
 mesh.sort((a,b)=>a.z-b.z);
 for(const f of mesh){
  const k=f.value,s=f.shine;
  const r=Math.round(38+170*k+39*s),g=Math.round(17+133*k+68*s),b=Math.round(82+170*k);
  ctx.beginPath();f.pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();
  ctx.fillStyle='rgb('+r+','+g+','+b+')';ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.55;ctx.stroke();
  if(f.j%4===0){ctx.beginPath();ctx.moveTo(...f.pts[0]);ctx.lineTo(...f.pts[1]);ctx.strokeStyle='rgba(222,194,255,.19)';ctx.lineWidth=.55;ctx.stroke()}
 }
}
new ResizeObserver(draw).observe(canvas);
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
 let frame=0,target=0;
 canvas.parentElement.addEventListener("pointermove",e=>{const r=canvas.getBoundingClientRect();target=((e.clientX-r.left)/r.width-.5)*.32;animate()});
 canvas.parentElement.addEventListener("pointerleave",()=>{target=0;animate()});
 function animate(){if(frame)return;frame=requestAnimationFrame(function step(){angle+=(target-angle)*.18;draw();if(Math.abs(target-angle)>.002)frame=requestAnimationFrame(step);else frame=0})}
}



