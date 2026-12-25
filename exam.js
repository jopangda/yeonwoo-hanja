/* 급수 시험: 종이 시험지를 화면에서 풀기. 새 회차는 EXAMS에 같은 꼴로 하나 더 넣으면 됨.
   ch = 연습할 글자, q = 문제([ ] 안이 묻는 부분), o = 보기, a = 정답(o에서 몇 번째, 1부터), ok = 쓰기 정답(첫 번째가 대표 정답) */
const EXAMS=[{
  id:'e125-8',name:'제125회 한자실력급수 8급',min:60,pass:35,
  parts:[
    {type:'pick',ask:'뜻에 맞는 한자를 찾아요',big:true,qs:[
      {ch:'水',q:'[물]',o:'木白九水',a:4},{ch:'山',q:'[메]',o:'女山六母',a:2},{ch:'門',q:'[문]',o:'門四中七',a:1},
      {ch:'子',q:'[아들]',o:'三十子小',a:3},{ch:'下',q:'[아래]',o:'土火八下',a:4},{ch:'月',q:'[달]',o:'二月五王',a:2},
      {ch:'父',q:'[아버지]',o:'父上人木',a:1},{ch:'日',q:'[날]',o:'王三日九',a:3},{ch:'一',q:'[하나]',o:'四白八一',a:4},
      {ch:'口',q:'[입]',o:'月口十白',a:2}]},
    {type:'pick',ask:'빨간 한자를 바르게 읽은 것을 찾아요',hide:true,qs:[
      {ch:'人',q:'강아지는 냄새로 주[人]을 알아봅니다.',o:'인식방한',a:1},
      {ch:'五',q:'우리 집은 이 아파트의 [五]층에 있습니다.',o:'일팔칠오',a:4},
      {ch:'八',q:'할머니께서는 내년에 [八]십 세가 되십니다.',o:'삼팔오사',a:2},
      {ch:'木',q:'이번 주 [木]요일에 옆 반과 야구 시합을 합니다.',o:'목월화토',a:1},
      {ch:'七',q:'많은 나라에서 [七]은 행운의 숫자입니다.',o:'사육칠팔',a:3},
      {ch:'九',q:'[九]번 탁자에서 설렁탕을 주문했다.',o:'나라삼구',a:4},
      {ch:'女',q:'누나는 남[女] 공학 중학교에 다니고 있습니다.',o:'녀인대군',a:1},
      {ch:'中',q:'공[中]에서 줄타기를 하는 광대를 보았습니다.',o:'자중선기',a:2},
      {ch:'二',q:'반 대항 달리기에서 [二]등을 하였습니다.',o:'칠백이일',a:3},
      {ch:'六',q:'나는 1학년 [六]반입니다.',o:'이오구육',a:4}]},
    {type:'pick',ask:'빨간 글자의 뜻을 가진 한자를 보기에서 찾아요',o:'五中六八人七二九女木',qs:[
      {ch:'九',q:'우리는 [아홉]시에 만나기로 약속을 했습니다.',a:8},
      {ch:'女',q:'단군신화에서 곰이 동굴에서 마늘과 쑥을 먹으며 100일을 기다려서 인간 [여자]인 웅녀로 변신했다고 합니다.',a:9},
      {ch:'六',q:'방울토마토 [여섯] 개를 접시에 올려놓았습니다.',a:3},
      {ch:'木',q:'시원한 [나무] 그늘 아래에서 책을 읽었습니다.',a:10},
      {ch:'五',q:'탁자 위에는 장미 [다섯] 송이가 놓여 있었습니다.',a:1},
      {ch:'二',q:'형은 저보다 나이가 [두] 살 더 많습니다.',a:7},
      {ch:'人',q:'여러 [사람]의 의견을 모아 계획을 세워 봅시다.',a:5},
      {ch:'中',q:'길 [가운데]에 차가 서 있었습니다.',a:2},
      {ch:'七',q:'[일곱] 빛깔의 무지개가 매우 아름답습니다.',a:6},
      {ch:'八',q:'[여덟]시가 되어서야 아버지께서 집에 돌아오셨습니다.',a:4}]},
    {type:'write',ask:'한자의 뜻과 소리를 한글로 써요',eg:'一 → 한 일',big:true,qs:[
      {ch:'母',q:'[母]',ok:['어머니 모','어미 모']},{ch:'火',q:'[火]',ok:['불 화']},{ch:'白',q:'[白]',ok:['흰 백']},
      {ch:'小',q:'[小]',ok:['작을 소']},{ch:'三',q:'[三]',ok:['석 삼']},{ch:'上',q:'[上]',ok:['위 상','윗 상']},
      {ch:'四',q:'[四]',ok:['넉 사']},{ch:'十',q:'[十]',ok:['열 십']},{ch:'土',q:'[土]',ok:['흙 토']},{ch:'王',q:'[王]',ok:['임금 왕']}]},
    {type:'write',ask:'한자어의 소리를 한글로 써요',eg:'一日 → 일일',big:true,qs:[
      {q:'[水門]',ok:['수문']},{q:'[下山]',ok:['하산']},{q:'[父子]',ok:['부자']},{q:'[日月]',ok:['일월']}]},
    {type:'pick',ask:'빨간 한자어를 읽은 소리를 보기에서 찾아요',hide:true,o:['생활','식물','내용','공부','주의','학교'],qs:[
      {q:'풀이나 꽃 등을 [植物]이라고 합니다.',a:2},{q:'방학 중에도 규칙적인 [生活]을 해야 합니다.',a:1},
      {q:'바른 자세로 앉아서 [工夫]를 했습니다.',a:4},{q:'책을 읽고 [內容]을 정리해 보았습니다.',a:3},
      {q:'물놀이를 할 때는 항상 [注意]해야 합니다.',a:5},{q:'[學校]에서 돌아오자마자 숙제를 하였습니다.',a:6}]}
  ]}];
