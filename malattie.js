for(const s of document.querySelectorAll('.mal')){
  const li=[...s.querySelectorAll('.elenco li')],q=s.querySelector('[type=search]'),
    c=s.querySelector('.conta'),no=s.querySelector('.nessuna'),[u,m]=s.dataset.r.split('|'),
    en=document.documentElement.lang==='en',
    seg=[...s.querySelectorAll('.seg')];
  const nor=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();

  /* elenco dei nomi suggeriti sotto il campo */
  const sg=document.createElement('div');
  sg.className='sugg'; sg.hidden=true; sg.setAttribute('role','listbox');
  sg.setAttribute('aria-label',en?'Suggestions':'Suggerimenti');
  q.insertAdjacentElement('afterend',sg);
  const soloNome=e=>{const t=e.querySelector('.nm').cloneNode(true);t.querySelectorAll('em,svg').forEach(o=>o.remove());return t.textContent.trim()};
  const nomi=li.map(e=>({e,nome:soloNome(e),n:e.dataset.n}));

  /* le due righe in alto fotografano ciò che l'elenco mostra */
  const specchio=(vis,tutto)=>{
    const ag=new Set(),am=new Set();
    if(!tutto) for(const e of vis){ag.add(e.dataset.g);for(const k of (e.dataset.m||'').split(' '))if(k)am.add(k)}
    for(const o of seg){const v=o.dataset.v,on=!tutto&&(ag.has(v)||am.has(v));o.classList.toggle('on',on)}};

  /* la malattia scelta fra i suggerimenti: l'elenco mostra lei sola */
  let scelta=null;

  const go=()=>{const w=nor(q.value).split(/\s+/);const vis=[];
    for(const e of li){const ok=scelta?e===scelta:w.every(k=>e.dataset.n.includes(k));e.hidden=!ok;if(ok)vis.push(e)}
    const n=vis.length;
    c.textContent=n+' '+(n===1?u:m);
    no.hidden=n>0;
    specchio(vis,!q.value.trim())};

  const chiudi=()=>{sg.hidden=true;sg.innerHTML=''};
  const scegli=nome=>{const t=nomi.find(o=>o.nome===nome);
    q.value=nome;scelta=t?t.e:null;chiudi();go();
    if(t&&!t.e.hidden)t.e.scrollIntoView({block:'center'});q.focus()};
  const suggerisci=()=>{const v=nor(q.value);
    if(v.length<2){chiudi();return}
    const vis=nomi.filter(o=>o.n.includes(v)&&!o.e.hidden);
    const ini=vis.filter(o=>nor(o.nome).startsWith(v)),poi=vis.filter(o=>!nor(o.nome).startsWith(v));
    const el=[...ini,...poi].slice(0,8);
    if(!el.length||(el.length===1&&nor(el[0].nome)===v)){chiudi();return}
    sg.innerHTML=el.map(o=>{const i=nor(o.nome).indexOf(v),a=o.nome.slice(0,i),b=o.nome.slice(i,i+v.length),d=o.nome.slice(i+v.length);
      return '<button type="button" role="option">'+(i<0?o.nome:a+'<mark>'+b+'</mark>'+d)+'</button>'}).join('');
    sg.hidden=false;
    sg.querySelectorAll('button').forEach((b,i)=>b.addEventListener('click',()=>scegli(el[i].nome)))};

  q.addEventListener('input',()=>{scelta=null;go();suggerisci()});
  q.addEventListener('keydown',e=>{if(e.key==='Escape')chiudi();
    if(e.key==='Enter'){const b=sg.querySelector('button');if(!sg.hidden&&b){b.click();e.preventDefault()}}});
  q.addEventListener('blur',()=>setTimeout(chiudi,160));

  /* l'elenco si apre sempre intero: nessun filtro arriva da fuori */
  go();
}

/* «Vedile nell'elenco completo»: le malattie dell'area arrivano sopra, l'elenco completo resta sotto */
(function(){
  const sez=document.querySelector('.mal'); if(!sez) return;
  const bott=[...document.querySelectorAll('.nomi > a[href="#elenco"]')]; if(!bott.length) return;
  const en=document.documentElement.lang==='en';
  const li=[...sez.querySelectorAll('.elenco li')];
  const cap=sez.querySelector('.cap');
  const nomiArea=[...sez.querySelectorAll('[data-f=g] .seg')].map(s=>{
    const b=s.querySelector('b'), t=s.textContent.replace(b.textContent,'').trim();
    return {num:b.textContent.trim(), nome:t};
  });
  if(nomiArea.length<bott.length) return;

  const est=document.createElement('section');
  est.className='band estratto'; est.id='estratto'; est.hidden=true;
  est.innerHTML='<div class="in"><div class="capo"><span class="bollo"></span><h2></h2></div>'
    +'<div class="righe"></div>'
    +'<button type="button" class="chiudi"></button></div>';
  sez.parentNode.insertBefore(est,sez);
  const tit=est.querySelector('h2'), bollo=est.querySelector('.bollo'),
        righe=est.querySelector('.righe'), chiudi=est.querySelector('.chiudi');
  chiudi.textContent=en?'Back to the six areas':'Torna alle sei aree';

  let origine=null, spinto=false;
  const nascondi=()=>{est.hidden=true; righe.innerHTML=''};
  const vaiAllOrigine=()=>{const t=origine; if(!t) return;
    const y=t.getBoundingClientRect().top+window.scrollY-110;
    window.scrollTo({top:y>0?y:0})};
  /* indietro: il pulsante e la freccia del browser riportano dove si era */
  const torna=()=>{if(spinto){history.back();return} nascondi(); vaiAllOrigine()};
  chiudi.addEventListener('click',torna);
  window.addEventListener('popstate',()=>{spinto=false;
    if(!est.hidden){nascondi(); vaiAllOrigine();
      setTimeout(vaiAllOrigine,60); setTimeout(vaiAllOrigine,220)}});
  const q=sez.querySelector('[type=search]');
  if(q) q.addEventListener('input',()=>{if(q.value.trim())nascondi()});

  bott.forEach((a,i)=>{
    const n=String(i+1);
    a.addEventListener('click',e=>{
      e.preventDefault();
      const mie=li.filter(x=>(x.dataset.g||'').split(' ').includes(n));
      if(!mie.length){document.getElementById('elenco').scrollIntoView({block:'start'});return}
      const area=nomiArea[i];
      const nome=area.nome.charAt(0).toLowerCase()+area.nome.slice(1);
      bollo.textContent=area.num;
      tit.innerHTML=en
        ?'<span class="n">'+mie.length+'</span> diseases of area '+area.num+': '+nome
        :'<span class="n">'+mie.length+'</span> malattie dell\'area '+area.num+': '+nome;
      righe.innerHTML='';
      if(cap) righe.appendChild(cap.cloneNode(true));
      const ul=document.createElement('ul'); ul.className='elenco';
      for(const x of mie){const c=x.cloneNode(true); c.hidden=false; ul.appendChild(c)}
      righe.appendChild(ul);
      est.hidden=false; origine=a.closest('section')||a;
      if(!spinto){try{history.pushState({ahdi:'estratto'},'')}catch(e){} spinto=true}
      requestAnimationFrame(()=>{const y=est.getBoundingClientRect().top+window.scrollY-72;
        window.scrollTo({top:y>0?y:0})});
    });
  });
})();
