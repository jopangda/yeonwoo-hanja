/* 급수 시험: 종이 시험지를 그대로 옮긴 화면에 펜으로 답을 쓰고, 다 내면 글씨를 읽어 채점함.
   새 회차는 EXAMS에 같은 꼴로 하나 더 넣으면 됨.
   q 문제(| 는 시험지의 줄바꿈, 끝의 | 는 괄호가 다음 줄에 있음) · o 보기 · a 정답 번호 · ok 쓰기 정답(첫 번째가 대표) · ch 연습할 글자 */
const EXAMS=[{
  id:'e125-8',code:'E125-260822A',no:125,lv:'8급',name:'제125회 한자실력급수 8급',min:60,pass:35,
  parts:[
    {type:'pick',form:'word',ask:'※ [　　] 안의 뜻에 맞는 한자를 찾|아 번호를 쓰세요.',qs:[
      {ch:'水',q:'물',o:'木白九水',a:4},{ch:'山',q:'메',o:'女山六母',a:2},{ch:'門',q:'문',o:'門四中七',a:1},
      {ch:'子',q:'아들',o:'三十子小',a:3},{ch:'下',q:'아래',o:'土火八下',a:4},{ch:'月',q:'달',o:'二月五王',a:2},
      {ch:'父',q:'아버지',o:'父上人木',a:1},{ch:'日',q:'날',o:'王三日九',a:3},{ch:'一',q:'하나',o:'四白八一',a:4},
      {ch:'口',q:'입',o:'月口十白',a:2}]},
    {type:'pick',form:'read',ask:'※ [　　]안의 한자어를 바르게 읽은|것을 찾아 번호를 쓰세요.',qs:[
      {ch:'人',q:'강아지는 냄새로 주[ 人 ]을 알아|봅니다.',o:'인식방한',a:1},
      {ch:'五',q:'우리 집은 이 아파트의 [ 五 ]층에|있습니다.',o:'일팔칠오',a:4},
      {ch:'八',q:'할머니께서는 내년에 [ 八 ]십 세|가 되십니다.',o:'삼팔오사',a:2},
      {ch:'木',q:'이번 주 [ 木 ]요일에 옆 반과 야|구 시합을 합니다.',o:'목월화토',a:1},
      {ch:'七',q:'많은 나라에서 [ 七 ]은 행운의 숫|자입니다.',o:'사육칠팔',a:3},
      {ch:'九',q:'[ 九 ] 번 탁자에서 설렁탕을 주문|했다.',o:'나라삼구',a:4},
      {ch:'女',q:'누나는 남[ 女 ] 공학 중학교에 다|니고 있습니다.',o:'녀인대군',a:1},
      {ch:'中',q:'공[ 中 ]에서 줄타기를 하는 광대|를 보았습니다.',o:'자중선기',a:2},
      {ch:'二',q:'반 대항 달리기에서 [ 二 ]등을 하|였습니다.',o:'칠백이일',a:3},
      {ch:'六',q:'나는 1학년 [ 六 ]반입니다.',o:'이오구육',a:4}]},
    {type:'pick',form:'find',ask:'※ [　　　] 안의 뜻을 가진 한자를|〈보기〉에서 찾아 번호를 쓰세요.',o:'五中六八人七二九女木',qs:[
      {ch:'九',q:'우리는 [아홉]시에 만나기로 약속|을 했습니다.|',a:8},
      {ch:'女',q:'단군신화에서 곰이 동굴에서 마늘|과 쑥을 먹으며 100일을 기다려|서 인간 [여자]인 웅녀로 변신했|다고 합니다.',a:9},
      {ch:'六',q:'방울토마토 [여섯] 개를 접시에|올려놓았습니다.',a:3},
      {ch:'木',q:'시원한 [나무] 그늘 아래에서 책|을 읽었습니다.',a:10},
      {ch:'五',q:'탁자 위에는 장미 [다섯] 송이가|놓여 있었습니다.|',a:1},
      {ch:'二',q:'형은 저보다 나이가 [두] 살 더|많습니다.',a:7},
      {ch:'人',q:'여러 [사람]의 의견을 모아 계획|을 세워 봅시다.',a:5},
      {ch:'中',q:'길 [가운데]에 차가 서 있었습니|다.',a:2},
      {ch:'七',q:'[일곱] 빛깔의 무지개가 매우 아|름답습니다.',a:6},
      {ch:'八',q:'[여덟]시가 되어서야 아버지께서|집에 돌아오셨습니다.',a:4}]},
    {type:'write',form:'char',ask:'※ 한자의 훈(뜻)과 음(소리)을 〈보기〉와|같이 한글로 쓰세요.',eg:'一　( 한　일 )',qs:[
      {ch:'母',ok:['어머니 모','어미 모']},{ch:'火',ok:['불 화']},{ch:'白',ok:['흰 백']},{ch:'小',ok:['작을 소']},{ch:'三',ok:['석 삼']},
      {ch:'上',ok:['위 상','윗 상']},{ch:'四',ok:['넉 사']},{ch:'十',ok:['열 십']},{ch:'土',ok:['흙 토']},{ch:'王',ok:['임금 왕']}]},
    {type:'write',form:'char',ask:'※ 한자어의 독음(소리)을 〈보기〉와 같이|한글로 쓰세요.',eg:'一日 (　　일일　　)',qs:[
      {q:'水門',ok:['수문']},{q:'下山',ok:['하산']},{q:'父子',ok:['부자']},{q:'日月',ok:['일월']}]},
    {type:'write',form:'find',ask:'※ [　　　] 안의 한자어의 독음(소리)을|〈보기〉에서 찾아 쓰세요.',o:['생활','식물','내용','공부','주의','학교'],qs:[
      {q:'풀이나 꽃 등을 [植物]이라고 합|니다.',ok:['식물']},{q:'방학 중에도 규칙적인 [生活]을|해야 합니다.',ok:['생활']},
      {q:'바른 자세로 앉아서 [工夫]를 했|습니다.',ok:['공부']},{q:'책을 읽고 [內容]을 정리해 보았|습니다.',ok:['내용']},
      {q:'물놀이를 할 때는 항상 [注意]해|야 합니다.',ok:['주의']},{q:'[學校]에서 돌아오자마자 숙제를|하였습니다.',ok:['학교']}]}
  ]}];