EXAMS.forEach(x=>{x.qs=x.parts.flatMap(p=>p.qs.map(q=>({...q,p,type:p.type,o:p.type==='pick'?[...(q.o||p.o)]:null})))});

/* X = 풀고 있는 시험. 답은 바로 저장되어 앱을 껐다 켜도 이어서 풀 수 있음
   step: run 푸는 중 · mark 손글씨 채점 · done 결과 */
let X=null,exTick=null,exPen=false;
const exE=()=>EXAMS.find(e=>e.id===X.id);
const exQ=n=>exE().qs[n];
const exSave=()=>save('hj-exam',X);
const exHan=t=>/[\u4e00-\u9fff\uf900-\ufaff]/.test(t);
const exBtn=(cls,on,...t)=>el('button',{class:'btn '+cls,onclick:on},...t);
function exDid(n){const a=X.ans[n];return Array.isArray(a)?a.length>0:a!=null}
function exText(n){const q=exQ(n),a=X.ans[n];return !exDid(n)?'안 썼어요':q.type==='pick'?q.o[a]:X.how==='tile'?a.map(i=>X.tiles[n][i]).join(''):null}
const exKey=n=>{const q=exQ(n);return q.type==='pick'?q.o[q.a-1]:q.ok[0]};
function exRight(n){
  const q=exQ(n);if(!exDid(n))return false;
  if(q.type==='pick')return X.ans[n]===q.a-1;
  if(X.how==='tile')return q.ok.some(k=>k.replace(/ /g,'')===exText(n));
  return X.marks[n]===true;
}
function exTiles(q){
  const need=[...new Set(q.ok.join('').replace(/ /g,''))];
  const more=shuffle([...'강풀손별눈길밥꽃우구나무달해']).filter(t=>!need.includes(t));
  return shuffle(need.concat(more.slice(0,Math.max(3,8-need.length))));
}
function exNew(id,how,only){
  const e=EXAMS.find(x=>x.id===id);
  X={id,how,only:!!only,list:only||e.qs.map((_,i)=>i),i:0,ans:{},marks:{},tiles:{},used:0,step:'run',logged:false};
  if(how==='tile')X.list.forEach(n=>{if(e.qs[n].type==='write')X.tiles[n]=exTiles(e.qs[n])});
  exSave();exDraw();
}

