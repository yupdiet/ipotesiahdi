for(const s of document.querySelectorAll('.atl')){
  const D=JSON.parse(s.dataset.d),svg=s.querySelector('.palco>svg'),bt=[...s.querySelectorAll('.aree button')],ta=[...s.querySelectorAll('.tavole section')],
    no=[...s.querySelectorAll('.nomi')],le=[...s.querySelectorAll('.legenda li')],ic=le.map(e=>e.firstElementChild.textContent),su=bt[0].closest('.vista')?.lang||document.documentElement.lang,
    P=Math.PI/180,K=.6,W=su==='en'?['of','not documented']:['su','non documentata'];
  let h=[0,0,0,0,0,0,0],raf=0;
  const pt=(r,a,z)=>(r*Math.sin(a*P)).toFixed(1)+' '+(-r*Math.cos(a*P)*K-z).toFixed(1);
  const arco=(r,a,b,z)=>{const n=Math.max(2,Math.ceil(Math.abs(b-a)/5)),o=[];for(let i=0;i<=n;i++)o.push(pt(r,a+(b-a)*i/n,z));return o.join('L')};
  const mix=(a,b,k)=>'rgb('+a.map((x,i)=>Math.round(x+(b[i]-x)*k)).join()+')';
  const muro=(r,a,b,z,c)=>'<path d="M'+arco(r,a,b,0)+'L'+arco(r,b,a,z)+'Z" fill="'+c+'" stroke="'+c+'"/>';
  const fianco=(r,q,a,z,c)=>'<path d="M'+pt(r,a,0)+'L'+pt(q,a,0)+'L'+pt(q,a,z)+'L'+pt(r,a,z)+'Z" fill="'+c+'" stroke="'+c+'"/>';
  const spezza=(a,b)=>{const o=[];let x=a;for(const t of[90,270])if(t>x&&t<b){o.push([x,t]);x=t}o.push([x,b]);return o};
  const seg=(i)=>{const a=i*60+2,b=a+56,z=16+h[i]*46,k=Math.min(1,h[i]*16),R0=122,R1=236,m=(a+b)/2;
    const c1=mix([92,64,166],[255,240,210],k),c2=mix([52,30,108],[240,198,112],k),c3=mix([42,22,92],[214,168,78],k);let o='';
    o+=fianco(R0,R1,a,z,c3)+fianco(R0,R1,b,z,c3);
    for(const[x,y]of spezza(a,b)){const f=Math.cos((x+y)/2*P)<0;o+=f?muro(R1,x,y,z,c2):muro(R0,x,y,z,c3)}
    o+='<path d="M'+arco(R0,a,b,z)+'L'+arco(R1,b,a,z)+'Z" fill="'+c1+'"/>';
    const y=-179*Math.cos(m*P)*K-z,x=179*Math.sin(m*P);
    return o+'<text x="'+(x+(i%3===1?Math.sign(x)*9*(1-k):0)).toFixed(1)+'" y="'+(y+13-(i>0&&i<5?14*(1-k):0)).toFixed(1)+'" text-anchor="middle" font-size="37" fill="'+(k>.5?'#1d0b42':'#d3c5f5')+'">'+ic[i]+'</text>'};
  const giro=(a,b)=>{const z=8+h[6]*46,k=h[6];
    return '<path d="M'+arco(276,a,b,0)+'L'+arco(276,b,a,z)+'Z" fill="#45d0bd" fill-opacity="'+(.10+.16*k)+'"/><path d="M'+arco(276,a,b,z)+'" fill="none" stroke="'+mix([92,64,166],[69,208,189],k)+'" stroke-width="'+(11+7*k).toFixed(1)+'"/><path d="M'+arco(276,a,b,0)+'" fill="none" stroke="#45d0bd" stroke-opacity="'+(.2+.3*k)+'" stroke-width="3"/>'};
  const disegna=()=>{const y=-276*K*-1-(8+h[6]*46);
    svg.innerHTML=giro(-90,90)+[0,5,1,4,2,3].map(seg).join('')+giro(90,270)+
      '<rect x="-54" y="'+(y-25).toFixed(1)+'" width="108" height="50" rx="25" fill="'+mix([92,64,166],[69,208,189],Math.min(1,h[6]*5))+'"/><text x="0" y="'+(y+12).toFixed(1)+'" text-anchor="middle" font-size="34" fill="'+(h[6]>.2?'#1d0b42':'#e1d6fa')+'">'+ic[6]+'</text>'};
  const muovi=v=>{cancelAnimationFrame(raf);const h0=h.slice(),t0=performance.now();
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){h=v;return disegna()}
    const f=n=>{let fine=1;h=v.map((x,i)=>{let k=Math.min(1,Math.max(0,(n-t0-i*90)/750));if(k<1)fine=0;k=1-Math.pow(1-k,3);return h0[i]+(x-h0[i])*k});disegna();if(!fine)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
  bt.forEach((b,i)=>b.addEventListener('click',()=>{
    bt.forEach((o,j)=>{o.setAttribute('aria-pressed',i===j);ta[j].hidden=i!==j;no[j].hidden=i!==j});
    const n=D[i][7];le.forEach((e,j)=>{const c=D[i][j];e.className=c?'':'zero';e.lastElementChild.textContent=c?c+' '+W[0]+' '+n:W[1]});
    s.classList.add('scelta');spegni();muovi(D[i].slice(0,7).map((c,j)=>j===6?(c?Math.max(.18,c/D[i][7]):0):(c?1:0)));
    const p=s.querySelector('.palco');if(innerWidth<900||p.getBoundingClientRect().top>innerHeight*.55)p.scrollIntoView({block:'start'})}));
  const rid=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let ti=0,i0=-1;
  function spegni(){clearInterval(ti);ti=0;bt.forEach(o=>o.classList.remove('ev'))}
  const passo=()=>{i0=(i0+1)%bt.length;const i=i0,n=D[i][7];
    bt.forEach((o,j)=>o.classList.toggle('ev',i===j));
    le.forEach((e,j)=>{const c=D[i][j];e.className=c?'':'zero';e.lastElementChild.textContent=c?c+' '+W[0]+' '+n:W[1]});
    muovi(D[i].slice(0,7).map((c,j)=>j===6?(c?Math.max(.18,c/D[i][7]):0):(c?1:0)))};
  const avvia=()=>{if(ti||rid||s.classList.contains('scelta'))return;passo();ti=setInterval(passo,3000)};
  if(!rid&&'IntersectionObserver'in window)new IntersectionObserver(es=>{for(const e of es){
    if(s.classList.contains('scelta')){spegni();return}
    e.isIntersecting?avvia():spegni()}},{threshold:.3}).observe(s);
  disegna();
}
