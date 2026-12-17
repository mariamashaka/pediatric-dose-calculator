const T={
en:{title:'Pediatric Drug Calculator',sub:'',changeDrug:'← Drugs',simple:'Simple',det:'Detailed',
 s1:'Child',w:'Weight (kg)',age:'Age',a6w:'Under 6 weeks',a6p:'6 weeks and older',
 next:'Next',back:'Back',s3:'Dose',s4:'Form',s5:'Result',sd:'Dose',di:'What are you treating?',do:'Choose a scheme',
 range:'Usual range',once:'once a day',mgkg:'Dose (mg/kg)',mgkgph:'Enter mg/kg',load:'Higher dose on day 1, then lower',mgkg2:'Dose from day 2 (mg/kg)',
 days:'Days (optional)',onceLine:'Given once a day.',
 conc:'Syrup concentration',custom:'Custom…',cmg:'mg',cml:'in ml',tab:'Tablet strength',ctab:'Tablet strength, mg',susp:'Syrup',tabl:'Tablets',
 calc:'Calculate',again:'New calculation',ml:'ml',mg:'mg',days_:'days',dayLbl:'Day',
 dose:'Dose (mg/kg)',
 w_err:'Enter weight between 0.5 and 120 kg.',n_err:'Enter a dose in mg/kg.',c_err:'Enter the strength and the volume.',
 pyl:'Under 6 weeks: azithromycin may increase the risk of infantile pyloric stenosis. Use only if needed; there is no azithromycin scheme in the neonatal STG.',
 goDet:'Need the condition, severity or sources? The Detailed tab shows them.',goBtn:'Open Detailed',
 more:'Need more detail (condition, severity, sources)? Open the Detailed tab.',
 split:'tablet(s)',cap:'capped at the maximum for this scheme',single:'single dose',fixed:'fixed dose',
 courseMl:'Course total',courseTab:'Course total',
 w_hi:'Above the usual {lo}–{hi} mg/kg range. Check the dose.',w_max:'Above {max} mg per dose. A maximum of {max} mg is usual; 1 g only in single-dose schemes.',
 legend:'STG 2026 = national STG-NEMLIT 7th edition (main source). STG 2017 = Children and Adolescents (not proofread: check). WHO = Pocket Book. Draft = from outside the project files, to be confirmed.',
 pg:'p.',noPage:'',fixedDose:'fixed dose'},
sw:{title:'Kikokotoo cha Dozi za Watoto',sub:'',changeDrug:'← Dawa',simple:'Rahisi',det:'Kina',
 s1:'Mtoto',w:'Uzito (kg)',age:'Umri',a6w:'Chini ya wiki 6',a6p:'Wiki 6 na zaidi',
 next:'Endelea',back:'Rudi',s3:'Dozi',s4:'Aina ya dawa',s5:'Matokeo',sd:'Dozi',di:'Unatibu nini?',do:'Chagua mpango',
 range:'Kiwango cha kawaida',once:'mara moja kwa siku',mgkg:'Dozi (mg/kg)',mgkgph:'Weka mg/kg',load:'Dozi kubwa siku ya 1, kisha ndogo',mgkg2:'Dozi kuanzia siku ya 2 (mg/kg)',
 days:'Siku (si lazima)',onceLine:'Hutolewa mara moja kwa siku.',
 conc:'Nguvu ya sirapu',custom:'Nyingine…',cmg:'mg',cml:'katika ml',tab:'Nguvu ya kidonge',ctab:'Nguvu ya kidonge, mg',susp:'Sirapu',tabl:'Vidonge',
 calc:'Kokotoa',again:'Hesabu mpya',ml:'ml',mg:'mg',days_:'siku',dayLbl:'Siku',
 dose:'Dozi (mg/kg)',
 w_err:'Weka uzito kati ya kg 0.5 na 120.',n_err:'Weka dozi kwa mg/kg.',c_err:'Weka nguvu na ujazo.',
 pyl:'Chini ya wiki 6: azithromycin inaweza kuongeza hatari ya pyloric stenosis. Tumia ikibidi tu; mwongozo wa watoto wachanga hauna mpango wa azithromycin.',
 goDet:'Unahitaji ugonjwa, ukali au vyanzo? Kichupo cha Kina kinaonyesha.',goBtn:'Fungua Kina',
 more:'Unahitaji maelezo zaidi (ugonjwa, ukali, vyanzo)? Fungua kichupo cha Kina.',
 split:'kidonge',cap:'imefikia kiwango cha juu cha mpango huu',single:'dozi moja',fixed:'dozi maalum',
 courseMl:'Jumla ya tiba',courseTab:'Jumla ya tiba',
 w_hi:'Juu ya kiwango cha kawaida cha {lo}–{hi} mg/kg. Angalia dozi.',w_max:'Zaidi ya {max} mg kwa dozi. Kiwango cha juu cha kawaida ni {max} mg; 1 g kwa dozi moja tu.',
 legend:'STG 2026 = STG-NEMLIT toleo la 7 (chanzo kikuu). STG 2017 = Watoto na Vijana (haikuhakikiwa vizuri: angalia). WHO = Pocket Book. Rasimu = kutoka nje ya mafaili ya mradi, kuthibitishwa.',
 pg:'uk.',noPage:'',fixedDose:'dozi maalum'}
};
const SRC={stg2026:'STG 2026',stg2017:'STG 2017',who:'WHO',draft:'Draft'};
let L='en';try{L=localStorage.getItem('lang')==='sw'?'sw':'en'}catch(e){}
let D=null,S={mode:'simple',form:'susp'};
const DRUG=document.body.dataset.drug;
const $=id=>document.getElementById(id),t=k=>T[L][k];
const r1=x=>Math.round(x*10)/10;
const pyl=()=>D&&D.warnings&&D.warnings.young?nm(D.warnings.young):'';
const fmt=(s)=>s.replace(/\{lo\}/g,D.simple.low).replace(/\{hi\}/g,D.simple.high).replace(/\{max\}/g,D.simple.maxUsualMg);
const nm=o=>(o&&(o[L]||o.en))||'';