function newExam(){
  if(!X){X=load('hj-exam',null);if(X&&!EXAMS.some(e=>e.id===X.id))X=null}
  clearInterval(exTick);
  exTick=setInterval(()=>{
    if(S.mode!=='exam'){clearInterval(exTick);return}
    if(!X||X.step!=='run'||document.hidden||!$('#exTime')||$('#ov').classList.contains('show'))return;
    X.used++;if(X.used%10===0)exSave();
    $('#exTime').textContent=exClock();
    if(!X.only&&X.used===exE().min*60)note('60분이 다 됐어요. 지금 푼 데까지 내도 되고, 마저 풀어도 돼요.');
  },1000);
  exHome();
}
function exClock(){const s=X.only?X.used:Math.max(0,exE().min*60-X.used);return (X.only?'':'남은 시간 ')+`${s/60|0}:${String(s%60).padStart(2,'0')}`}

/* ---------- 시작 화면 ---------- */
let exHow='pen';
function exHome(){
  const log=load('hj-exam-log',[]),e=EXAMS[EXAMS.length-1],on=X&&X.step!=='done';
  const how=(k,t,d)=>el('button',{class:'exhow','aria-pressed':String(exHow===k),onclick:()=>{exHow=k;exHome()}},el('b',{},t),el('span',{},d));
  const go=()=>exNew(e.id,exHow);
  $('#stage').replaceChildren(el('div',{class:'exhome'},
    el('div',{class:'expaper'},el('h2',{},e.name),el('p',{},`${e.qs.length}문제 · ${e.min}분 · ${e.pass}문제 이상 맞히면 합격 도장`),
      log.length?el('p',{class:'muted'},'지난 점수: '+log.slice(-5).map(l=>`${l.date.slice(5).replace('-','/')} ${l.score}점`).join(' · ')):null),
    on?el('div',{class:'exresume'},el('span',{},X.step==='mark'?'채점만 하면 끝나요!':`풀던 시험이 있어요 (${X.list.filter(exDid).length} / ${X.list.length}문제)`),exBtn('primary big',exDraw,X.step==='mark'?'채점하기':'이어서 풀기')):null,
    el('p',{class:'exlab'},'31~44번 한글 쓰기는 어떻게 할까요?'),
    el('div',{class:'exhows'},how('pen','✏️ 손으로 쓰기','진짜 시험처럼 써요. 끝나고 어른이 채점해요.'),how('tile','🧱 글자 고르기','글자 조각을 눌러요. 자동으로 채점해요.')),
    el('div',{class:'row center'},
      exBtn((on?'':'primary ')+'big',()=>on?exAsk('처음부터 새로 풀까요?','풀던 답은 지워져요.','새로 풀기',go):go(),on?'처음부터 새로 풀기':'시험 시작'),
      X&&X.step==='done'?exBtn('big',exDraw,'지난 결과 보기'):null)));
}
function exAsk(title,sub,yes,fn){
  const ov=$('#ov');
  ov.replaceChildren(el('div',{class:'ovbox',role:'dialog','aria-modal':'true','aria-label':title},el('h2',{},title),el('p',{class:'muted'},sub),
    el('div',{class:'row center',style:'margin-top:12px'},exBtn('big',hideOv,'아니요'),exBtn('primary big',()=>{hideOv();fn()},yes))));
  ov.classList.add('show');
}
function exDraw(){if(X.step==='run')exRun();else if(X.step==='mark')exMark();else exDone();$('#stage').scrollTop=0}

