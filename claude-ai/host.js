/* claude.ai 버전에서만 쓰는 연결부. 거기서는 외부 주소로 보낼 수 없어서
   글씨 읽기는 Claude, 기록은 구글 캘린더·시트 커넥터, 읽어주기는 필요할 때 Claude 음성을 씀 */
window.HJ_HOST=(()=>{
  const use=n=>Promise.resolve().then(()=>window.claude.use(n)).catch(()=>null);
  let tts=null;use('tts').then(t=>{tts=t});
  const GC='Google Calendar',GS='Google Sheets',CALID='pgbf8kit0j7s9f54h3mjf6lla0@group.calendar.google.com',SHEET='1BVnYN8s928ybcwg58pJkc_mw3eH-nh5-XPavThZzqf0';
  const err=(e,name)=>{const c=e&&e.code;
    return c==='needs_reauth'?`${name} 연결이 만료됐어요. Claude 설정의 커넥터에서 다시 연결해 주세요.`
      :c==='server_not_connected'||c==='selection_required'?`이 계정에 ${name} 커넥터가 없어요. Claude 설정의 커넥터에서 추가해 주세요.`
      :['not_in_manifest','approval_required','consent_required','not_granted'].includes(c)?`${name} 사용을 허용해야 기록할 수 있어요. 버튼을 다시 누르고 허용해 주세요.`
      :c==='blocked_by_policy'?`조직 정책으로 ${name} 기록이 막혀 있어요.`
      :c==='tool_error'?`${name}가 기록을 거절했어요: ${e.message||''}`
      :`${name}에 기록됐는지 확실하지 않아요. 확인한 뒤 필요하면 다시 눌러 주세요.`};
  async function record(){
    if(calBusy)return;
    const d=dayLog();
    if(!d.ok.length&&!d.bad.length){note('오늘 공부한 내용이 아직 없어요. 한 판 하고 다시 눌러 주세요.');return}
    const mcp=await use('mcp');
    if(!mcp){note('여기서는 캘린더와 시트에 연결할 수 없어요. 아빠 계정으로 로그인한 Claude에서 열어 주세요.');return}
    const r=d.rounds,desc=[`짝 맞추기 ${r.match||0}판 · 카드 공부 ${r.flash||0}바퀴 · 퀴즈 통과 ${r.quiz||0}번 · 쓰기 도장 ${r.write||0}번 · 급수시험 ${r.exam||0}번`,`맞힌 글자 (${d.ok.length}자): ${d.ok.join(' ')||'없음'}`,`틀린 글자 (${d.bad.length}자): ${d.bad.join(' ')||'없음'}`].join('\n');
    const summary=`연우 한자 공부 ${d.ok.length}자`,x=new Date(d.date+'T00:00:00');x.setDate(x.getDate()+1);
    const p=n=>String(n).padStart(2,'0'),end=`${x.getFullYear()}-${p(x.getMonth()+1)}-${p(x.getDate())}`,msgs=[];
    calBusy=true;$('#calBtn').textContent='기록하는 중…';
    try{
      if(d.eventId){await mcp.callTool(GC,'update_event',{calendarId:CALID,eventId:d.eventId,summary,description:desc});msgs.push('캘린더 기록을 새로 고쳤어요.')}
      else if(d.sent)msgs.push('캘린더에는 오늘 이미 올렸어요.');
      else{
        const res=await mcp.callTool(GC,'create_event',{calendarId:CALID,summary,description:desc,allDay:true,startTime:d.date+'T00:00:00',endTime:end+'T00:00:00',useDefaultReminders:false,availability:'AVAILABILITY_FREE'});
        d.eventId=findId(res&&res.payload);d.sent=true;save('hj-day',d);msgs.push("'연우일정' 캘린더에 기록했어요.");
      }
    }catch(e){msgs.push(err(e,'구글 캘린더'))}
    try{
      const n=new Date();
      await mcp.callTool(GS,'append_values',{spreadsheetId:SHEET,range:'A1',values:[[d.date,`${p(n.getHours())}:${p(n.getMinutes())}`,d.ok.length,d.bad.length,d.ok.join(' '),d.bad.join(' '),r.match||0,r.flash||0,r.quiz||0,r.write||0]]});
      msgs.push('구글 시트에 한 줄 추가했어요.');
    }catch(e){msgs.push(err(e,'구글 시트'))}
    calBusy=false;$('#calBtn').textContent='기록 남기기';note(msgs.join(' '));
  }
  /* 답 칸을 번호표와 함께 한 장에 모아 그림. 표지나 이름은 들어가지 않음 */
  function sheet(items){
    const W=520,H=190,cv=document.createElement('canvas'),g=cv.getContext('2d');cv.width=W*2;cv.height=H*Math.ceil(items.length/2);
    g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.lineCap=g.lineJoin='round';
    items.forEach((it,i)=>{
      const X=i%2*W,Y=(i>>1)*H;g.strokeStyle='#bbb';g.lineWidth=2;g.strokeRect(X+1,Y+1,W-2,H-2);
      g.fillStyle='#c22';g.font='bold 26px sans-serif';g.fillText('#'+(it.n+1),X+10,Y+34);
      const xs=it.ink.flatMap(s=>s.filter((_,k)=>k%2===0)),ys=it.ink.flatMap(s=>s.filter((_,k)=>k%2)),x0=Math.min(...xs),y0=Math.min(...ys);
      const w=Math.max(...xs)-x0||.001,h=Math.max(...ys)-y0||.001,k=Math.min((W-120)/w,(H-40)/h,6000);
      const ox=X+95+((W-115)-w*k)/2,oy=Y+(H-h*k)/2;g.strokeStyle='#111';g.lineWidth=6;
      it.ink.forEach(s=>{g.beginPath();g.moveTo(ox+(s[0]-x0)*k,oy+(s[1]-y0)*k);if(s.length===2)g.lineTo(ox+(s[0]-x0)*k+.1,oy+(s[1]-y0)*k);for(let j=2;j<s.length;j+=2)g.lineTo(ox+(s[j]-x0)*k,oy+(s[j+1]-y0)*k);g.stroke()});
    });
    return new Promise(r=>cv.toBlob(r,'image/png'));
  }
  /* items: [{n, ink, type}] → {n: 읽은 글자}. 못 읽은 것은 빠짐. 정답은 알려주지 않고 보이는 대로만 읽게 함 */
  async function read(items,onDone){
    const sample=await use('sample');if(!sample)throw new Error('여기서는 Claude로 글씨를 읽을 수 없어요.');
    if(!(await sample.limits()).images)throw new Error('여기서는 그림을 읽을 수 없어요.');
    const out={},parts=[];for(let i=0;i<items.length;i+=10)parts.push(items.slice(i,i+10));
    for(const p of parts){
      const nums=p.filter(x=>x.type==='pick').map(x=>x.n+1),kor=p.filter(x=>x.type!=='pick').map(x=>x.n+1);
      const ask=`A young Korean child wrote exam answers by hand. The image is a grid of boxes; the red label #N in each box is the question number, and the black ink is the child's writing.
Transcribe the black ink in each box exactly as written. Do not correct spelling, do not guess an answer from knowledge, and do not include the red label.
${nums.length?`Boxes ${nums.map(n=>'#'+n).join(', ')} hold one number from 1 to 10 (it may be circled).\n`:''}${kor.length?`Boxes ${kor.map(n=>'#'+n).join(', ')} hold Korean Hangul syllables.\n`:''}If a box cannot be read, use "".
Reply with only a JSON object mapping each question number to a string, for example {"${p[0].n+1}":"..."}.`;
      let v;try{v=await sample.json(ask,{images:[await sheet(p)],modelTier:'default',cache:false})}catch(e){throw Object.assign(new Error('read'),{code:e&&e.code,partial:out})}
      p.forEach(x=>{const t=v&&v[String(x.n+1)];if(t!=null)out[x.n]=String(t).slice(0,20)});
      onDone&&onDone(p.length);
    }
    return out;
  }
  const speak=t=>{if(tts)tts.speak(t,{language:'ko',rate:.9}).catch(()=>{})};
  return {record,read,speak,sheet};
})();
