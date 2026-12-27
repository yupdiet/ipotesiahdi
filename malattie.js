for(const s of document.querySelectorAll('.mal')){
  const li=[...s.querySelectorAll('.elenco li')],q=s.querySelector('[type=search]'),x=s.querySelector('[type=checkbox]'),
    c=s.querySelector('.conta'),no=s.querySelector('.nessuna'),[u,m]=s.dataset.r.split('|'),f={g:'',m:''},
    en=document.documentElement.lang==='en',
    T=en?{azzera:'Clear the filters',sugg:'Suggestions',nulla:'No match'}:{azzera:'Azzera i filtri',sugg:'Suggerimenti',nulla:'Nessuna corrispondenza'};
  const nor=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();

  /* pulsante che riporta l'elenco allo stato iniziale */
  const az=document.createElement('button');
  az.type='button'; az.className='azzera'; az.textContent=T.azzera; az.hidden=true;
  c.insertAdjacentElement('afterend',az);
  const az2=az.cloneNode(true); no.appendChild(document.createTextNode(' ')); no.appendChild(az2);

  /* elenco dei suggerimenti sotto il campo */
  const sg=document.createElement('div');
  sg.className='sugg'; sg.hidden=true; sg.setAttribute('role','listbox'); sg.setAttribute('aria-label',T.sugg);
  q.insertAdjacentElement('afterend',sg);
  const soloNome=e=>{const t=e.querySelector('.nm').cloneNode(true);t.querySelectorAll('em,svg').forEach(o=>o.remove());return t.textContent.trim()};
  const nomi=li.map(e=>({e,nome:soloNome(e),n:e.dataset.n}));

  const attivi=()=>!!(q.value.trim()||f.g||f.m||x.checked);
  const go=()=>{const w=nor(q.value).split(/\s+/);let n=0;
    for(const e of li){const d=e.dataset,ok=w.every(k=>d.n.includes(k))&&(!f.g||d.g.split(' ').includes(f.g))&&(!f.m||d.m.split(' ').includes(f.m))&&(!x.checked||d.x==='1');e.hidden=!ok;n+=ok}
    c.textContent=n+' '+(n===1?u:m);no.hidden=n>0;az.hidden=az2.hidden=!attivi()};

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
  x.addEventListener('change',go);

  for(const k of s.querySelectorAll('fieldset'))k.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    f[k.dataset.f]=b.dataset.v;for(const o of k.querySelectorAll('button'))o.setAttribute('aria-pressed',o===b);chiudi();go()});

  const azzera=()=>{q.value='';x.checked=false;f.g='';f.m='';
    for(const k of s.querySelectorAll('fieldset'))k.querySelectorAll('button').forEach(o=>o.setAttribute('aria-pressed',o.dataset.v===''));
    chiudi();go();s.querySelector('h2')?.scrollIntoView({block:'start'})};
  az.addEventListener('click',azzera);az2.addEventListener('click',azzera);

  /* l'elenco si apre sempre azzerato: nessun filtro arriva da fuori */
  go();

  const bg=v=>s.querySelector('[data-f=g] [data-v="'+v+'"]')?.click();
  document.addEventListener('click',e=>{const a=e.target.closest('a[data-g]');if(a&&a.getAttribute('href')==='#'+s.id){q.value='';x.checked=false;chiudi();bg(a.dataset.g)}});
}