/* ---------- 문제 풀기 ---------- */
function exSentence(q){return q.q.split(/(\[[^\]]+\])/).filter(Boolean).map(t=>t[0]==='['?el('b',{class:exHan(t)?'han':''},t.slice(1,-1)):t)}
/* 읽어주면 답이 되는 한자 자리는 '땡땡'으로 읽음 */
function exSay(q){speakText(q.type==='write'?q.p.ask:q.p.ask+'. '+q.q.replace(/\[([^\]]+)\]/g,(_,t)=>q.p.hide?' 땡땡, ':t))}
function exRun(){
  const n=X.list[X.i],q=exQ(n),last=X.i===X.list.length-1;
  const go=d=>{X.i+=d;exSave();exDraw()};
  const left=el('div',{class:'exq'},
    el('div',{class:'exask'},el('span',{class:'exno'},String(n+1)),el('span',{},q.p.ask)),
    el('div',{class:'extext'+(q.p.big?' big':'')},el('p',{},...exSentence(q))),
    q.p.eg?el('p',{class:'muted',style:'margin:0;text-align:center'},'보기: '+q.p.eg):null,
    el('div',{class:'row center'},exBtn('sm',()=>exSay(q),'🔊 문제 듣기')));
  const right=q.type==='pick'?exPick(n,q):X.how==='tile'?exTile(n):exPad(n);
  $('#stage').replaceChildren(
    el('div',{class:'bar'},exBtn('sm',exMap,`문제 목록 ${X.list.filter(exDid).length} / ${X.list.length}`),el('span',{class:'muted',id:'exTime'},exClock()),exBtn('sm',()=>{exSave();exHome()},'잠깐 쉬기')),
    el('div',{class:'exbar'},el('i',{style:`width:${(X.i+1)/X.list.length*100}%`})),
    el('div',{class:'exbody'},left,right),
    el('div',{class:'exnav'},X.i?exBtn('big',()=>go(-1),'◀ 이전'):el('span'),el('span',{class:'count'},`${X.i+1} / ${X.list.length}`),exBtn('primary big',()=>last?exSubmit():go(1),last?'다 풀었어요':'다음 ▶')));
  const cv=$('#stage canvas');if(cv)exInk(cv,n,true);
}
function exPick(n,q){
  const box=el('div',{class:'exopts n'+q.o.length});
  const paint=()=>[...box.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(X.ans[n]===i)));
  box.append(...q.o.map((t,i)=>el('button',{class:'exopt',onclick:()=>{X.ans[n]=i;exSave();sfx.flip();paint();exCount()}},el('small',{},String(i+1)),el('span',{class:exHan(t)?'han':''},t))));
  paint();return box;
}
function exCount(){const b=$('#stage .bar .btn');if(b)b.textContent=`문제 목록 ${X.list.filter(exDid).length} / ${X.list.length}`}
function exTile(n){
  const slot=el('div',{class:'exslot','aria-live':'polite'}),tiles=el('div',{class:'extiles'});
  const paint=()=>{
    const a=X.ans[n]||[];
    slot.replaceChildren(a.length?a.map(i=>X.tiles[n][i]).join(' '):el('span',{class:'muted'},'글자를 차례대로 눌러요'));
    [...tiles.children].forEach((b,i)=>b.disabled=a.includes(i));
  };
  const set=a=>{X.ans[n]=a;exSave();sfx.flip();paint();exCount()};
  tiles.append(...X.tiles[n].map((t,i)=>el('button',{class:'exopt',onclick:()=>{const a=X.ans[n]||[];if(a.length<5)set([...a,i])}},t)));
  paint();
  return el('div',{class:'exwrite'},slot,tiles,el('div',{class:'row center'},exBtn('',()=>set((X.ans[n]||[]).slice(0,-1)),'하나 지우기'),exBtn('',()=>set([]),'모두 지우기')));
}
function exPad(n){
  const redo=a=>{X.ans[n]=a;exSave();exInk($('#stage canvas'),n);exCount()};
  return el('div',{class:'exwrite'},el('canvas',{class:'expad','aria-label':'한글을 쓰는 칸'}),
    el('div',{class:'row center'},exBtn('',()=>redo((X.ans[n]||[]).slice(0,-1)),'한 획 지우기'),exBtn('',()=>redo([]),'모두 지우기')));
}
/* 획은 가로 폭을 1로 놓은 좌표로 저장해서 화면 크기가 바뀌어도 그대로 그려짐 */
function exInk(cv,n,live){
  if(!cv)return;
  const w=cv.clientWidth,h=cv.clientHeight,r=devicePixelRatio||1,g=cv.getContext('2d');
  if(cv.width!==Math.round(w*r)||cv.height!==Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r)}
  g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);g.lineCap=g.lineJoin='round';g.strokeStyle='#34406E';g.lineWidth=Math.max(2,w*.014);
  const line=s=>{g.beginPath();g.moveTo(s[0]*w,s[1]*w);for(let i=2;i<s.length;i+=2)g.lineTo(s[i]*w,s[i+1]*w);if(s.length===2)g.lineTo(s[0]*w+.1,s[1]*w);g.stroke()};
  (X.ans[n]||[]).forEach(line);
  if(!live)return;
  let cur=null,pid=null;
  const pt=e=>{const b=cv.getBoundingClientRect(),f=v=>Math.round(v/w*1000)/1000;return [f(e.clientX-b.left-cv.clientLeft),f(e.clientY-b.top-cv.clientTop)]};
  cv.onpointerdown=e=>{
    if(e.pointerType==='pen')exPen=true;else if(exPen&&e.pointerType==='touch')return; /* 펜을 쓰면 손바닥은 무시 */
    if(cur&&e.pointerType!=='pen')return;
    e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}
    pid=e.pointerId;cur=pt(e);
    if(!cur)return;exInk(cv,n);line(cur);
  };
  cv.onpointermove=e=>{
    if(!cur||e.pointerId!==pid)return;
    const ev=e.getCoalescedEvents?e.getCoalescedEvents():[];
    (ev.length?ev:[e]).forEach(v=>{const p=pt(v),k=cur.length;if(Math.hypot(p[0]-cur[k-2],p[1]-cur[k-1])>=.003)cur.push(...p)});
    exInk(cv,n);line(cur);
  };
  cv.onpointerup=cv.onpointercancel=e=>{if(!cur||e.pointerId!==pid)return;(X.ans[n]=X.ans[n]||[]).push(cur);cur=null;exSave();exInk(cv,n);exCount()};
}
function exMap(){
  const ov=$('#ov');
  ov.replaceChildren(el('div',{class:'ovbox exmapbox',role:'dialog','aria-modal':'true','aria-label':'문제 목록'},el('h2',{},'문제 목록'),el('p',{class:'muted'},'노란 번호는 푼 문제예요. 누르면 그 문제로 가요.'),
    el('div',{class:'exmap'},...X.list.map((n,i)=>el('button',{class:(exDid(n)?'did':'')+(i===X.i?' cur':''),onclick:()=>{X.i=i;exSave();hideOv();exDraw()}},String(n+1)))),
    el('div',{class:'row center'},exBtn('',hideOv,'닫기'),exBtn('primary',()=>{hideOv();exSubmit()},'시험지 내기'))));
  ov.classList.add('show');
}
function exSubmit(){
  const none=X.list.filter(n=>!exDid(n));
  exAsk(none.length?`안 푼 문제가 ${none.length}개 있어요`:'시험지를 낼까요?',none.length?`${none.slice(0,12).map(n=>n+1).join(', ')}${none.length>12?' …':''}번 · 그래도 낼까요?`:'내고 나면 답을 고칠 수 없어요.','내기',()=>{
    X.step=X.how==='pen'&&X.list.some(n=>exQ(n).type==='write'&&exDid(n))?'mark':'done';
    if(X.step==='done')exFinish();else{exSave();exDraw()}
  });
}

