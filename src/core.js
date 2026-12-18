/* Núcleo común de las apps Nexo: i18n ES/EN, helpers de DOM, almacenamiento, CSV. Sin dependencias. */
const C=(()=>{
  let lang='es';
  try{lang=localStorage.getItem('nexo_lang')||((navigator.language||'es').toLowerCase().startsWith('en')?'en':'es')}catch(e){}
  const D={es:{},en:{}};
  const add=d=>{for(const l in d)Object.assign(D[l],d[l])};
  const t=k=>(D[lang]&&D[lang][k])||D.es[k]||k;
  function h(tag,a,...ch){
    const e=document.createElement(tag);
    for(const k in (a||{})){
      const v=a[k];
      if(k==='on'){for(const ev in v)e.addEventListener(ev,v[ev])}
      else if(k==='class')e.className=v;
      else if(k==='value')e.value=v;
      else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v);
    }
    for(const c of ch.flat(3))if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(String(c)));
    return e;
  }
  const store={
    get(k,d){try{const v=localStorage.getItem('nexo_'+k);return v?JSON.parse(v):d}catch(e){return d}},
    set(k,v){try{localStorage.setItem('nexo_'+k,JSON.stringify(v))}catch(e){}}
  };
  const money=(n,cur)=>{try{return new Intl.NumberFormat(lang==='es'?'es-AR':'en-US',{style:'currency',currency:cur||'USD'}).format(n||0)}catch(e){return (cur||'')+' '+(n||0).toFixed(2)}};
  const round=n=>Math.round((+n||0)*100)/100;
  function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:type||'text/plain'}));a.download=name;a.click()}
  const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const field=(l,e)=>h('label',{class:'f'},h('span',{},l),e);
  const btn=(l,fn,cls)=>h('button',{type:'button',class:cls||'',on:{click:fn}},l);
  function inp(o,k,type,cb,attrs){
    const area=type==='area';
    const e=h(area?'textarea':'input',Object.assign({},area?{}:{type:type||'text'},attrs||{}));
    e.value=o[k]==null?'':o[k];
    e.addEventListener('input',()=>{o[k]=type==='number'?(e.value===''?'':+e.value):e.value;cb&&cb()});
    return e;
  }
  function sel(o,k,opts,cb){
    const e=h('select',{},opts.map(p=>h('option',{value:p[0]},p[1])));
    e.value=o[k];
    e.addEventListener('change',()=>{o[k]=e.value;cb&&cb()});
    return e;
  }
  /* CSV con comillas (RFC 4180 básico) */
  function parseCSV(text,delim){
    const rows=[];let row=[],cell='',q=false;
    delim=delim||detectDelim(text);
    for(let i=0;i<text.length;i++){
      const c=text[i];
      if(q){
        if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else q=false}
        else cell+=c;
      }else if(c==='"')q=true;
      else if(c===delim){row.push(cell);cell=''}
      else if(c==='\n'){row.push(cell);rows.push(row);row=[];cell=''}
      else if(c==='\r'){}
      else cell+=c;
    }
    if(cell!==''||row.length){row.push(cell);rows.push(row)}
    return rows;
  }
  function detectDelim(text){
    const first=text.split('\n')[0]||'';
    const cands=[',',';','\t','|'];
    let best=',',n=-1;
    for(const d of cands){const c=first.split(d).length;if(c>n){n=c;best=d}}
    return best;
  }
  function toCSV(rows,delim){
    delim=delim||',';
    return rows.map(r=>r.map(c=>{c=c==null?'':String(c);return (c.includes(delim)||c.includes('"')||c.includes('\n'))?'"'+c.replace(/"/g,'""')+'"':c}).join(delim)).join('\n');
  }
  return {add,t,h,store,money,round,download,esc,field,btn,inp,sel,parseCSV,toCSV,detectDelim,D,
    get lang(){return lang},
    setLang(l){lang=l;try{localStorage.setItem('nexo_lang',l)}catch(e){}}};
})();