function render(){
 document.documentElement.lang=L;
 const set=(id,k)=>{$(id).textContent=t(k)};
 set('t-title','title');$('t-sub').textContent=D?D.name[L]:'';set('bdrug','changeDrug');set('tab-simple','simple');set('tab-det','det');
 set('t-s1','s1');set('t-w','w');set('t-age','age');set('n1','next');
 set('t-sd','sd');set('t-di','di');set('t-do','do');set('t-s3','s3');set('t-s4','s4');set('t-s5','s5');
 set('t-mgkg','mgkg');set('t-load','load');set('t-mgkg2','mgkg2');set('t-days','days');
 ['bd','bi','bo','b3','b4','b5'].forEach(i=>set(i,'back'));
 set('nd','next');set('n3','next');set('n4','calc');set('again','again');
 set('t-conc','conc');set('t-cmg','cmg');set('t-cml','cml');set('t-tab','tab');set('t-ctab','ctab');
 set('f-susp','susp');set('f-tab','tabl');
 $('mgkg').placeholder=t('mgkgph');
 $('onceline').textContent=t('onceLine');
 $('more').textContent=t('more');
 $('legend').textContent=t('legend');
 $('goDet').innerHTML=t('goDet')+'<button type="button" id="goBtn">'+t('goBtn')+' →</button>';
 $('goBtn').onclick=()=>setMode('det');
 const keep=$('age').value;$('age').innerHTML='';
 [['6p','a6p'],['6w','a6w']].forEach(([v,k])=>{const o=document.createElement('option');o.value=v;o.textContent=t(k);$('age').appendChild(o)});
 $('age').value=keep||'6p';
 $('l-en').classList.toggle('on',L==='en');$('l-sw').classList.toggle('on',L==='sw');
 if(D){
  const r=D.range;
  $('rangeline').innerHTML=D.name[L]+': <b>'+D.simple.low+'–'+D.simple.high+' mg/kg</b> '+t('once')+' <span>('+nm(D.dependsOn)+')</span>';
  fillForms();buildIndications();
  if($('do').classList.contains('active'))buildOptions();
  if($('s3').classList.contains('active'))buildDoseBox(true);
  if($('s5').classList.contains('active'))showResult();
 }
 $('pyl').innerHTML=S.age==='6w'?'<div class="warn">'+pyl()+'</div>':'';
}
function fillForms(){
 const c=$('conc');const cur=c.value;c.innerHTML='';
 D.formulations.suspension.forEach((f,i)=>{const o=document.createElement('option');o.value=i;o.textContent=f.note;c.appendChild(o)});
 const o=document.createElement('option');o.value='custom';o.textContent=t('custom');c.appendChild(o);
 if(cur)c.value=cur;
 $('custom').style.display=c.value==='custom'?'block':'none';
 const tb=$('tabmg');const ct=tb.value;tb.innerHTML='';
 D.formulations.tablet.forEach((f,i)=>{const o=document.createElement('option');o.value=i;o.textContent=f.note;tb.appendChild(o)});
 const oc=document.createElement('option');oc.value='custom';oc.textContent=t('custom');tb.appendChild(oc);
 if(ct)tb.value=ct;
 $('customtab').style.display=tb.value==='custom'?'block':'none';
}
function show(id){document.querySelectorAll('.step').forEach(s=>s.classList.remove('active'));$(id).classList.add('active');window.scrollTo(0,0)}
function setMode(m){
 S.mode=m;
 $('tab-simple').classList.toggle('on',m==='simple');$('tab-det').classList.toggle('on',m==='det');
 $('tab-det').classList.remove('glow');
 if(S.weight){S.age=$('age').value;$('pyl').innerHTML=S.age==='6w'?'<div class="warn">'+pyl()+'</div>':'';
  if(m==='simple')show('sd');else show('di')}
 else show('s1');
}