/* ---------- 손글씨 채점 ---------- */
function exMark(){
  const ns=X.list.filter(n=>exQ(n).type==='write'&&exDid(n));
  const fin=exBtn('primary big',()=>{X.step='done';exFinish()},'점수 보기');
  const upd=()=>{const l=ns.filter(n=>X.marks[n]==null).length;fin.disabled=l>0;fin.textContent=l?`${l}개 더 채점해요`:'점수 보기'};
  const cards=ns.map(n=>{
    const q=exQ(n),bs=[[true,'⭕ 맞음'],[false,'❌ 틀림']].map(([v,t])=>el('button',{class:'btn sm',onclick:()=>{X.marks[n]=v;exSave();paint();upd()}},t));
    const paint=()=>bs.forEach((b,i)=>b.setAttribute('aria-pressed',String(X.marks[n]===(i===0))));
    paint();
    return el('div',{class:'exmk'},el('div',{class:'row'},el('span',{class:'exno'},String(n+1)),el('b',{class:'han'},q.q.slice(1,-1)),el('span',{},'정답 '+q.ok.join(' / '))),el('canvas',{class:'expad','data-n':n,'aria-label':'연우가 쓴 답'}),el('div',{class:'seg'},...bs));
  });
  $('#stage').replaceChildren(el('div',{class:'bar'},el('div',{},'어른이 채점해 주세요 ',el('span',{class:'muted'},'쓴 답과 정답을 보고 눌러요')),fin),el('div',{class:'exmks'},...cards));
  document.querySelectorAll('.exmk canvas').forEach(c=>exInk(c,+c.dataset.n));upd();
}