EXAMS.forEach(x=>{let n=0;x.parts.forEach(p=>p.qs.forEach(q=>{q.n=n++;q.p=p;q.type=p.type;if(p.type==='pick')q.o=[...(q.o||p.o)]}));x.qs=x.parts.flatMap(p=>p.qs)});

/* X = 풀고 있는 시험지. 획을 그을 때마다 저장되어 앱을 껐다 켜도 그대로 남음
   ink[쪽] = 획 목록(쪽 가로 폭을 1로 놓은 좌표) · read[문제] = 읽은 글자 · mark[문제] = true/false/null(못 읽음)
   step: run 푸는 중 · mark 채점 중 · done 결과 */
let X=null,exTick=null,exTool='pen',exFinger=false,exBusy=false,exZ=1,exLast=null;
const EXV=2;
const exE=()=>EXAMS.find(e=>e.id===X.id);
const exSave=()=>save('hj-exam',X);
const exBtn=(cls,on,...t)=>el('button',{class:'btn '+cls,onclick:on},...t);
const exRight=()=>exE().qs.filter(q=>X.mark[q.n]===true).length;
const exScore=()=>Math.round(exRight()/exE().qs.length*100);
const exClock=()=>{const s=Math.max(0,exE().min*60-X.used);return `${s/60|0}:${String(s%60).padStart(2,'0')}`};
const exAns=q=>q.type==='pick'?String(q.a):q.ok[0];
const circ=i=>String.fromCharCode(0x2460+i);

function newExam(){
  if(!X){X=load('hj-exam',null);if(X&&(X.v!==EXV||!EXAMS.some(e=>e.id===X.id)))X=null}
  clearInterval(exTick);
  exTick=setInterval(()=>{
    if(S.mode!=='exam'){clearInterval(exTick);return}
    const t=$('#exTime');
    if(!X||X.step!=='run'||document.hidden||!t||$('#ov').classList.contains('show'))return;
    X.used++;if(X.used%10===0)exSave();
    t.textContent=exClock();
    if(X.used===exE().min*60)exAsk('시험 시간이 끝났어요','시험지를 낼까요?','제출하기',exGrade);
  },1000);
  exHome();
}
function exAsk(title,sub,yes,fn){
  const ov=$('#ov');
  ov.replaceChildren(el('div',{class:'ovbox',role:'dialog','aria-modal':'true','aria-label':title},el('h2',{},title),el('p',{class:'muted'},sub),
    el('div',{class:'row center',style:'margin-top:12px'},exBtn('big',hideOv,'아니요'),exBtn('primary big',()=>{hideOv();fn()},yes))));
  ov.classList.add('show');
}
function exHome(){
  const log=load('hj-exam-log',[]),e=EXAMS[EXAMS.length-1],on=X&&X.step!=='done';
  const go=()=>{X={v:EXV,id:e.id,ink:{},read:{},mark:{},used:0,step:'run',logged:false};exSave();exPaper()};
  $('#stage').className='ex';
  $('#stage').replaceChildren(el('div',{class:'exhome'},
    el('div',{class:'expaper'},el('h2',{},e.name),el('p',{},`${e.qs.length}문제 · ${e.min}분`),
      el('p',{class:'muted'},'시험지에 펜으로 답을 쓰고, 다 풀면 제출해요. 손가락으로는 시험지를 넘기고, ＋ 크게를 누르거나 두 손가락을 벌리면 크게 보여요.'),
      log.length?el('p',{class:'muted'},'지난 점수: '+log.slice(-5).map(l=>`${l.date.slice(5).replace('-','/')} ${l.score}점`).join(' · ')):null),
    on?exBtn('primary big',exPaper,X.step==='mark'?'채점 이어서 하기':'풀던 시험지 이어서 풀기'):null,
    exBtn((on?'':'primary ')+'big',()=>on?exAsk('새 시험지로 풀까요?','쓰던 답은 지워져요.','새 시험지',go):go(),on||X?'새 시험지로 풀기':'시험 시작'),
    X&&X.step==='done'?exBtn('big',exPaper,'채점한 시험지 보기'):null));
}

