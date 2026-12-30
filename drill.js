/* 급수시험 문제 유형별 연습. 시험지와 같은 꼴의 문제를 새 문장으로 10개씩 냄
   find 뜻 찾기(1~10, 21~30번) · read 소리 읽기(11~20번) · mean 뜻과 소리(31~40번) · word 한자어(41~50번) */
/* 글자|뜻(낱말로 물을 때)|뜻 문장|소리|소리 문장 */
const DRILL=`一|하나|사탕을 [한] 개만 먹었습니다.|일|달리기에서 [一]등을 했습니다.
二|둘|토끼는 귀가 [두] 개입니다.|이|[二]학년 언니와 함께 놀았습니다.
三|셋|세발자전거는 바퀴가 [세] 개입니다.|삼|'아기 돼지 [三]형제'를 읽었습니다.
四|넷|강아지는 다리가 [네] 개입니다.|사|봄, 여름, 가을, 겨울을 [四]계절이라고 합니다.
五|다섯|한 손에는 손가락이 [다섯] 개 있습니다.|오|[五]월에는 어린이날이 있습니다.
六|여섯|개미는 다리가 [여섯] 개입니다.|육|친구네 집은 [六]층에 있습니다.
七|일곱|북두칠성은 별이 [일곱] 개입니다.|칠|[七]월에는 날씨가 덥습니다.
八|여덟|문어는 다리가 [여덟] 개입니다.|팔|[八]월에 바다로 놀러 갔습니다.
九|아홉|[아홉] 밤만 자면 내 생일입니다.|구|불이 나면 일일[九]에 전화합니다.
十|열|두 손의 손가락은 모두 [열] 개입니다.|십|[十] 년 뒤의 내 모습을 그렸습니다.
日|날|오늘은 소풍 가는 [날]입니다.|일|[日]요일에 할머니 댁에 갔습니다.
月|달|밤하늘에 둥근 [달]이 떴습니다.|월|[月]요일 아침에 유치원에 갑니다.
火|불|소방관이 [불]을 껐습니다.|화|[火]요일에 미술 수업이 있습니다.
水|물|목이 말라서 [물]을 마셨습니다.|수|[水]영장에서 물놀이를 했습니다.
木|나무|새가 [나무] 위에 둥지를 지었습니다.|목|식[木]일에 나무를 심었습니다.
土|흙|화분에 [흙]을 담고 씨앗을 심었습니다.|토|[土]요일에 공원에서 놀았습니다.
山|메|가족과 함께 높은 [산]에 올랐습니다.|산|아빠와 등[山]을 했습니다.
口|입|[입]을 크게 벌리고 노래합니다.|구|비상[口]로 차례차례 나갔습니다.
人|사람|놀이터에 [사람]이 많습니다.|인|동생이 [人]형을 안고 잡니다.
子|아들|왕에게는 [아들]이 세 명 있었습니다.|자|부모님은 [子]녀를 사랑합니다.
女|여자|옆 반 선생님은 [여자]입니다.|녀|옛날에 한 소[女]가 살았습니다.
父|아버지|[아버지]와 함께 자전거를 탔습니다.|부|[父]모님께 편지를 썼습니다.
母|어머니|[어머니]께서 책을 읽어 주셨습니다.|모|부[母]님과 시장에 갔습니다.
王|임금|세종대왕은 한글을 만든 [임금]입니다.|왕|동물의 [王]은 사자입니다.
上|위|책상 [위]에 연필이 있습니다.|상|계단을 올라 지[上]으로 나왔습니다.
中|가운데|동그라미 [가운데]에 점을 찍었습니다.|중|수업 [中]에는 떠들지 않습니다.
下|아래|의자 [아래]에 고양이가 있습니다.|하|지[下]철을 타고 놀이공원에 갔습니다.
小|작다|개미는 아주 [작은] 곤충입니다.|소|감기에 걸려 [小]아과에 갔습니다.
白|희다|겨울에 [흰] 눈이 내렸습니다.|백|[白]조가 호수에서 헤엄칩니다.
門|문|추워서 [문]을 닫았습니다.|문|대[門] 앞에서 친구를 만났습니다.
校|학교|언니는 걸어서 [학교]에 갑니다.|교|[校]장 선생님께 인사했습니다.
敎|가르치다|선생님께서 노래를 [가르쳐] 주십니다.|교|[敎]실에서 그림을 그렸습니다.
國|나라|여러 [나라]의 국기를 보았습니다.|국|[國]기에 대하여 경례를 했습니다.
軍|군사|장군은 용감한 [군사]를 이끌었습니다.|군|[軍]인 아저씨께 편지를 썼습니다.
金|쇠|자석에 [쇠]로 만든 못이 붙었습니다.|금|[金]요일에 도서관에 갔습니다.
南|남쪽|겨울이 되면 제비는 [남쪽]으로 날아갑니다.|남|[南]극에는 펭귄이 삽니다.
年|해|새로운 [해]가 되어 한 살 더 먹었습니다.|년|작[年]에 심은 나무가 자랐습니다.
大|크다|코끼리는 몸이 아주 [큰] 동물입니다.|대|[大]문을 활짝 열었습니다.
東|동쪽|아침에 해는 [동쪽]에서 뜹니다.|동|[東]해에서 해돋이를 보았습니다.
萬|일만|천이 열 개 모이면 [일만]입니다.|만|할머니께서 [萬] 원을 주셨습니다.
民|백성|임금은 [백성]을 사랑했습니다.|민|우리나라 국[民]은 투표를 합니다.
北|북쪽|나침반의 바늘은 [북쪽]을 가리킵니다.|북|[北]극곰은 추운 곳에 삽니다.
生|태어나다|어제 귀여운 송아지가 [태어났]습니다.|생|오늘은 내 [生]일입니다.
西|서쪽|저녁에 해는 [서쪽]으로 집니다.|서|[西]쪽 하늘이 붉게 물들었습니다.
先|먼저|동생이 [먼저] 집에 도착했습니다.|선|[先]생님께 인사를 했습니다.
室|집|비가 와서 [집] 안에서 놀았습니다.|실|교[室]을 깨끗이 청소했습니다.
外|바깥|창문 [바깥]에 눈이 옵니다.|외|[外]국에서 온 친구를 만났습니다.
長|길다|기린은 목이 [긴] 동물입니다.|장|동생과 [長]화를 신고 놀았습니다.
弟|아우|흥부는 놀부의 [아우]입니다.|제|형[弟]가 사이좋게 놉니다.
靑|푸르다|가을 하늘이 [푸른]색입니다.|청|[靑]소년 수련관에 갔습니다.
寸|마디|손가락 한 [마디]만큼 자랐습니다.|촌|삼[寸]이 장난감을 사 주셨습니다.
學|배우다|유치원에서 한자를 [배웁]니다.|학|누나는 초등[學]생입니다.
韓|한국|우리나라 이름은 [한국]입니다.|한|명절에 [韓]복을 입었습니다.
兄|형|나보다 나이가 많은 [형]과 놀았습니다.|형|[兄]제가 함께 축구를 합니다.`.split('\n').map(l=>{const f=l.split('|');return {h:f[0],m:f[1],ms:f[2],s:f[3],ss:f[4]}});
/* 41~44번: 8급 글자로 된 한자어 (앞의 열 개는 받은 시험지에 나온 것) */
const DWORDS=`水門|수문|물을 막거나 흘려보내는 문
下山|하산|산에서 내려오는 것
父子|부자|아버지와 아들
日月|일월|해와 달
中小|중소|중간 것과 작은 것
五月|오월|한 해의 다섯째 달
土木|토목|흙과 나무
四十|사십|열이 네 개
火木|화목|땔감으로 쓰는 나무
人口|인구|사는 사람의 수
父母|부모|아버지와 어머니
母女|모녀|어머니와 딸
山水|산수|산과 물
火山|화산|불을 뿜는 산
小人|소인|나이 어린 사람
王子|왕자|임금의 아들
女王|여왕|여자 임금
女子|여자|여자인 사람
上下|상하|위와 아래
水中|수중|물속
山中|산중|산속
白人|백인|피부색이 흰 사람
三月|삼월|한 해의 셋째 달
四月|사월|한 해의 넷째 달
七月|칠월|한 해의 일곱째 달
校長|교장|학교에서 으뜸가는 선생님
學生|학생|학교에 다니며 배우는 사람
先生|선생|가르치는 사람
敎室|교실|공부를 배우는 방
國民|국민|나라의 백성
軍人|군인|나라를 지키는 사람
南北|남북|남쪽과 북쪽
東西|동서|동쪽과 서쪽
大門|대문|집의 큰 문
大小|대소|크고 작음
萬年|만년|아주 오랜 세월
生日|생일|태어난 날
外國|외국|다른 나라
兄弟|형제|형과 아우
靑年|청년|젊은 사람
三寸|삼촌|아버지의 형제
韓國|한국|우리나라
白金|백금|은빛이 나는 귀한 쇠붙이`.split('\n').map(l=>{const f=l.split('|');return {w:f[0],s:f[1],d:f[2]}});
/* 45~50번: 받은 시험지에 나온 교과서 한자어 */
const DBOOK=[['植物','식물','해바라기와 장미는 모두 [植物]입니다.'],['生活','생활','즐겁게 유치원 [生活]을 합니다.'],['工夫','공부','언니가 책상에서 한자 [工夫]를 합니다.'],['內容','내용','이 그림책은 [內容]이 재미있습니다.'],['注意','주의','길을 건널 때는 자동차를 [注意]해야 합니다.'],['學校','학교','형은 아침마다 [學校]에 갑니다.'],['親舊','친구','놀이터에서 [親舊]와 그네를 탔습니다.'],['意見','의견','내 [意見]을 또박또박 말했습니다.'],['文章','문장','짧은 [文章]을 소리 내어 읽었습니다.'],['事物','사물','둘레에 있는 [事物]의 이름을 배웁니다.'],['先生','선생','유치원 [先生]님이 동화를 들려주셨습니다.']].map(([w,s,q])=>({w,s,q}));
const DRILLS={find:['뜻 찾기','시험 1~10번 · 21~30번'],read:['소리 읽기','시험 11~20번'],mean:['뜻과 소리','시험 31~40번'],word:['한자어','시험 41~50번']};
/* 7급·6급처럼 문장이 없는 글자는 뜻과 소리만으로 물음 */
const DBY=new Map(DRILL.map(d=>[d.h,d])),dOf=c=>DBY.get(c.h)||{h:c.h,m:c.hun,s:c.eum},NUMC='①②③④⑤⑥⑦⑧⑨⑩',chOf=h=>ALL.find(c=>c.h===h);
let D=null;const dBag={};
/* 자주 틀린 것 셋까지 먼저, 나머지는 안 나온 것부터. 판을 거듭하면 고른 글자를 모두 만남 */
function dPick(key,list,n,id,bad){
  const old=dBag[key]||[],by=new Map(list.map(x=>[id(x),x]));
  let bag=old.filter(k=>by.has(k));
  const out=shuffle(list.filter(bad)).slice(0,3).map(id);
  while(out.length<Math.min(n,list.length)){
    if(!bag.length)bag=shuffle([...by.keys()].filter(k=>!out.includes(k)));
    const k=bag.shift();if(!out.includes(k))out.push(k);
  }
  dBag[key]=bag.filter(k=>!out.includes(k));
  return shuffle(out).map(k=>by.get(k));
}
/* 보기의 나머지. 뜻이나 소리가 같은 글자가 함께 나와 답이 둘이 되지 않게 함 */
const others=(d,n,from,f)=>{const keys=x=>f==='s'?[x.s]:[x.m,chOf(x.h).hun],seen=new Set(keys(d)),r=[];for(const x of [...shuffle(from),...shuffle(DRILL)]){if(r.length===n)break;const k=keys(x);if(x.h===d.h||k.some(y=>seen.has(y)))continue;k.forEach(y=>seen.add(y));r.push(x)}return r};
const tilesFor=(txt,n)=>{const a=[...txt.replace(/ /g,'')],bank=shuffle([...new Set(DRILL.flatMap(d=>[...(chOf(d.h).hun+chOf(d.h).eum)]))].filter(x=>!a.includes(x)));return shuffle([...a,...bank.slice(0,Math.max(0,n-a.length))])};
function newDrill(){
  const k=S.mode,isBad=d=>wrong[d.h]>0,src=k==='word'?[]:pool().map(dOf);let qs=[];
  if(k==='word'){
    const wb=x=>[...x.w].some(h=>wrong[h]>0),ws=S.review?DWORDS.filter(wb):DWORDS;
    if(ws.length)qs=dPick('word',ws,S.review?10:4,x=>x.w,wb).map(x=>({kind:'tile',big:x.w,ans:x.s,tiles:tilesFor(x.s,8),hs:[...x.w],why:x.d,sub:'어떻게 읽을까요?'}));
    const bk=S.review?[]:dPick('book',DBOOK.filter(x=>!qs.some(q=>q.big===x.w)),6,x=>x.w,()=>false);
    qs.push(...bk.map(x=>({kind:'opt',text:x.q,ans:x.s,opts:shuffle(bk).map(o=>o.s),hs:[],show:x.w,cls:'o6',sub:'[ ] 안의 한자어를 어떻게 읽을까요?'})));
  }else{
    const ds=dPick(k,src,10,d=>d.h,isBad);
    if(k==='find')qs=ds.map((d,i)=>{const w=!d.ms||i<ds.length/2,o=shuffle([d,...others(d,w?3:9,src,'m')]).map(x=>x.h);return {kind:'opt',[w?'word':'text']:w?`[ ${d.m} ]`:d.ms,ans:d.h,opts:o,hs:[d.h],hj:true,cls:w?'':'o10',sub:'[ ] 안의 뜻을 가진 한자를 찾아요'}});
    if(k==='read')qs=ds.map(d=>({kind:'opt',...(d.ss?{text:d.ss}:{big:d.h}),ans:d.s,opts:shuffle([d,...others(d,3,src,'s')]).map(x=>x.s),hs:[d.h],cls:'snd',sub:d.ss?'[ ] 안의 한자를 어떻게 읽을까요?':'어떤 소리로 읽을까요?'}));
    if(k==='mean')qs=ds.map(d=>{const t=say(chOf(d.h));return {kind:'tile',big:d.h,ans:t,tiles:tilesFor(t,10),hs:[d.h],sub:'뜻과 소리를 차례로 눌러요'}});
  }
  D={k,qs,i:0,right:0,lock:false};
  if(!qs.length){$('#stage').replaceChildren(el('div',{class:'empty'},el('p',{style:'font-size:22px;margin:0 0 6px'},'여기서 복습할 틀린 글자가 없어요'),el('p',{class:'muted',style:'margin:0 0 12px'},'새 문제로 연습해 볼까요?'),el('button',{class:'btn primary',onclick:()=>{S.review=false;renderLevels();newDrill()}},'새 문제 풀기')));return}
  drawDrill();
}
/* 문장에서 [ ] 안을 도드라지게 */
/* \u2060: '[小]아과'처럼 붙은 낱말이 줄 끝에서 갈라지지 않게 */
const marked=t=>t.split(/(\[[^\]]*\])/).flatMap((x,i,a)=>x[0]!=='['?[x]:[/\S$/.test(a[i-1]||'')?'\u2060':'',x,/^\S/.test(a[i+1]||'')?'\u2060':'']).map(x=>x[0]==='['?el('b',{class:'mkd'},...x.split(/([\u4e00-\u9fff\uf900-\ufaff]+)/).map(t=>/[\u4e00-\u9fff\uf900-\ufaff]/.test(t)?el('span',{class:'hj'},t):t)):x);
function drawDrill(){
  const q=D.qs[D.i];D.lock=false;
  const dots=el('div',{class:'dots','aria-label':`${D.qs.length}문제 중 ${D.i+1}번째`},...D.qs.map((x,i)=>el('span',{class:'dot'+(x.res?' '+x.res:'')+(i===D.i?' cur':'')})));
  const bar=el('div',{class:'bar'},el('div',{class:'dtype'},DRILLS[D.k][1]),dots,el('div',{class:'muted',id:'qscore'},`맞힌 문제 ${D.right}`));
  const prompt=el('div',{class:'qp',style:'--lc:var(--sun)'},
    q.big?el('span',{class:'h'+(q.big.length>1?' h2w':'')},q.big):q.word?el('p',{class:'dword'},...marked(q.word)):el('p',{class:'dtext'},...marked(q.text)),
    q.text?el('button',{class:'btn sm',onclick:()=>speakText(D.k==='find'?q.text.replace(/[\[\]]/g,''):q.text.replace(/\[[^\]]*\]/,'땡땡'))},'문장 듣기'):null,
    el('p',{class:'ask'},q.sub));
  let body;
  if(q.kind==='opt')body=el('div',{class:'opts4 '+(q.cls||'')},...q.opts.map((o,i)=>el('button',{class:'opt',onclick:e=>dAnswer(o===q.ans,e.currentTarget,o)},el('span',{class:'n','aria-hidden':'true'},NUMC[i]),el('span',{class:q.hj?'h':'s'},o))));
  else{
    const put=[],n=[...q.ans.replace(/ /g,'')].length,slots=[];
    const draw=()=>slots.forEach((s,i)=>{s.textContent=put[i]?put[i].textContent:'';s.classList.toggle('on',!!put[i])});
    const take=()=>{if(D.lock||!put.length)return;put.pop().disabled=false;draw()};
    const row=el('div',{class:'slots',role:'group','aria-label':'내 답'},...[...q.ans].map(c=>{if(c===' ')return el('span',{class:'gap'});const s=el('button',{class:'slot','aria-label':'지우기',onclick:take});slots.push(s);return s}));
    body=el('div',{class:'tileb'},row,
      el('div',{class:'tiles'},...q.tiles.map(t=>el('button',{class:'opt tile',onclick:e=>{
        if(D.lock||put.length===n)return;const b=e.currentTarget;b.disabled=true;put.push(b);draw();
        if(put.length===n){const got=put.map(x=>x.textContent),want=[...q.ans.replace(/ /g,'')];
          got.forEach((g,i)=>slots[i].classList.add(g===want[i]?'good':'bad'));
          dAnswer(got.join('')===want.join(''),row,got)}
      }},t))),
      el('button',{class:'btn sm',id:'undo',onclick:take},'한 글자 지우기'));
  }
  $('#stage').replaceChildren(bar,prompt,body,el('div',{class:'fb',id:'qfb'}));
}
function dAnswer(ok,node,got){
  const q=D.qs[D.i];if(q.res)return;D.lock=true;q.res=ok?'r':'w';
  document.querySelectorAll('#stage .opt').forEach(b=>{b.disabled=true;if(q.kind==='opt'&&b.lastChild.textContent===q.ans)b.classList.add('good')});
  if(!ok&&q.kind==='opt')node.classList.add('bad');
  $('#undo')?.remove();
  /* 한자어는 잘못 읽은 글자만 틀린 글자로 */
  q.hs.forEach((h,i)=>{const c=chOf(h);if(ok||(q.hs.length>1&&got[i]===q.ans[i]))hit(c);else miss(c)});
  if(ok){D.right++;sfx.good();const r=node.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2)}else sfx.bad();
  document.querySelectorAll('.dot')[D.i]?.classList.add(q.res);$('#qscore').textContent=`맞힌 문제 ${D.right}`;
  const c=q.hs.length===1?chOf(q.hs[0]):null,txt=c?say(c):q.ans,last=D.i===D.qs.length-1;
  if(S.voice)speakText(txt);
  $('#qfb').replaceChildren(
    el('div',{class:'fbcard'},c?el('span',{class:'te'},c.emo):null,el('span',{class:'th'},c?c.h:q.big||q.show),el('div',{},el('div',{class:'fbt'},(ok?['딩동댕! ','최고야! ','멋져요! ','우와! '][Math.random()*4|0]:'정답은 ')+txt),el('div',{class:'fbh'},c?c.hint:q.why||'교과서에 나오는 한자어예요'))),
    el('button',{class:'btn primary big',onclick:()=>{if(last)endDrill();else{D.i++;drawDrill()}}},last?'결과 보기':'다음 문제'));
  $('#qfb .btn')?.focus({preventScroll:true});
}
function endDrill(){
  const n=D.qs.length,r=D.right,need=Math.ceil(n*.7),pass=r>=need;
  if(pass)award();
  showOv(pass?`${DRILLS[D.k][0]} 통과!`:'좋은 연습이었어요',`${n}문제 중 ${r}개 맞혔어요`+(pass?'':` · ${need}개 이상 맞히면 도장을 받아요`),newDrill,pass);
}