/* ---------- 결과 ---------- */
function exFinish(){
  const r=X.list.filter(exRight).length,pass=!X.only&&r>=exE().pass;
  if(!X.logged){
    X.logged=true;
    X.list.forEach(n=>{const c=ALL.find(c=>c.h===exQ(n).ch);if(c)(exRight(n)?hit:miss)(c)});
    if(!X.only)save('hj-exam-log',load('hj-exam-log',[]).concat({date:today(),id:X.id,score:Math.round(r/X.list.length*100)}).slice(-30));
    if(pass)award();else logRound();
  }
  exSave();exDraw();
  if(pass)showOv('시험 합격!',`${X.list.length}문제 중 ${r}개 맞혔어요`,()=>{},true,null,'결과 보기');
}
function exDone(){
  const bad=X.list.filter(n=>!exRight(n)),r=X.list.length-bad.length;
  $('#stage').replaceChildren(
    el('div',{class:'exres'},
      el('div',{class:'exscore'},el('b',{},X.only?`${r} / ${X.list.length}`:`${Math.round(r/X.list.length*100)}점`),el('span',{},bad.length?`${X.list.length}문제 중 ${r}개 맞혔어요`:'모두 맞혔어요!')),
      el('div',{class:'row'},bad.length?exBtn('primary',()=>exNew(X.id,X.how,bad),'틀린 문제만 다시 풀기'):null,exBtn('',exHome,'시험 첫 화면'))),
    bad.length?el('div',{class:'exbad'},...bad.map(n=>{
      const q=exQ(n),t=exText(n);
      return el('div',{class:'exmk'},el('div',{class:'exline'},el('span',{class:'exno'},String(n+1)),el('p',{class:'extext'},...exSentence(q))),
        el('div',{class:'exline'},el('span',{class:'mine'},'내 답 ',t==null?el('canvas',{class:'expad tiny','data-n':n}):el('b',{class:exDid(n)&&exHan(t)?'han':''},t)),el('span',{class:'key'},'정답 ',el('b',{class:exHan(exKey(n))?'han':''},exKey(n)))));
    })):el('div',{class:'empty'},'틀린 문제가 없어요. 정말 대단해요!'));
  document.querySelectorAll('.exbad canvas').forEach(c=>exInk(c,+c.dataset.n));
}
