const APP=(()=>{
  C.add({es:{title:'Constructor de enlaces UTM',sub:'Armá enlaces de campaña con UTM sin errores, en lote y con historial. Todo queda en tu navegador.',foot:'Las etiquetas UTM se pasan a minúsculas y sin espacios para evitar datos duplicados en tus reportes.',
    url:'URL de destino',src:'Fuente (utm_source)',med:'Medio (utm_medium)',camp:'Campaña (utm_campaign)',term:'Término (utm_term, opcional)',cont:'Contenido (utm_content, opcional)',res:'Enlace generado',copy:'Copiar',save:'Guardar en el historial',hist:'Historial',clear:'Vaciar historial',bulk:'Generar en lote',bulkh:'Una fila por enlace: url;fuente;medio;campaña',bulkr:'Generar lote',dl:'Descargar CSV',err:'Falta una URL válida (https://...)',del:'Quitar'},
   en:{title:'UTM link builder',sub:'Build campaign links with UTM tags without mistakes, in bulk and with history. Everything stays in your browser.',foot:'UTM values are lowercased and spaces replaced to avoid duplicated data in your reports.',
    url:'Destination URL',src:'Source (utm_source)',med:'Medium (utm_medium)',camp:'Campaign (utm_campaign)',term:'Term (utm_term, optional)',cont:'Content (utm_content, optional)',res:'Generated link',copy:'Copy',save:'Save to history',hist:'History',clear:'Clear history',bulk:'Bulk generate',bulkh:'One row per link: url;source;medium;campaign',bulkr:'Generate batch',dl:'Download CSV',err:'A valid URL is required (https://...)',del:'Remove'}});
  const norm=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,'-');
  function build(o){
    let u;
    try{u=new URL(String(o.url||'').trim())}catch(e){return null}
    if(!/^https?:$/.test(u.protocol))return null;
    const m={source:o.src,medium:o.med,campaign:o.camp,term:o.term,content:o.cont};
    for(const k in m){const v=norm(m[k]);if(v)u.searchParams.set('utm_'+k,v)}
    return u.toString();
  }
  function bulk(text){
    return text.split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const p=l.split(';');return {fila:l,url:build({url:p[0],src:p[1],med:p[2],camp:p[3]})}});
  }
  function render(root){
    const S=Object.assign({url:'https://',src:'',med:'',camp:'',term:'',cont:''},C.store.get('utm_form',{}));
    let hist=C.store.get('utm_hist',[]);const B={t:''};
    const out=C.h('div',{class:'card'}),hbox=C.h('div',{class:'card'}),bbox=C.h('div');
    let cur=null;
    function drawH(){hbox.innerHTML='';hbox.append(C.h('h2',{},C.t('hist')),C.h('table',{},hist.map((u,i)=>C.h('tr',{},C.h('td',{style:'word-break:break-all'},u),C.h('td',{},C.btn(C.t('del'),()=>{hist.splice(i,1);C.store.set('utm_hist',hist);drawH()},'alt'))))),C.btn(C.t('clear'),()=>{hist=[];C.store.set('utm_hist',hist);drawH()},'alt'))}
    function refresh(){cur=build(S);C.store.set('utm_form',S);out.innerHTML='';out.append(C.h('h2',{},C.t('res')),cur?C.h('pre',{},cur):C.h('p',{class:'er'},C.t('err')),cur?C.h('div',{class:'bar'},C.btn(C.t('copy'),()=>navigator.clipboard&&navigator.clipboard.writeText(cur)),C.btn(C.t('save'),()=>{hist.unshift(cur);hist=hist.slice(0,50);C.store.set('utm_hist',hist);drawH()},'alt')):null)}
    const f=(k,l)=>C.field(C.t(l),C.inp(S,k,'text',refresh));
    const bt=C.inp(B,'t','area',null,{placeholder:C.t('bulkh'),style:'min-height:120px;font-family:monospace'});
    bbox.append(C.h('h2',{},C.t('bulk')),bt,C.btn(C.t('bulkr'),()=>{const r=bulk(B.t);const csv=C.toCSV([['fila','url']].concat(r.map(x=>[x.fila,x.url||''])),';');bbox.querySelector('pre')&&bbox.querySelector('pre').remove();bbox.append(C.h('pre',{},csv),C.btn(C.t('dl'),()=>C.download('utm-lote.csv',csv,'text/csv'),'alt'))}));
    root.append(C.h('div',{class:'card'},C.h('div',{class:'row'},f('url','url'),f('src','src'),f('med','med'),f('camp','camp'),f('term','term'),f('cont','cont'))),out,C.h('div',{class:'card'},bbox),hbox);
    refresh();drawH();
  }
  function test(){
    const f=[];
    const u=build({url:'https://ejemplo.com/pagina?x=1',src:'Newsletter',med:'Email Marketing',camp:'Lanzamiento Enero'});
    if(!u.includes('utm_source=newsletter'))f.push('source '+u);if(!u.includes('utm_medium=email-marketing'))f.push('medium');if(!u.includes('utm_campaign=lanzamiento-enero'))f.push('campaign');if(!u.includes('x=1'))f.push('conserva query');
    if(build({url:'no es url'})!==null)f.push('inválida');if(build({url:'javascript:alert(1)'})!==null)f.push('esquema');
    const b=bulk('https://a.com;x;y;z\nmal;x;y;z');if(b.length!==2||!b[0].url||b[1].url!==null)f.push('lote');
    return f;
  }
  return {render,test,build,bulk};
})();