/* ---------- 시험지 ---------- */
const exLines=(t,end)=>{const a=t.split('|');return a.map((s,i)=>el('div',{class:'ln'+(i<a.length-1&&!(i===a.length-2&&!a[i+1])?' j':'')},el('span',{},...exMarkup(s)),i===a.length-1?end:null))};
const exMarkup=s=>s.split(/(\[[^\]　]+\])/).filter(Boolean).map(t=>t[0]==='['?['[',el('b',{},t.slice(1,-1)),']']:t).flat();
const exBlank=(q,cls='')=>el('span',{class:'bl '+cls,'data-n':q.n},'(',el('i'),')');
function exQEl(q){
  const f=q.p.form,no=el('span',{class:'no'},`${q.n+1}.`);
  const opts=()=>el('div',{class:'ln op'},el('span',{},...q.o.map((t,i)=>el('span',{},circ(i)+' '+t))),exBlank(q));
  return el('div',{class:'q '+f,'data-q':q.n},no,
    f==='word'?[el('div',{class:'ln'},el('span',{},'[ ',el('b',{},q.q),' ]')),opts()]
    :f==='read'?[...exLines(q.q,null),opts()]
    :f==='char'?el('div',{class:'ln'},el('span',{class:'cj'},q.q||q.ch),exBlank(q,'wide'))
    :exLines(q.q,exBlank(q)));
}
const exAskEl=p=>el('div',{class:'ask1'},...exLines(p.ask,null));
const exBogi=(...k)=>el('div',{class:'bogi'},el('b',{},'〈보기〉'),el('div',{},...k));
function exPages(e){
  const [a,b,c,d,f,g]=e.parts,Q=p=>p.qs.map(exQEl);
  const foot=i=>el('div',{class:'pf'},el('span'),el('span',{},`한자실력 ${e.lv} (${i})/(3)쪽`),el('span',{},'(사)한자교육진흥회 · 한자실력평가원'));
  const cells=(n,dash=[])=>el('div',{class:'cells'},...Array.from({length:n},(_,i)=>el('i',{class:dash.includes(i)?'g':''},dash.includes(i)?'-':'')));
  const birth=el('div',{class:'cells'},...['','','년','','','월','','','일'].map((t,i)=>el('i',{class:t?'g':''},t)));
  const notes=['<u>문제지의 급수</u>가 맞는지 확인하세요.','<u>수험번호, 생년월일, 성명(이름)</u>을 정확하게 쓰세요.','감독 선생님의 <u>설명을 듣고 문제를 푸세요</u>.','정답을 <u>바르고 보기 좋게 쓰세요</u>.','필기구는 연필 또는 볼펜을 사용합니다.','답을 고칠 때는 <u>지우개로 지우고 다시 쓰거나</u>,<br><u>두 줄로 긋고 그 옆에 다시 쓰세요</u>.','마지막 문제 <u>50번까지 꼭 확인</u>하세요.','궁금한 것이 있으면 조용히 손을 들어 감독 선생님을 찾으세요.'];
  const ol=el('ol');ol.innerHTML=notes.map(t=>`<li>${t}</li>`).join('');
  const T=(cls,t)=>el('div',{class:cls},t);
  const cover=[el('div',{class:'ctop'},T('code',e.code),T('oval',e.lv[0])),
    el('div',{class:'ttl'},el('p',{},`제 ${e.no} 회`),el('h2',{},'한자실력급수 자격시험'),el('p',{},'(문제지 겸 답안지)')),
    el('div',{class:'info'},
      el('div',{class:'t1'},T('g','급수'),T('w3',e.lv),T('g r2','문항수'),T('r2',String(e.qs.length)),T('g','객'),T('','30'),T('g','주'),T('','20'),T('g','시험시간'),T('w3',`${e.min}분`),T('g','감독위원'),T('w3 sign','(서명)')),
      el('div',{class:'t2'},T('g','수험번호'),cells(14,[3,6,9]),T('g','생년월일'),birth,T('g','성명\n(이름)'),el('div',{class:'nm'},el('span'),el('div',{},T('g','(채점위원만 기록)\n점수'),el('div',{id:'exSc'}))))),
    el('div',{class:'notes'},T('nt','수험생 유의 사항'),ol),
    T('sub','■ 시험이 끝나면 감독위원에게 꼭 제출하세요 !'),
    el('div',{class:'org'},T('','사단법인 한자교육진흥회'),T('','한국한자실력평가원'))];
  const two=(l,r)=>el('div',{class:'cols'},el('div',{},...l),el('div',{},...r));
  return [['cover',cover],
    ['p1',[el('div',{class:'frame'},el('div',{class:'hd'},`제${e.no}회 한자실력급수 〔 `,el('b',{},e.lv),' 〕 문제지'),two([T('blue','객관식 (1~30번)'),exAskEl(a),...Q(a)],[exAskEl(b),...Q(b)])),foot(1)]],
    ['p2',[el('div',{class:'frame'},two([exAskEl(c),exBogi(el('div',{class:'b5'},...[...c.o].map((t,i)=>el('span',{},circ(i)+t)))),...Q(c).slice(0,5)],[...Q(c).slice(5),el('div',{class:'next'},el('u',{},'뒷면'),'에 있는 문제도 ',el('u',{},'꼭'),' 풀어주세요',el('br'),'➜ ➜ ➜ ➜ ➜')])),foot(2)]],
    ['p3',[el('div',{class:'frame'},two([T('blue','주관식 (31~50번)'),exAskEl(d),exBogi(d.eg),...Q(d),exAskEl(f),exBogi(f.eg),...Q(f)],[exAskEl(g),exBogi(el('div',{class:'b3'},...g.o.map(t=>el('span',{},t)))),...Q(g),el('div',{class:'bye'},'- 수고하셨습니다 -')])),foot(3)]]
  ].map(([k,kids],i)=>el('section',{class:'pg '+k,'data-p':i},el('div',{class:'in'},...kids),el('canvas',{class:'ink','aria-label':'답을 쓰는 시험지'})));
}
/* 확대: 화면의 한 점(x,y)이 제자리에 있도록 시험지 폭을 바꿈. 글씨 좌표는 비율이라 그대로 맞음 */
const exRedraw=()=>document.querySelectorAll('#stage .pg').forEach(p=>exInk($('canvas',p),+p.dataset.p));
function exZoom(z,x,y,live){
  const v=$('#exView');if(!v)return;
  z=Math.max(1,Math.min(3,z));
  const pg=[...v.querySelectorAll('.pg')],at=pg.find(p=>p.getBoundingClientRect().bottom>=y)||pg[pg.length-1],b=at.getBoundingClientRect(),fx=(x-b.left)/b.width,fy=(y-b.top)/b.height;
  exZ=z;v.style.setProperty('--z',z);
  const n=at.getBoundingClientRect();v.scrollLeft+=n.left+fx*n.width-x;v.scrollTop+=n.top+fy*n.height-y;
  $('#exZt').textContent=Math.round(z*100)+'%';
  if(!live){exRedraw();save('hj-exam-z',Math.round(z*100)/100)}
}
/* 버튼으로 확대할 때는 방금 쓴 곳(화면에 보이면)을, 아니면 왼쪽 단을 가운데로 */
function exZoomBtn(d){
  const v=$('#exView'),b=v.getBoundingClientRect(),steps=[1,1.5,2,2.5,3],z=d>0?steps.find(s=>s>exZ+.01)||3:steps.slice().reverse().find(s=>s<exZ-.01)||1;
  let x=null,y=b.top+b.height/2;
  if(exLast){const c=v.querySelector(`.pg[data-p="${exLast[0]}"]`).getBoundingClientRect(),px=c.left+exLast[1]*c.width,py=c.top+exLast[2]*c.width;if(px>b.left&&px<b.right&&py>b.top&&py<b.bottom){x=px;y=py}}
  if(x==null)x=exZ>1?b.left+b.width/2:b.left+b.width*.3;
  exZoom(z,x,y);
  if(d>0){v.scrollLeft+=x-(b.left+b.width/2);v.scrollTop+=y-(b.top+b.height/2)}
}
function exPinch(v){
  let g=null;const T=e=>{const [a,b]=e.touches;return {x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}};
  v.addEventListener('touchstart',e=>{if(e.touches.length===2){if(e.cancelable)e.preventDefault();g={...T(e),z:exZ};g.d0=g.d}},{passive:false});
  v.addEventListener('touchmove',e=>{
    if(!g||e.touches.length!==2)return;const t=T(e);
    if(e.cancelable){e.preventDefault();v.scrollLeft-=t.x-g.x;v.scrollTop-=t.y-g.y}
    g.x=t.x;g.y=t.y;const z=g.z*t.d/g.d0;if(Math.abs(z-exZ)>.02)exZoom(z,t.x,t.y,true);
  },{passive:false});
  const end=e=>{if(g&&e.touches.length<2){g=null;exZoom(exZ,v.clientWidth/2,innerHeight/2)}};
  v.addEventListener('touchend',end);v.addEventListener('touchcancel',end);
}
/* 손 가까이에 떠 있는 버튼. 오른손잡이에 맞춰 왼쪽 아래가 기본이고, ⇄로 반대쪽에 옮길 수 있음 */
function exPad(st){
  const side=()=>load('hj-exam-side','l')==='r'?'r':'l',place=()=>{st.classList.toggle('padr',side()==='r');mv.setAttribute('aria-label',`버튼을 ${side()==='r'?'왼쪽':'오른쪽'}으로 옮기기`)};
  const sw=el('button',{class:'sw',onclick:()=>{exTool=exTool==='pen'?'erase':'pen';show()}},
    el('span',{},el('i',{'aria-hidden':'true'},'✏️'),'연필'),el('span',{},el('i',{'aria-hidden':'true'},'🧽'),'지우개'));
  const show=()=>{const r=exTool==='erase';st.classList.toggle('rubbing',r);sw.setAttribute('aria-label',r?'지금은 지우개. 누르면 연필로 바뀜':'지금은 연필. 누르면 지우개로 바뀜');sw.children[0].className=r?'':'on';sw.children[1].className=r?'on':''};
  const mv=el('button',{class:'mv',onclick:()=>{save('hj-exam-side',side()==='r'?'l':'r');place()}},'⇄');
  show();place();
  return el('div',{class:'expad',role:'group','aria-label':'쓰기 도구'},sw,el('button',{class:'un1','aria-label':'방금 쓴 획 지우기',onclick:exUndo},el('i',{'aria-hidden':'true'},'↩'),'되돌리기'),mv);
}
/* 마지막에 쓴 획부터 하나씩 지움. 다시 열어서 쓴 순서를 모르면 지금 보이는 쪽의 마지막 획. 화면 밖의 획은 먼저 보여 주기만 함 */
let exHist=[];
function exUndo(){
  const v=$('#exView'),pgs=[...v.querySelectorAll('.pg')],b=v.getBoundingClientRect(),has=([p,s])=>(X.ink[p]||[]).includes(s);
  while(exHist.length&&!has(exHist[exHist.length-1]))exHist.pop();
  let h=exHist[exHist.length-1];
  if(!h){const my=b.top+b.height/2,p=pgs.findIndex(q=>q.getBoundingClientRect().bottom>=my),a=X.ink[p]||[];if(a.length)h=[p,a[a.length-1]]}
  if(!h){note('되돌릴 글씨가 없어요.');return}
  const [p,s]=h,c=pgs[p].getBoundingClientRect(),xs=s.filter((_,i)=>i%2===0),ys=s.filter((_,i)=>i%2),x=c.left+(Math.min(...xs)+Math.max(...xs))/2*c.width,y=c.top+(Math.min(...ys)+Math.max(...ys))/2*c.width;
  if(x<b.left||x>b.right||y<b.top||y>b.bottom){v.scrollLeft+=x-(b.left+b.width/2);v.scrollTop+=y-(b.top+b.height/2);note('마지막에 쓴 곳이에요. 한 번 더 누르면 지워져요.');return}
  X.ink[p]=X.ink[p].filter(t=>t!==s);exHist.pop();exSave();exInk($('canvas',pgs[p]),p);
}
function exPaper(){
  const st=$('#stage'),run=X.step==='run';
  st.className='ex sheet';
  exTool='pen';
  const pages=exPages(exE()),view=el('div',{id:'exView'},...pages);
  exZ=load('hj-exam-z',1);exLast=null;view.style.setProperty('--z',exZ);
  st.replaceChildren(el('div',{class:'exbar2',id:'exBar'},
      exBtn('sm',()=>{exSave();exHome()},'나가기'),
      run?el('button',{class:'btn sm fing','aria-pressed':String(exFinger),onclick:e=>{exFinger=!exFinger;document.querySelectorAll('#stage .ink').forEach(c=>c.style.touchAction=exFinger?'none':'');e.currentTarget.setAttribute('aria-pressed',String(exFinger));note(exFinger?'손가락으로도 써져요. 넘길 때는 두 손가락으로 밀어요.':'이제 펜으로만 써져요. 손가락으로는 시험지를 넘겨요.')}},'손가락 쓰기'):null,
      el('div',{class:'seg'},...['표지','1쪽','2쪽','3쪽'].map((t,i)=>exBtn('sm',()=>view.scrollTo({top:pages[i].offsetTop-6,left:0,behavior:'smooth'}),t))),
      el('div',{class:'seg zm',role:'group','aria-label':'시험지 크기'},exBtn('sm',()=>exZoomBtn(-1),'－ 작게'),el('span',{id:'exZt'},Math.round(exZ*100)+'%'),exBtn('sm',()=>exZoomBtn(1),'＋ 크게')),
      run?el('span',{class:'tm'},'남은 시간 ',el('b',{id:'exTime'},exClock())):el('span',{class:'tm',id:'exRes'}),
      run?exBtn('sm primary',()=>exAsk('시험지를 제출할까요?',exEmpty()||'제출하면 답을 고칠 수 없어요.','제출하기',exGrade),'제출하기'):null),
    view,...(run?[exPad(st),el('div',{id:'exRub','aria-hidden':'true',hidden:true})]:[]));
  exPinch(view);
  pages.forEach((p,i)=>exInk($('canvas',p),i));
  if(!run)exMarks();
  if(X.step==='mark'&&!exBusy)exGrade();
}
function exEmpty(){const z=exZones(),l=exE().qs.filter(q=>!z[q.n].length).map(q=>q.n+1);return l.length?`안 쓴 문제가 ${l.length}개 있어요: ${l.slice(0,15).join(', ')}${l.length>15?' …':''}번`:''}

