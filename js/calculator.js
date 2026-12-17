const T={
en:{title:'Pediatric Drug Calculator',sub:'',changeDrug:'← Drugs',simple:'Simple',det:'Detailed',
 s1:'Child',w:'Weight (kg)',age:'Age',a6w:'Under 6 weeks',a6p:'6 weeks and older',
 next:'Next',back:'Back',s3:'Dose',s4:'Form',s5:'Result',sd:'Dose',di:'What are you treating?',do:'Choose a scheme',
 once:'once a day',
 pA:'Choose the dose',pB:'What do you have?',pC:'Which strength?',pD:'Child',pE:'Result',goDetTxt:'Details by condition and sources:',pw:'Weight (kg)',page:'Age',
 pcmg:'mg',pcml:'in ml',pctab:'Tablet strength, mg',strT:'Tablet strength',strS:'Syrup strength',custom2:'Other (enter it)…',
 give:'Give',gS:'of syrup',gT:'of the tablet',gDay:'once a day',gFor:'for',gDays:'days',gD1:'Day 1',gD2:'Days 2–',
 wt:'weight',tabBad:'Tablets of {mg} mg cannot give this dose accurately: needed {need} mg, nearest is {got} mg. Use syrup or a smaller tablet.',
 conc:'Syrup concentration',custom:'Custom…',cmg:'mg',cml:'in ml',tab:'Tablet strength',ctab:'Tablet strength, mg',susp:'Syrup',tabl:'Tablets',
 calc:'Calculate',again:'New calculation',ml:'ml',mg:'mg',days_:'days',dayLbl:'Day',
 dose:'Dose (mg/kg)',
 w_err:'Enter weight between 0.5 and 120 kg.',n_err:'Enter a dose in mg/kg.',c_err:'Enter the strength and the volume.',
 pyl:'Under 6 weeks: azithromycin may increase the risk of infantile pyloric stenosis (CDC; Eberly 2015; AAP Red Book, draft). Use with caution and watch for vomiting after feeds. For neonates use the dose in the neonatal STG (azithromycin entry, p.243); these schemes are not for neonates.',
 goBtn:'Open Detailed',
 split:'tablet(s)',cap:'capped at the maximum for this scheme',single:'single dose',fixed:'fixed dose',
 courseMl:'Course total',bottle:'(Check that the bottle is enough for the full course)',courseTab:'Course total',
 w_hi:'Above the usual {lo}–{hi} mg/kg range. Check the dose.',w_max:'Above {max} mg per dose. A maximum of {max} mg is usual; 1 g only in single-dose schemes.',
 legend:'STG 2026 = national STG-NEMLIT 7th edition (main source). STG 2017 = Children and Adolescents (not proofread: check). WHO = Pocket Book. Draft = from outside the project files, to be confirmed.',
 pg:'p.',noPage:'',fixedDose:'fixed dose'},
sw:{title:'Kikokotoo cha Dozi za Watoto',sub:'',changeDrug:'← Dawa',simple:'Rahisi',det:'Kina',
 s1:'Mtoto',w:'Uzito (kg)',age:'Umri',a6w:'Chini ya wiki 6',a6p:'Wiki 6 na zaidi',
 next:'Endelea',back:'Rudi',s3:'Dozi',s4:'Aina ya dawa',s5:'Matokeo',sd:'Dozi',di:'Unatibu nini?',do:'Chagua mpango',
 once:'mara moja kwa siku',
 pA:'Chagua dozi',pB:'Una dawa ya aina gani?',pC:'Nguvu gani?',pD:'Mtoto',pE:'Matokeo',goDetTxt:'Maelezo kwa ugonjwa na vyanzo:',pw:'Uzito (kg)',page:'Umri',
 pcmg:'mg',pcml:'katika ml',pctab:'Nguvu ya kidonge, mg',strT:'Nguvu ya kidonge',strS:'Nguvu ya sirapu',custom2:'Nyingine (iandike)…',
 give:'Mpe',gS:'ya sirapu',gT:'cha kidonge',gDay:'mara moja kwa siku',gFor:'kwa siku',gDays:'',gD1:'Siku ya 1',gD2:'Siku 2–',
 wt:'uzito',tabBad:'Vidonge vya {mg} mg haviwezi kutoa dozi hii kwa usahihi: inahitajika {need} mg, karibu zaidi ni {got} mg. Tumia sirapu au kidonge kidogo.',
 conc:'Nguvu ya sirapu',custom:'Nyingine…',cmg:'mg',cml:'katika ml',tab:'Nguvu ya kidonge',ctab:'Nguvu ya kidonge, mg',susp:'Sirapu',tabl:'Vidonge',
 calc:'Kokotoa',again:'Hesabu mpya',ml:'ml',mg:'mg',days_:'siku',dayLbl:'Siku',
 dose:'Dozi (mg/kg)',
 w_err:'Weka uzito kati ya kg 0.5 na 120.',n_err:'Weka dozi kwa mg/kg.',c_err:'Weka nguvu na ujazo.',
 pyl:'Chini ya wiki 6: azithromycin inaweza kuongeza hatari ya pyloric stenosis (CDC; Eberly 2015; AAP Red Book, rasimu). Tumia kwa tahadhari na angalia kutapika baada ya kunyonya. Kwa watoto wachanga tumia dozi ya mwongozo wa watoto wachanga (azithromycin, uk.243); mipango hii si ya watoto wachanga.',
 goBtn:'Fungua Kina',
 split:'kidonge',cap:'imefikia kiwango cha juu cha mpango huu',single:'dozi moja',fixed:'dozi maalum',
 courseMl:'Jumla ya tiba',bottle:'(Hakikisha chupa inatosha kwa tiba nzima)',courseTab:'Jumla ya tiba',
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
 set('t-pA','pA');set('t-pB','pB');set('t-pC','pC');set('t-pD','pD');set('t-pE','pE');set('t-pw','pw');set('t-page','page');
 set('t-pcmg','pcmg');set('t-pcml','pcml');set('t-pctab','pctab');
 set('pf-susp','susp');set('pf-tab','tabl');
 ['bB','bC','bD','bE'].forEach(i=>set(i,'back'));set('nC','next');set('nD','calc');set('pagain','again');
 set('t-s1','s1');set('t-dw','w');set('t-dage','age');
 set('t-di','di');set('t-do','do');set('t-s3','s3');set('t-s4','s4');set('t-s5','s5');
 ['bo','b3','b4','b5'].forEach(i=>set(i,'back'));
 set('n3','next');set('n4','calc');set('again','again');
 set('t-conc','conc');set('t-cmg','cmg');set('t-cml','cml');set('t-tab','tab');set('t-ctab','ctab');
 set('f-susp','susp');set('f-tab','tabl');
 $('legend').textContent=t('legend');
 $('goDet').innerHTML=t('goDetTxt')+'<button type="button" id="goBtn">'+t('goBtn')+' →</button>';
 $('goBtn').onclick=()=>setMode('det');
 ['page','dage'].forEach(id=>{const keep=$(id).value;$(id).innerHTML='';
  [['6p','a6p'],['6w','a6w']].forEach(([v,k])=>{const o=document.createElement('option');o.value=v;o.textContent=t(k);$(id).appendChild(o)});
  $(id).value=keep||'6p'});
 $('l-en').classList.toggle('on',L==='en');$('l-sw').classList.toggle('on',L==='sw');
 if(D){
  $('pts').innerHTML=D.simple.points.map(p=>'<li>'+nm(p)+'</li>').join('');
  const pr=$('presets');pr.innerHTML='';
  D.simple.presets.forEach(p=>{const b=document.createElement('button');b.className='opt';b.innerHTML='<b>'+nm(p.label)+'</b>';
   b.onclick=()=>{S.scheme={phases:p.phases};S.mgkg=p.phases.map(x=>x.mgkg);show('pB')};pr.appendChild(b)});
  if($('pC').classList.contains('active'))buildStrengths();
  fillForms();buildIndications();
  if($('do').classList.contains('active'))buildOptions();
  if($('s3').classList.contains('active'))buildDoseBox(true);
  if($('s5').classList.contains('active')||$('pE').classList.contains('active'))showResult();
 }
 updatePyl();
}
function buildStrengths(){
 const box=$('pstr');box.innerHTML='';
 const list=S.form==='tab'?D.formulations.tablet:D.formulations.suspension;
 list.forEach(f=>{const b=document.createElement('button');b.className='opt';b.innerHTML='<b>'+f.note+'</b>';
  b.onclick=()=>{S.F=S.form==='tab'?{type:'tab',mg:f.mg,split:f.split}:{type:'susp',mg:f.mg,ml:f.ml};show('pD')};box.appendChild(b)});
 const c=document.createElement('button');c.className='opt';c.innerHTML='<b>'+t('custom2')+'</b>';
 c.onclick=()=>{$('pcust').style.display='block';$('pcsusp').style.display=S.form==='tab'?'none':'flex';$('pctabbox').style.display=S.form==='tab'?'block':'none'};
 box.appendChild(c);
 $('pcust').style.display='none';$('epc').textContent='';
 $('t-pC').textContent=t(S.form==='tab'?'strT':'strS');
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
function show(id){if(/^p[A-E]$/.test(id))S.pstep=id;document.querySelectorAll('.step').forEach(s=>s.classList.remove('active'));$(id).classList.add('active');window.scrollTo(0,0)}
function setMode(m){
 S.mode=m;
 $('tab-simple').classList.toggle('on',m==='simple');$('tab-det').classList.toggle('on',m==='det');
 $('tab-det').classList.remove('glow');
 show(m==='simple'?(S.pstep||'pA'):'di');
}
function updatePyl(){
 $('ppyl').innerHTML=$('page').value==='6w'?'<div class="warn">'+pyl()+'</div>':'';
 $('dpyl').innerHTML=$('dage').value==='6w'?'<div class="warn">'+pyl()+'</div>':'';
}
function readChild(wid,aid,eid){
 const w=parseFloat(($(wid).value||'').replace(',','.'));
 if(!(w>=0.5&&w<=120)){$(eid).textContent=t('w_err');$(wid).focus();return false}
 $(eid).textContent='';S.weight=w;S.age=$(aid).value;return true;
}
const needChild=()=>readChild('dw','dage','de1');

/* ---------- detailed ---------- */
function buildIndications(){
 const box=$('indlist');box.innerHTML='';
 D.indications.forEach(ind=>{
  const b=document.createElement('button');b.className='opt';b.innerHTML='<b>'+nm(ind.name)+'</b>';
  b.onclick=()=>{if(!needChild())return;S.ind=ind;buildOptions();show('do')};box.appendChild(b);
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
 if(S.mode==='simple')return S.F;
 if(S.form==='tab'){const v=$('tabmg').value;if(v==='custom')return {type:'tab',mg:+$('ctab').value,split:0.5};const f=D.formulations.tablet[+v];return {type:'tab',mg:f.mg,split:f.split}}
 const v=$('conc').value;
 if(v==='custom')return {type:'susp',mg:+$('cmg').value,ml:+$('cml').value};
 const f=D.formulations.suspension[+v];return {type:'susp',mg:f.mg,ml:f.ml};
}
function showResult(){
 const simple=S.mode==='simple';
 const w=S.weight,f=formulation();
 const ph=calcPhases(S.scheme,w,S.mgkg);
 let html='',warns='',give=[];
 let totalMl=0,totalTab=0,haveTotal=true;
 const fnum=x=>String(r1(x));
 ph.forEach((p,i)=>{
  let label=ph.length>1?(i===0?t('dayLbl')+' 1':(p.days?t('dayLbl')+' 2–'+(1+p.days):t('dayLbl')+' 2+')):'';
  if(ph.length===1&&p.days===1)label=t('single');
  else if(ph.length===1&&p.days)label=p.days+' '+t('days_')+' · '+t('once');
  else if(ph.length===1)label=t('once');
  let big,sub='',amount='',formula='';
  const mg=r1(p.mg);
  const calcMg=S.mgkg[i]!==undefined?w+' kg × '+S.mgkg[i]+' mg/kg = '+fnum(w*S.mgkg[i])+' mg'+(p.capped?' → max '+fnum(p.mg)+' mg':''):fnum(p.mg)+' mg';
  if(f.type==='susp'){
   const ml=p.mg/f.mg*f.ml;
   big=r1(ml)+' <span>'+t('ml')+'</span>';
   sub=mg+' '+t('mg')+' · '+f.mg+' mg/'+f.ml+' ml';
   amount=fnum(ml)+' ml '+t('gS')+' ('+f.mg+' mg/'+f.ml+' ml)';
   formula=calcMg+'<br>'+fnum(p.mg)+' mg ÷ '+f.mg+' mg × '+f.ml+' ml = '+fnum(ml)+' ml';
   if(p.days)totalMl+=ml*p.days;else haveTotal=false;
  }else{
   const n=Math.round(p.mg/f.mg/f.split)*f.split;
   if(n<=0){big='—';sub=''}
   else{big=n+' <span>'+t('split')+'</span>';sub=mg+' '+t('mg')+' → '+r1(n*f.mg)+' '+t('mg')+' ('+f.mg+' mg)'}
   amount=n+' '+t('split')+' ('+f.mg+' mg)';
   if(n<=0||Math.abs(n*f.mg-p.mg)/p.mg>0.2)warns+='<div class="warn">'+t('tabBad').replace('{need}',fnum(p.mg)).replace('{got}',fnum(n*f.mg)).replace('{mg}',f.mg)+'</div>';
   formula=calcMg+'<br>'+fnum(p.mg)+' mg ÷ '+f.mg+' mg = '+fnum(p.mg/f.mg)+' → '+n;
   if(p.days)totalTab+=n*p.days;else haveTotal=false;
  }
  give.push({label,amount,days:p.days});
  if(p.mg>D.simple.maxUsualMg&&!p.single&&ph.length>=1&&!(S.scheme.phases[0].maxMg>D.simple.maxUsualMg))warns+='<div class="warn">'+fmt(t('w_max'))+'</div>';
  html+='<div class="res"><div class="ph">'+label+'</div><div class="big">'+big+'</div><div class="sub">'+sub+'</div>'+(p.capped?'<div class="note">'+t('cap')+'</div>':'')+(simple?'<div class="formula">'+formula+'</div>':'')+'</div>';
 });
 if(haveTotal&&ph.some(p=>p.days>1)){
  html+='<div class="res"><div class="ph">'+t('courseMl')+'</div><div class="big">'+(f.type==='susp'?r1(totalMl)+' <span>'+t('ml')+'</span>':r1(totalTab)+' <span>'+t('split')+'</span>')+'</div>'+(f.type==='susp'?'<div class="note">'+t('bottle')+'</div>':'')+'</div>';
 }
 if(S.age==='6w')warns='<div class="warn">'+pyl()+'</div>'+warns;
 const W=[...new Set(warns.split('</div>').filter(Boolean))].map(x=>x+'</div>').join('');
 if(simple){
  $('pwarns').innerHTML=W;$('pout').innerHTML=html;
  let s;
  if(give.length===1){const g=give[0];s=t('give')+' <b>'+g.amount+'</b> '+t('gDay')+(g.days&&g.days>1?', '+t('gFor')+' <b>'+g.days+'</b> '+t('gDays'):'')+'.'}
  else s=give.map(g=>(g===give[0]?t('gD1'):t('gD2')+(1+g.days))+': <b>'+g.amount+'</b>').join('<br>')+'<br>'+t('gDay')+'.';
  $('psum').innerHTML=s;
 }else{$('warns').innerHTML=W;$('out').innerHTML=html}
}

/* ---------- events ---------- */
$('l-en').onclick=()=>{L='en';try{localStorage.setItem('lang','en')}catch(e){}render()};$('l-sw').onclick=()=>{L='sw';try{localStorage.setItem('lang','sw')}catch(e){}render()};
$('tab-simple').onclick=()=>setMode('simple');$('tab-det').onclick=()=>setMode('det');
$('page').onchange=updatePyl;$('dage').onchange=updatePyl;
$('pw').oninput=()=>{$('epw').textContent=''};$('dw').oninput=()=>{$('de1').textContent=''};
$('pf-susp').onclick=()=>{S.form='susp';buildStrengths();show('pC')};
$('pf-tab').onclick=()=>{S.form='tab';buildStrengths();show('pC')};
$('nC').onclick=()=>{
 if(S.form==='tab'){const m=+$('pctab').value;if(!(m>0)){$('epc').textContent=t('c_err');return}S.F={type:'tab',mg:m,split:0.5}}
 else{const m=+$('pcmg').value,v=+$('pcml').value;if(!(m>0&&v>0)){$('epc').textContent=t('c_err');return}S.F={type:'susp',mg:m,ml:v}}
 show('pD');
};
$('nD').onclick=()=>{if(!readChild('pw','page','epw'))return;showResult();show('pE')};
$('bB').onclick=()=>show('pA');$('bC').onclick=()=>show('pB');$('bD').onclick=()=>show('pC');$('bE').onclick=()=>show('pD');
$('pagain').onclick=()=>{$('pw').value='';show('pA')};
$('n3').onclick=()=>{
 const s=S.scheme;
 if(!(s.bands||s.phases[0].fixedMg)){
  const vals=[...document.querySelectorAll('#dosebox input')].map(i=>+i.value);
  if(!vals.every(v=>v>0)){$('e3').textContent=t('n_err');return}
  S.mgkg=vals;
 }else S.mgkg=[];
 $('e3').textContent='';fillForms();show('s4');
};
$('bo').onclick=()=>show('di');$('b3').onclick=()=>show('do');
$('b4').onclick=()=>show('s3');$('b5').onclick=()=>show('s4');
$('f-susp').onclick=()=>{S.form='susp';$('f-susp').classList.add('sel');$('f-tab').classList.remove('sel');$('suspbox').style.display='block';$('tabbox').style.display='none'};
$('f-tab').onclick=()=>{S.form='tab';$('f-tab').classList.add('sel');$('f-susp').classList.remove('sel');$('suspbox').style.display='none';$('tabbox').style.display='block'};
$('conc').onchange=()=>{$('custom').style.display=$('conc').value==='custom'?'block':'none'};
$('tabmg').onchange=()=>{$('customtab').style.display=$('tabmg').value==='custom'?'block':'none'};
$('n4').onclick=()=>{
 if(!needChild())return;
 const f=formulation();
 if((f.type==='susp'&&!(f.mg>0&&f.ml>0))||(f.type==='tab'&&!(f.mg>0))){$('e4').textContent=t('c_err');return}
 $('e4').textContent='';showResult();show('s5');
};
$('again').onclick=()=>{S.form='susp';$('dw').value='';show('di')};
fetch('../data/v2/'+DRUG+'.json?v=7',{cache:'no-cache'}).then(r=>r.json()).then(j=>{D=j;render()}).catch(e=>{$('pts').innerHTML='<li>Could not load data: '+(e&&e.message||e)+'. Reload the page (hold refresh).</li>'});
render();

