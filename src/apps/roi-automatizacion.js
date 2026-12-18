const APP=(()=>{
  C.add({es:{title:'Calculadora de ROI de automatización',sub:'Poné tus tareas repetitivas y mirá cuánto tiempo y dinero te cuesta hacerlas a mano, y en cuántos meses se paga automatizarlas.',foot:'Estimación con tus propios datos; los resultados reales dependen de cada caso.',
    task:'Tarea',min:'Minutos por vez',freq:'Veces por mes',auto:'% automatizable',add:'Agregar tarea',del:'Quitar',cost:'Costo por hora de quien la hace',setup:'Costo único de automatizar',monthly:'Costo mensual de mantener la automatización',cur:'Moneda',
    res:'Resultado',hours:'Horas por mes hoy',saved:'Horas por mes que se ahorran',money:'Ahorro mensual',net:'Ahorro mensual neto',year:'Ahorro neto en 12 meses',pay:'Se paga en (meses)',never:'No se paga con estos datos',ex:'Ejemplo: cargar facturas a mano'},
   en:{title:'Automation ROI calculator',sub:'Enter your repetitive tasks and see how much time and money they cost by hand, and how many months automation takes to pay for itself.',foot:'Estimate based on your own data; real results depend on each case.',
    task:'Task',min:'Minutes each time',freq:'Times per month',auto:'% automatable',add:'Add task',del:'Remove',cost:'Hourly cost of the person doing it',setup:'One-time cost to automate',monthly:'Monthly cost to maintain the automation',cur:'Currency',
    res:'Result',hours:'Hours per month today',saved:'Hours saved per month',money:'Monthly savings',net:'Net monthly savings',year:'Net savings over 12 months',pay:'Pays back in (months)',never:'Does not pay back with these numbers',ex:'Example: entering invoices by hand'}});
  function calc(tasks,cost,setup,monthly){
    const hours=tasks.reduce((a,t)=>a+(+t.min||0)*(+t.freq||0)/60,0);
    const saved=tasks.reduce((a,t)=>a+(+t.min||0)*(+t.freq||0)/60*(+t.auto||0)/100,0);
    const money=saved*(+cost||0),net=money-(+monthly||0);
    return {hours:C.round(hours),saved:C.round(saved),money:C.round(money),net:C.round(net),year:C.round(net*12-(+setup||0)),payback:net>0?C.round((+setup||0)/net):null};
  }
  function render(root){
    const S=Object.assign({tasks:[{n:'',min:30,freq:20,auto:80}],cost:15,setup:300,monthly:20,cur:'USD'},C.store.get('roi',{}));
    const out=C.h('div',{class:'card'}),box=C.h('div');
    function refresh(){
      const r=calc(S.tasks,S.cost,S.setup,S.monthly);C.store.set('roi',S);out.innerHTML='';
      out.append(C.h('h2',{},C.t('res')),C.h('p',{},C.t('hours')+': '+r.hours),C.h('p',{},C.t('saved')+': '+r.saved),C.h('p',{},C.t('money')+': '+C.money(r.money,S.cur)),C.h('p',{},C.t('net')+': '+C.money(r.net,S.cur)),C.h('div',{class:'big '+(r.year>0?'ok':'er')},C.t('year')+': '+C.money(r.year,S.cur)),C.h('div',{class:'big'},C.t('pay')+': '+(r.payback==null?C.t('never'):r.payback)));
    }
    function draw(){
      box.innerHTML='';
      box.append(C.h('table',{},C.h('tr',{},C.h('th',{},C.t('task')),C.h('th',{},C.t('min')),C.h('th',{},C.t('freq')),C.h('th',{},C.t('auto')),C.h('th',{})),
        S.tasks.map((t,ix)=>C.h('tr',{},C.h('td',{},C.inp(t,'n','text',refresh,{placeholder:C.t('ex')})),C.h('td',{},C.inp(t,'min','number',refresh)),C.h('td',{},C.inp(t,'freq','number',refresh)),C.h('td',{},C.inp(t,'auto','number',refresh)),C.h('td',{},C.btn(C.t('del'),()=>{S.tasks.splice(ix,1);if(!S.tasks.length)S.tasks.push({n:'',min:0,freq:0,auto:0});draw();refresh()},'alt'))))),
        C.btn(C.t('add'),()=>{S.tasks.push({n:'',min:30,freq:10,auto:80});draw()}));
    }
    root.append(C.h('div',{class:'card'},box,C.h('div',{class:'row'},C.field(C.t('cost'),C.inp(S,'cost','number',refresh)),C.field(C.t('setup'),C.inp(S,'setup','number',refresh)),C.field(C.t('monthly'),C.inp(S,'monthly','number',refresh)),C.field(C.t('cur'),C.sel(S,'cur',[['USD','USD'],['EUR','EUR'],['ARS','ARS'],['MXN','MXN'],['COP','COP'],['CLP','CLP']],refresh)))),out);
    draw();refresh();
  }
  function test(){
    const f=[];
    const r=calc([{min:30,freq:20,auto:80}],15,300,20);
    // horas=10 ; ahorradas=8 ; dinero=120 ; neto=100 ; año=1200-300=900 ; payback=3
    if(r.hours!==10)f.push('hours '+r.hours);if(r.saved!==8)f.push('saved '+r.saved);if(r.money!==120)f.push('money '+r.money);if(r.net!==100)f.push('net '+r.net);if(r.year!==900)f.push('year '+r.year);if(r.payback!==3)f.push('payback '+r.payback);
    if(calc([{min:10,freq:1,auto:100}],1,100,50).payback!==null)f.push('payback neg');
    return f;
  }
  return {render,test,calc};
})();