/* ---------- detailed ---------- */
function buildIndications(){
 const box=$('indlist');box.innerHTML='';
 D.indications.forEach(ind=>{
  const b=document.createElement('button');b.className='opt';b.innerHTML='<b>'+nm(ind.name)+'</b>';
  b.onclick=()=>{S.ind=ind;buildOptions();show('do')};box.appendChild(b);
 });
}
function srcTags(o){
 return o.sources.map(s=>'<span class="src '+s.status+'">'+SRC[s.status]+(s.page?' · '+t('pg')+s.page:'')+'</span>').join('');
}
function buildOptions(){
 const ind=S.ind;if(!ind)return;
 const info=$('indinfo');
 if(ind.info){info.style.display='block';info.textContent=nm(ind.info)}else info.style.display='none';
 const box=$('optlist');box.innerHTML='';
 ind.options.forEach(o=>{
  const b=document.createElement('button');b.className='opt';
  b.innerHTML='<b>'+nm(o.label)+'</b>'+srcTags(o)+(o.sources[0]&&o.sources[0].status==='draft'?'':'');
  b.onclick=()=>{S.scheme=o;buildDoseBox();show('s3')};
  box.appendChild(b);
 });
}
function buildDoseBox(keep){
 const s=S.scheme;if(!s)return;
 const vals=keep?[...document.querySelectorAll('#dosebox input')].map(i=>i.value):null;
 const box=$('dosebox');box.innerHTML='';
 const head=document.createElement('div');head.className='info';
 head.innerHTML='<b>'+nm(S.ind.name)+'</b><br>'+nm(s.label)+'<br>'+srcTags(s);box.appendChild(head);
 if(s.warn){const w=document.createElement('div');w.className='warn';w.textContent=nm(s.warn);box.appendChild(w)}
 if(s.bands||s.phases[0].fixedMg){
  const d=document.createElement('div');d.className='hint';
  d.textContent=s.bands?nm(s.note):(s.phases[0].fixedMg+' mg · '+(s.phases[0].days>1?s.phases[0].days+' '+t('days_'):t('single')));
  box.appendChild(d);
 }else{
  s.phases.forEach((p,i)=>{
   const lab=document.createElement('label');lab.className='l';
   lab.textContent=t('dose')+(s.phases.length>1?' — '+(i===0?t('dayLbl')+' 1':t('dayLbl')+' 2–'+(1+p.days)):'');
   const inp=document.createElement('input');inp.type='number';inp.step='0.5';inp.min='0.5';inp.inputMode='decimal';
   inp.value=vals?vals[i]:p.mgkg;
   box.appendChild(lab);box.appendChild(inp);
  });
  const o=document.createElement('div');o.className='dep';
  o.textContent=t('once')+(s.phases[0].maxMg?' · max '+s.phases[0].maxMg+' mg':'')+(s.phases[0].days?' · '+s.phases.reduce((a,p)=>a+p.days,0)+' '+t('days_'):'');
  box.appendChild(o);
  if(s.note){const d=document.createElement('div');d.className='note';d.textContent=nm(s.note);box.appendChild(d)}
 }
}