/* ---------- 펜 ---------- */
function exInk(cv,p){
  const w=cv.clientWidth,h=cv.clientHeight,r=Math.min(2,devicePixelRatio||1,2400/w),g=cv.getContext('2d');
  if(cv.width!==Math.round(w*r)||cv.height!==Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r)}
  g.setTransform(r,0,0,r,0,0);g.lineCap=g.lineJoin='round';g.strokeStyle='#0B1E6B';g.lineWidth=Math.max(2.4,w*.0042); /* 인쇄 글자와 구별되는 진한 남색, 굵은 연필 */
  const seg=(s,from)=>{g.beginPath();g.moveTo(s[from]*w,s[from+1]*w);if(s.length===from+2)g.lineTo(s[from]*w+.1,s[from+1]*w);for(let i=from+2;i<s.length;i+=2)g.lineTo(s[i]*w,s[i+1]*w);g.stroke()};
  /* 다 쓴 획은 점 사이를 곡선으로 이어 매끄럽게. ㄱ·ㅁ처럼 꺾인 곳은 모서리를 살림 */
  const curve=s=>{if(s.length<6)return seg(s,0);g.beginPath();g.moveTo(s[0]*w,s[1]*w);for(let i=2;i<s.length-2;i+=2){const ax=s[i]-s[i-2],ay=s[i+1]-s[i-1],bx=s[i+2]-s[i],by=s[i+3]-s[i+1],mx=(s[i]+s[i+2])/2*w,my=(s[i+1]+s[i+3])/2*w;
      if(ax*bx+ay*by<.6*Math.hypot(ax,ay)*Math.hypot(bx,by)){g.lineTo(s[i]*w,s[i+1]*w);g.lineTo(mx,my)}else g.quadraticCurveTo(s[i]*w,s[i+1]*w,mx,my)}g.lineTo(s[s.length-2]*w,s[s.length-1]*w);g.stroke()};
  const all=()=>{g.clearRect(0,0,w,h);(X.ink[p]||[]).forEach(curve)};
  all();
  if(X.step!=='run'){cv.style.pointerEvents='none';return}
  let cur=null,pid=null,rub=false,penAt=0;
  const f=v=>Math.round(v/w*1e4)/1e4,pt=e=>{const b=cv.getBoundingClientRect();return [f(e.clientX-b.left),f(e.clientY-b.top)]};
  const wipe=([x,y])=>{const a=X.ink[p]||[],k=a.filter(s=>{for(let i=0;i<s.length;i+=2){const j=Math.max(0,i-2),dx=s[i]-s[j],dy=s[i+1]-s[j+1],t=Math.max(0,Math.min(1,((x-s[j])*dx+(y-s[j+1])*dy)/(dx*dx+dy*dy||1)));if(Math.hypot(s[j]+t*dx-x,s[j+1]+t*dy-y)<.012/exZ)return false}return true});if(k.length<a.length){X.ink[p]=k;all()}};
  /* 지우개가 닿는 자리를 동그라미로 보여 줌 */
  const ring=e=>{const o=$('#exRub');if(!o)return;o.hidden=!e;if(e){const d=2*.012/exZ*w;o.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-d/2}px;top:${e.clientY-d/2}px`}};
  const touches=new Set();
  cv.onpointerdown=e=>{
    if(e.pointerType==='touch'){
      if(!exFinger||performance.now()-penAt<800)return;
      touches.add(e.pointerId);
      if(touches.size>1){cur=null;pid=null;ring(null);all();return} /* 두 손가락은 넘기기·확대 */
    }else if(e.pointerType==='pen')penAt=performance.now();
    if(e.pointerType==='mouse'&&e.button)return;
    e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}
    pid=e.pointerId;rub=exTool==='erase'||(e.buttons&34)>0; /* 펜 옆 버튼·펜 뒤 지우개 */
    cur=pt(e);if(rub){wipe(cur);ring(e)}else seg(cur,0);
  };
  cv.onpointermove=e=>{
    if(!cur||e.pointerId!==pid)return;
    if(e.pointerType==='pen')penAt=performance.now();
    const ev=e.getCoalescedEvents?e.getCoalescedEvents():[],from=cur.length-2;
    (ev.length?ev:[e]).forEach(v=>{const q=pt(v),k=cur.length;if(rub)wipe(q);else if(Math.hypot(q[0]-cur[k-2],q[1]-cur[k-1])>=.0008)cur.push(...q)});
    if(rub)ring(e);else if(cur.length>from+2)seg(cur,from);
  };
  cv.onpointerup=cv.onpointercancel=e=>{
    touches.delete(e.pointerId);
    if(!cur||e.pointerId!==pid)return;
    if(!rub){(X.ink[p]=X.ink[p]||[]).push(cur);exLast=[p,cur[0],cur[1]];exHist.push([p,cur]);all()}
    cur=null;pid=null;ring(null);exSave();
  };
  /* 펜으로 쓰는 동안에는 화면이 밀리지 않게, 손가락은 그대로 스크롤되게 함 */
  cv.style.touchAction=exFinger?'none':'';
  if(cv.exTouch)cv.removeEventListener('touchstart',cv.exTouch); /* 화면 크기가 바뀌어 다시 불려도 하나만 걸리게 */
  cv.addEventListener('touchstart',cv.exTouch=e=>{if(e.cancelable&&(exFinger||performance.now()-penAt<800||[...e.changedTouches].some(t=>t.touchType==='stylus')))e.preventDefault()},{passive:false});
}
/* 획을 어느 문제의 답인지 나눔. 아이들은 받침을 괄호 아래(다음 문제 자리)까지 내려 쓰므로 위치만 보지 않고 쓴 순서도 봄:
   바로 앞 획에 이어 쓴 획은 같은 답으로, 왼쪽으로 되돌아가거나 멀리 옮겨 쓰기 시작하면 새 답으로 봄.
   strokes: [[x,y,x,y…]] 쓴 순서 · zones: [{n,l,r,t,b}] · 돌려주는 값: 획마다 문제 번호(-1은 낙서) */
function exAssign(strokes,zones){
  if(!strokes.length||!zones.length)return strokes.map(()=>-1);
  const H=zones[0].b-zones[0].t,K=zones.length,NONE=K,box=strokes.map(s=>{let l=9,r=-9,t=9,b=-9;for(let i=0;i<s.length;i+=2){l=Math.min(l,s[i]);r=Math.max(r,s[i]);t=Math.min(t,s[i+1]);b=Math.max(b,s[i+1])}return {l,r,t,b,x:(l+r)/2,y:(t+b)/2}});
  /* 괄호에서 벗어난 만큼의 벌점. 아래로 벗어나는 것은 받침일 수 있어 너그럽게 */
  const far=(b,z)=>{const dy=(b.y-(z.t+z.b)/2)/H,dx=Math.max(0,z.l-b.x,b.x-z.r)/H,v=Math.max(0,Math.abs(dy)-.5);return (dy>0?.9:1.6)*v*v+3*dx*dx};
  /* 앞 획과 이어지면 답을 바꾸는 벌점이 큼 */
  const swap=i=>{
    const c=box[i];let l=9,r=-9,t=9,b=-9;
    for(let k=i-1;k>=Math.max(0,i-5);k--){const p=box[k];if(k<i-1&&(p.r<l-H*.6||p.l>r+H*.6||p.b<t-H||p.t>b+H))break;l=Math.min(l,p.l);r=Math.max(r,p.r);t=Math.min(t,p.t);b=Math.max(b,p.b)}
    const gx=Math.max(0,l-c.r,c.l-r)/H,gy=Math.max(0,t-c.b,c.t-b)/H;
    if(c.x<l-H*.4&&c.y>t)return .3;           /* 왼쪽으로 되돌아감 */
    return Math.hypot(gx,gy)>.9?.6:5;
  };
  let cost=[...zones.map(z=>far(box[0],z)),3];const back=[];
  for(let i=1;i<strokes.length;i++){
    const w=swap(i),m=cost.indexOf(Math.min(...cost)),from=[];
    cost=cost.map((c,k)=>{const stay=c,mv=cost[m]+(k===NONE||m===NONE?1:w);from[k]=stay<=mv?k:m;return Math.min(stay,mv)+(k===NONE?3:far(box[i],zones[k]))});
    back.push(from);
  }
  let k=cost.indexOf(Math.min(...cost));const out=[k];
  for(let i=back.length-1;i>=0;i--){k=back[i][k];out.unshift(k)}
  return out.map(k=>k===NONE?-1:zones[k].n);
}
function exZones(){
  const out={};exE().qs.forEach(q=>out[q.n]=[]);
  document.querySelectorAll('#stage .pg').forEach(pg=>{
    const b=pg.getBoundingClientRect(),w=b.width,ink=X.ink[+pg.dataset.p]||[];
    const zs=[...pg.querySelectorAll('.bl')].map(z=>{const r=z.getBoundingClientRect();return {n:+z.dataset.n,l:(r.left-b.left)/w,r:(r.right-b.left)/w,t:(r.top-b.top)/w,b:(r.bottom-b.top)/w}});
    exAssign(ink,zs).forEach((n,i)=>{if(n>=0)out[n].push(ink[i])});
  });
  return out;
}

/* ---------- 글씨 읽기 · 채점 ---------- */
/* 구글 입력 도구의 손글씨 인식. 괄호 안에 쓴 획의 좌표만 보내고 이름이나 표지에 쓴 글씨는 보내지 않음 */
async function exReadInk(strokes,lang){
  let x0=9,y0=9,x1=0,y1=0;strokes.forEach(s=>{for(let i=0;i<s.length;i+=2){x0=Math.min(x0,s[i]);x1=Math.max(x1,s[i]);y0=Math.min(y0,s[i+1]);y1=Math.max(y1,s[i+1])}});
  /* 번호는 크기를 맞춰 보낼 때 가장 잘 읽힘 */
  const k=lang==='en'?Math.min(66/(y1-y0||1),160/(x1-x0||1)):2000,m=20,ink=strokes.map(s=>{const X=[],Y=[];for(let i=0;i<s.length;i+=2){X.push(Math.round((s[i]-x0)*k)+m);Y.push(Math.round((s[i+1]-y0)*k)+m)}return [X,Y,[]]});
  const body=JSON.stringify({options:'enable_pre_space',requests:[{writing_guide:{writing_area_width:Math.round((x1-x0)*k)+2*m,writing_area_height:Math.round((y1-y0)*k)+2*m},ink,language:lang}]});
  const ac=new AbortController(),t=setTimeout(()=>ac.abort(),9000);
  try{
    const r=await fetch('https://inputtools.google.com/request?ime=handwriting&app=mobilesearch&cs=1&oe=UTF-8',{method:'POST',headers:{'Content-Type':'application/json'},body,signal:ac.signal});
    const o=await r.json();if(o[0]!=='SUCCESS')throw new Error(o[0]);
    return o[1][0][1]||[];
  }finally{clearTimeout(t)}
}
const exNum=t=>{const c=[...t.trim()];if(c.length===1){const k=c[0].charCodeAt(0);if(k>=0x2460&&k<=0x2469)return k-0x245f}const s=t.replace(/[\s().,]/g,'').replace(/[lI|ㅣ]/g,'1').replace(/[oOㅇ]/g,'0');return /^\d{1,2}$/.test(s)?+s:null};
/* 읽은 후보 중에서 답을 정함. 번호는 보기 안에 있는 첫 번째 숫자, 한글은 첫 번째 한글 후보 */
function exJudge(q,cands){
  if(q.type==='pick'){const near=cands.map(exNum),v=[...near.filter((_,i)=>/\d/.test(cands[i])),...near].filter(v=>v>=1&&v<=q.o.length); /* 1처럼 생긴 글자(I, l)보다 진짜 숫자가 먼저 */const n=v[0]===1&&v.slice(0,3).includes(10)?10:v[0]; /* 10을 1로 먼저 읽는 일이 있음 */
    return n?{read:String(n),ok:n===q.a}:{read:cands[0]||'',ok:null}}
  const han=cands.map(t=>t.replace(/[^가-힣]/g,'')).filter(Boolean),keys=q.ok.map(k=>k.replace(/ /g,''));
  if(!han.length)return {read:cands[0]||'',ok:null};
  const hit=han.slice(0,3).find(t=>keys.includes(t));
  return {read:hit||han[0],ok:!!hit};
}
/* 거의 곧은 세로획 하나면 숫자 1 */
const exBar1=st=>{if(st.length!==1)return false;const x=st[0].filter((_,i)=>i%2===0),y=st[0].filter((_,i)=>i%2);return Math.max(...x)-Math.min(...x)<(Math.max(...y)-Math.min(...y))*.3};
async function exGrade(){
  if(exBusy)return;exBusy=true;
  const zones=exZones(),x=X;if(X.step==='run')X.step='mark';exSave();
  if(!$('#exRes'))exPaper();
  const todo=exE().qs.filter(q=>X.mark[q.n]==null);let done=0,i=0;
  const work=async()=>{while(i<todo.length){
    const q=todo[i++],s=zones[q.n];
    if(!s.length){x.mark[q.n]=false;x.read[q.n]=''}
    else for(let k=0;k<2;k++){try{const pick=q.type==='pick';let j=exJudge(q,pick&&exBar1(s)?['1']:await exReadInk(s,pick?'en':'ko'));if(pick&&j.ok==null)j=exJudge(q,await exReadInk(s,'ko'));x.mark[q.n]=j.ok;x.read[q.n]=j.read;break}catch(e){x.mark[q.n]=null;x.read[q.n]=''}}
    done++;const r=$('#exRes');if(r&&X===x)r.textContent=`채점하고 있어요… ${done} / ${todo.length}`;
  }};
  if(window.HJ_HOST){
    /* claude.ai 버전: 쓴 답을 모아서 Claude가 읽음 */
    const w=todo.filter(q=>zones[q.n].length),got={};
    todo.forEach(q=>{if(!zones[q.n].length){x.mark[q.n]=false;x.read[q.n]=''}});
    $('#exRes').textContent=`채점하고 있어요… 0 / ${w.length}`;
    try{
      Object.assign(got,await HJ_HOST.read(w.map(q=>({n:q.n,ink:zones[q.n],type:q.type})),k=>{done+=k;const r=$('#exRes');if(r&&X===x)r.textContent=`채점하고 있어요… ${done} / ${w.length}`}));
    }catch(e){if(e&&e.partial)Object.assign(got,e.partial);note(e&&e.code==='not_granted'?'Claude 사용을 허용해야 글씨를 읽을 수 있어요. 다시 읽기를 눌러 주세요.':e&&e.code==='rate_limited'?'지금은 Claude를 많이 써서 잠시 쉬어야 해요. 조금 뒤에 다시 읽기를 눌러 주세요.':'글씨를 다 읽지 못했어요. 다시 읽기를 눌러 주세요.')}
    w.forEach(q=>{const j=exJudge(q,got[q.n]?[got[q.n]]:[]);x.mark[q.n]=j.ok;x.read[q.n]=j.read});
  }else await Promise.all([work(),work(),work(),work()]);
  exBusy=false;if(X!==x)return;exSave();exSettle();
}
/* 낸 시험지를 다시 읽어서 채점. 손으로 고친 표시(man)는 그대로 두고, 끝까지 읽지 못하면 원래 채점으로 되돌림 */
async function exRegrade(){
  if(exBusy)return;
  const was={...X.mark},read={...X.read},x=X;
  X.man=X.man||{};exE().qs.forEach(q=>{if(!X.man[q.n])X.mark[q.n]=null});
  await exGrade();if(X!==x)return;
  exUnsure().forEach(q=>{X.mark[q.n]=was[q.n];X.read[q.n]=read[q.n]});
  X.step='done';exChanged(was);if($('#exRes'))exMarks();
  note(`다시 채점했어요: ${Object.values(was).filter(v=>v).length}개 → ${exRight()}개`);
}
/* 채점이 바뀌면 점수 기록, 틀린 글자, 합격 도장도 맞춤 */
function exChanged(was){
  const e=exE();
  e.qs.forEach(q=>{if(was[q.n]===false&&X.mark[q.n]===true){const c=ALL.find(c=>c.h===q.ch);if(c)hit(c)}});
  const l=load('hj-exam-log',[]);if(l.length){l[l.length-1].score=exScore();save('hj-exam-log',l)}
  const old=e.qs.filter(q=>was[q.n]===true).length;if(X.won==null)X.won=old>=e.pass;
  if(!X.won&&exRight()>=e.pass){X.won=true;award();showOv('시험 합격!',`${exScore()}점 · ${e.qs.length}문제 중 ${exRight()}개 맞혔어요`,()=>{},true,null,'시험지 보기')}
  exSave();
}
const exUnsure=()=>exE().qs.filter(q=>X.mark[q.n]==null);
function exSettle(){
  if(X.step==='mark'&&!exUnsure().length){
    X.step='done';const pass=exRight()>=exE().pass;
    if(!X.logged){
      X.logged=true;X.won=pass;
      exE().qs.forEach(q=>{const c=ALL.find(c=>c.h===q.ch);if(c)(X.mark[q.n]?hit:miss)(c)});
      save('hj-exam-log',load('hj-exam-log',[]).concat({date:today(),id:X.id,score:exScore()}).slice(-30));
      if(pass)award();else logRound();
    }
    exSave();
    if(S.mode==='exam'&&$('#exRes')){if(pass)showOv('시험 합격!',`${exScore()}점 · ${exE().qs.length}문제 중 ${exRight()}개 맞혔어요`,()=>{},true,null,'시험지 보기');$('#exView').scrollTop=0}
  }
  if($('#exRes'))exMarks();
}
/* 시험지 위에 빨간 색연필로 채점한 것처럼 표시. 표시를 누르면 맞음/틀림을 고칠 수 있음 */
function exMarks(){
  const un=exUnsure().length,r=$('#exRes');
  if(exBusy){r.textContent='채점하고 있어요…';return}
  r.replaceChildren(...(un?[`못 읽은 답 ${un}개 (?를 눌러 고쳐 주세요) `,exBtn('sm primary',exGrade,'다시 읽기')]:[el('b',{},`${exScore()}점`),` ${exRight()} / ${exE().qs.length} · 잘못 읽었으면 ○ ／를 눌러 고쳐요 `,exBtn('sm',()=>exAsk('다시 채점할까요?','쓴 글씨를 처음부터 다시 읽어요. 손으로 고친 표시는 그대로 둬요.','다시 채점',exRegrade),'다시 채점')]));
  $('#exSc').textContent=un?'':exScore();
  document.querySelectorAll('#stage .q').forEach(d=>{
    const q=exE().qs[+d.dataset.q],m=X.mark[q.n];
    d.querySelectorAll('.mk,.fix').forEach(k=>k.remove());
    d.append(el('button',{class:'mk '+(m==null?'un':m?'ok':'no2'),'aria-label':`${q.n+1}번 ${m==null?'못 읽음':m?'맞음':'틀림'}, 눌러서 고치기`,onclick:()=>{
      if(exBusy)return;
      const was={...X.mark};X.mark[q.n]=X.mark[q.n]!==true;(X.man=X.man||{})[q.n]=1;
      if(X.step==='done')exChanged(was);
      exSave();exSettle()}},m==null?'?':''));
    if(m!==true){const b=$('.bl',d);b.append(el('em',{class:'fix'},(m==null?'':exAns(q)),X.read[q.n]&&m===false?el('small',{},` 읽은 답: ${X.read[q.n]}`):null))}
  });
}
