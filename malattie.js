for(const s of document.querySelectorAll('.mal')){
  const li=[...s.querySelectorAll('.elenco li')],q=s.querySelector('[type=search]'),x=s.querySelector('[type=checkbox]'),
    c=s.querySelector('.conta'),no=s.querySelector('.nessuna'),[u,m]=s.dataset.r.split('|'),
    en=document.documentElement.lang==='en',
    seg=[...s.querySelectorAll('.seg')],
    base=no.textContent.trim(),
    piu=en?' Or untick the box above.':' Oppure togli la spunta qui sopra.';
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

  const go=()=>{const w=nor(q.value).split(/\s+/);const vis=[];
    for(const e of li){const d=e.dataset,ok=w.every(k=>d.n.includes(k))&&(!x.checked||d.x==='1');e.hidden=!ok;if(ok)vis.push(e)}
    const n=vis.length;
    c.textContent=n+' '+(n===1?u:m);
    no.hidden=n>0;
    if(!n) no.textContent=base+(x.checked?piu:'');
    specchio(vis,!q.value.trim()&&!x.checked)};

  const chiudi=()=>{sg.hidden=true;sg.innerHTML=''};
  const scegli=nome=>{q.value=nome;chiudi();go();
    const t=nomi.find(o=>o.nome===nome);if(t&&!t.e.hidden)t.e.scrollIntoView({block:'center'});q.focus()};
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

  q.addEventListener('input',()=>{go();suggerisci()});
  q.addEventListener('keydown',e=>{if(e.key==='Escape')chiudi();
    if(e.key==='Enter'){const b=sg.querySelector('button');if(!sg.hidden&&b){b.click();e.preventDefault()}}});
  q.addEventListener('blur',()=>setTimeout(chiudi,160));
  x.addEventListener('change',()=>{chiudi();go()});

  /* l'elenco si apre sempre intero: nessun filtro arriva da fuori */
  go();
}
