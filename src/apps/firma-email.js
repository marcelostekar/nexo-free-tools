const APP=(()=>{
  C.add({es:{title:'Generador de firma de correo',sub:'Creá una firma de correo profesional en HTML, compatible con Gmail y Outlook, y copiala con un clic.',foot:'Pegá la firma en la configuración de tu correo. El logo debe estar en una URL pública https.',
    name:'Nombre',role:'Cargo',co:'Empresa',phone:'Teléfono',mail:'Correo',web:'Sitio web',logo:'URL del logo (opcional, https)',color:'Color principal',prev:'Vista previa',copy:'Copiar firma (HTML)',copied:'Copiada',dl:'Descargar .html',ai:'Agregar aviso: "Mensaje confidencial"',conf:'Este mensaje es confidencial. Si lo recibiste por error, avisá al remitente y eliminalo.'},
   en:{title:'Email signature generator',sub:'Create a professional HTML email signature that works in Gmail and Outlook, and copy it with one click.',foot:'Paste the signature into your email settings. The logo must be on a public https URL.',
    name:'Name',role:'Role',co:'Company',phone:'Phone',mail:'Email',web:'Website',logo:'Logo URL (optional, https)',color:'Accent color',prev:'Preview',copy:'Copy signature (HTML)',copied:'Copied',dl:'Download .html',ai:'Add notice: "Confidential message"',conf:'This message is confidential. If you received it by mistake, please notify the sender and delete it.'}});
  const safeColor=c=>/^#[0-9a-fA-F]{6}$/.test(c||'')?c:'#2f6bff';
  const safeUrl=u=>/^https:\/\/[^\s"'<>]+$/.test(u||'')?u:'';
  function sig(o,conf){
    const e=C.esc,c=safeColor(o.color),logo=safeUrl(o.logo),web=safeUrl(o.web.startsWith('http')?o.web:(o.web?'https://'+o.web:''));
    const line=(s)=>s?'<div style="font:13px Arial,Helvetica,sans-serif;color:#444;margin:2px 0">'+s+'</div>':'';
    return '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr>'
      +(logo?'<td style="padding-right:14px;vertical-align:top"><img src="'+e(logo)+'" alt="'+e(o.co)+'" width="72" style="display:block;border:0;max-width:72px"></td>':'')
      +'<td style="border-left:3px solid '+c+';padding-left:14px;vertical-align:top">'
      +'<div style="font:bold 16px Arial,Helvetica,sans-serif;color:#111">'+e(o.name)+'</div>'
      +line(e([o.role,o.co].filter(Boolean).join(' · ')))
      +line(o.phone?'<a href="tel:'+e(o.phone.replace(/[^+\d]/g,''))+'" style="color:#444;text-decoration:none">'+e(o.phone)+'</a>':'')
      +line(o.mail?'<a href="mailto:'+e(o.mail)+'" style="color:'+c+';text-decoration:none">'+e(o.mail)+'</a>':'')
      +line(web?'<a href="'+e(web)+'" style="color:'+c+';text-decoration:none">'+e(web.replace(/^https:\/\//,''))+'</a>':'')
      +'</td></tr></table>'
      +(conf?'<div style="font:11px Arial,Helvetica,sans-serif;color:#888;margin-top:10px;max-width:480px">'+e(conf)+'</div>':'');
  }
  function render(root){
    const S=Object.assign({name:'',role:'',co:'',phone:'',mail:'',web:'',logo:'',color:'#2f6bff',ai:'0'},C.store.get('firma',{}));
    const pv=C.h('div',{class:'card',style:'background:#fff'});let html='';
    function refresh(){html=sig(S,S.ai==='1'?C.t('conf'):'');pv.innerHTML=html;C.store.set('firma',S)}
    const f=(k,l,t)=>C.field(C.t(l),C.inp(S,k,t||'text',refresh));
    const cb=C.btn(C.t('copy'),async()=>{try{await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([html],{type:'text/html'}),'text/plain':new Blob([html],{type:'text/plain'})})])}catch(e){navigator.clipboard&&navigator.clipboard.writeText(html)}cb.textContent=C.t('copied')});
    root.append(C.h('div',{class:'card'},C.h('div',{class:'row'},f('name','name'),f('role','role'),f('co','co'),f('phone','phone'),f('mail','mail'),f('web','web'),f('logo','logo'),f('color','color','color'),C.field(C.t('ai'),C.sel(S,'ai',[['0','No'],['1',C.lang==='es'?'Sí':'Yes']],refresh)))),C.h('h2',{},C.t('prev')),pv,C.h('div',{class:'bar'},cb,C.btn(C.t('dl'),()=>C.download('firma.html',html,'text/html'),'alt')));
    refresh();
  }
  function test(){
    const f=[];
    const h=sig({name:'Ana <b>Pérez</b>',role:'CTO',co:'Acme',phone:'+54 11 5555-1234',mail:'ana@acme.com',web:'acme.com',logo:'javascript:alert(1)',color:'red'},'');
    if(h.includes('<b>Pérez</b>'))f.push('XSS nombre');if(!h.includes('&lt;b&gt;'))f.push('escape');if(h.includes('javascript:'))f.push('logo inseguro');if(!h.includes('#2f6bff'))f.push('color por defecto');
    if(!h.includes('tel:+541155551234'))f.push('tel');if(!h.includes('href="https://acme.com"'))f.push('web https');
    const g=sig({name:'X',role:'',co:'',phone:'',mail:'',web:'',logo:'https://acme.com/l.png',color:'#112233'},'aviso');
    if(!g.includes('<img src="https://acme.com/l.png"'))f.push('logo ok');if(!g.includes('aviso'))f.push('aviso');
    return f;
  }
  return {render,test,sig};
})();
