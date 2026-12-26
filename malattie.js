for(const s of document.querySelectorAll('.mal')){
  const li=[...s.querySelectorAll('.elenco li')],q=s.querySelector('[type=search]'),x=s.querySelector('[type=checkbox]'),
    c=s.querySelector('.conta'),no=s.querySelector('.nessuna'),[u,m]=s.dataset.r.split('|'),f={g:'',m:''};
  const nor=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const go=()=>{const w=nor(q.value).split(/\s+/);let n=0;
    for(const e of li){const d=e.dataset,ok=w.every(k=>d.n.includes(k))&&(!f.g||d.g.split(' ').includes(f.g))&&(!f.m||d.m.split(' ').includes(f.m))&&(!x.checked||d.x==='1');e.hidden=!ok;n+=ok}
    c.textContent=n+' '+(n===1?u:m);no.hidden=n>0};
  q.addEventListener('input',go);x.addEventListener('change',go);
  for(const k of s.querySelectorAll('fieldset'))k.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    f[k.dataset.f]=b.dataset.v;for(const o of k.querySelectorAll('button'))o.setAttribute('aria-pressed',o===b);go()});
  const w0=new URLSearchParams(location.search),bg=v=>s.querySelector('[data-f=g] [data-v="'+v+'"]')?.click();if(w0.get('q'))q.value=w0.get('q');go();if(w0.get('g'))bg(w0.get('g'));
  document.addEventListener('click',e=>{const a=e.target.closest('a[data-g]');if(a&&a.getAttribute('href')==='#'+s.id){q.value='';x.checked=false;bg(a.dataset.g)}});
}