/* ---------- engine ---------- */
function calcPhases(scheme,weight,mgkgList){
 return scheme.phases.map((p,i)=>{
  let mg,capped=false;
  if(scheme.bands){const b=scheme.bands.find(b=>weight<=b.upTo);mg=b.mg!==undefined?b.mg:b.mgkg*weight}
  else if(p.fixedMg){mg=p.fixedMg}
  else{mg=mgkgList[i]*weight;if(p.maxMg&&mg>p.maxMg){mg=p.maxMg;capped=true}}
  return {mg,days:p.days,capped,single:!!(scheme.bands||p.fixedMg)&&p.days===1||(p.days===1&&scheme.phases.length===1)};
 });
}
function formulation(){
 if(S.form==='tab'){const v=$('tabmg').value;if(v==='custom')return {type:'tab',mg:+$('ctab').value,split:0.5};const f=D.formulations.tablet[+v];return {type:'tab',mg:f.mg,split:f.split}}
 const v=$('conc').value;
 if(v==='custom')return {type:'susp',mg:+$('cmg').value,ml:+$('cml').value};
 const f=D.formulations.suspension[+v];return {type:'susp',mg:f.mg,ml:f.ml};
}
function showResult(){
 const w=S.weight,f=formulation();
 const ph=calcPhases(S.scheme,w,S.mgkg);
 let html='',warns='';
 let totalMl=0,totalTab=0,haveTotal=true;
 ph.forEach((p,i)=>{
  let label=ph.length>1?(i===0?t('dayLbl')+' 1':(p.days?t('dayLbl')+' 2–'+(1+p.days):t('dayLbl')+' 2+')):'';
  if(ph.length===1&&p.days===1)label=t('single');
  else if(ph.length===1&&p.days)label=p.days+' '+t('days_')+' · '+t('once');
  else if(ph.length===1)label=t('once');
  let big,sub='';
  const mg=r1(p.mg);
  if(f.type==='susp'){
   const ml=p.mg/f.mg*f.ml;
   big=r1(ml)+' <span>'+t('ml')+'</span>';
   sub=mg+' '+t('mg')+' · '+f.mg+' mg/'+f.ml+' ml';
   if(p.days)totalMl+=ml*p.days;else haveTotal=false;
  }else{
   const n=Math.round(p.mg/f.mg/f.split)*f.split;
   if(n<=0){big='—';sub=''}
   else{big=n+' <span>'+t('split')+'</span>';sub=mg+' '+t('mg')+' → '+r1(n*f.mg)+' '+t('mg')+' ('+f.mg+' mg)'}
   if(p.days)totalTab+=n*p.days;else haveTotal=false;
  }
  if(p.mg>D.simple.maxUsualMg&&!p.single&&ph.length>=1&&!(S.scheme.phases[0].maxMg>D.simple.maxUsualMg))warns+='<div class="warn">'+fmt(t('w_max'))+'</div>';
  html+='<div class="res"><div class="ph">'+label+'</div><div class="big">'+big+'</div><div class="sub">'+sub+'</div>'+(p.capped?'<div class="note">'+t('cap')+'</div>':'')+'</div>';
 });
 if(haveTotal&&ph.some(p=>p.days>1)){
  html+='<div class="res"><div class="ph">'+t('courseMl')+'</div><div class="big">'+(f.type==='susp'?r1(totalMl)+' <span>'+t('ml')+'</span>':r1(totalTab)+' <span>'+t('split')+'</span>')+'</div></div>';
 }
 if(S.mode==='simple'&&S.mgkg.some(x=>x>D.simple.high))warns='<div class="warn">'+fmt(t('w_hi'))+'</div>'+warns;
 if(S.mode==='simple'&&S.mgkg.some(x=>x>0&&x<10)&&!$('load').checked)warns=warns;
 if(S.age==='6w')warns='<div class="warn">'+pyl()+'</div>'+warns;
 $('warns').innerHTML=[...new Set(warns.split('</div>').filter(Boolean))].map(x=>x+'</div>').join('');
 $('out').innerHTML=html;
 $('more').style.display=S.mode==='simple'?'block':'none';
}

/* ---------- events ---------- */
$('l-en').onclick=()=>{L='en';try{localStorage.setItem('lang','en')}catch(e){}render()};$('l-sw').onclick=()=>{L='sw';try{localStorage.setItem('lang','sw')}catch(e){}render()};
$('tab-simple').onclick=()=>setMode('simple');$('tab-det').onclick=()=>setMode('det');
$('n1').onclick=()=>{
 const w=parseFloat($('w').value.replace(',','.'));
 if(!(w>=0.5&&w<=120)){$('e1').textContent=t('w_err');return}
 $('e1').textContent='';S.weight=w;S.age=$('age').value;
 $('pyl').innerHTML=S.age==='6w'?'<div class="warn">'+pyl()+'</div>':'';
 if(S.mode==='simple')show('sd');else show('di');
};
$('load').onchange=()=>{$('mgkg2box').style.display=$('load').checked?'block':'none'};
$('nd').onclick=()=>{
 const a=parseFloat($('mgkg').value),b=parseFloat($('mgkg2').value),d=parseInt($('days').value)||null;
 const loading=$('load').checked;
 if(!(a>0)||(loading&&!(b>0))){$('ed').textContent=t('n_err');return}
 $('ed').textContent='';
 if(loading){
  S.scheme={phases:[{days:1,mgkg:a},{days:d?Math.max(d-1,1):null,mgkg:b}]};S.mgkg=[a,b];
 }else{
  S.scheme={phases:[{days:d,mgkg:a}]};S.mgkg=[a];
 }
 S.back='sd';fillForms();show('s4');
};
$('n3').onclick=()=>{
 const s=S.scheme;
 if(!(s.bands||s.phases[0].fixedMg)){
  const vals=[...document.querySelectorAll('#dosebox input')].map(i=>+i.value);
  if(!vals.every(v=>v>0)){$('e3').textContent=t('n_err');return}
  S.mgkg=vals;
 }else S.mgkg=[];
 $('e3').textContent='';S.back='s3';fillForms();show('s4');
};
$('bd').onclick=()=>show('s1');$('bi').onclick=()=>show('s1');
$('bo').onclick=()=>show('di');$('b3').onclick=()=>show('do');
$('b4').onclick=()=>show(S.back||'s1');$('b5').onclick=()=>show('s4');
$('f-susp').onclick=()=>{S.form='susp';$('f-susp').classList.add('sel');$('f-tab').classList.remove('sel');$('suspbox').style.display='block';$('tabbox').style.display='none'};
$('f-tab').onclick=()=>{S.form='tab';$('f-tab').classList.add('sel');$('f-susp').classList.remove('sel');$('suspbox').style.display='none';$('tabbox').style.display='block'};
$('conc').onchange=()=>{$('custom').style.display=$('conc').value==='custom'?'block':'none'};
$('tabmg').onchange=()=>{$('customtab').style.display=$('tabmg').value==='custom'?'block':'none'};
$('n4').onclick=()=>{
 const f=formulation();
 if((f.type==='susp'&&!(f.mg>0&&f.ml>0))||(f.type==='tab'&&!(f.mg>0))){$('e4').textContent=t('c_err');return}
 $('e4').textContent='';showResult();show('s5');
};
$('again').onclick=()=>{S.form='susp';$('w').value='';$('mgkg').value='';$('mgkg2').value='';$('days').value='';$('load').checked=false;$('mgkg2box').style.display='none';show('s1')};
fetch('../data/v2/'+DRUG+'.json').then(r=>r.json()).then(j=>{D=j;render()}).catch(()=>{$('e1').textContent='Could not load data.'});
render();
setTimeout(()=>{if(S.mode==='simple')$('tab-det').classList.add('glow')},1200);
