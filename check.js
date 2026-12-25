// 데이터 검증: node check.js  (앱과 같은 방식으로 모든 데이터를 읽어 점검)
const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const src=html.slice(html.indexOf('const D={'),html.indexOf('const S=')>0?html.indexOf('const S='):html.indexOf('let S;'));
const ctx={console};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['pron.js','convo.js','toeic.js','japanese.js','more.js','pattern.js','grammar.js','gap.js','textbook.js','story.js','story2.js','cert.js','level.js','fill.js','fill-ja.js','fill-zh.js','fill-es.js','fill-en.js','fill-gram.js','fill-toeic.js','story-ask.js','kanji.js','extra.js','extra2.js','pic.js','pic2.js','pic3.js','pic4.js','eg-ja.js','eg-zh.js','eg-es.js','eg-en.js','eg34.js','eg56.js','plus.js','plus-ja.js','plus-zh.js','plus-es.js','plus-en.js','pron-data.js'])if(fs.existsSync(__dirname+'/'+f))vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),ctx);
vm.runInContext(src.replace('const D=','var D=')+';this.D=D;',ctx);
const D=ctx.D,errs=[];
for(const k in D){const ids={};
  for(const l of D[k].levels){const where=`${k} / ${l.t}`;
    if(l.tab===1&&l.w.length<25)errs.push(`${where}: 회화 문장 25개 미만(${l.w.length})`);if(l.tab===3&&l.w.length<10)errs.push(`${where}: 문법 예문 10개 미만(${l.w.length})`);if(l.tab!==1&&l.tab!==3&&!l.plan&&D[k]!==D.toeic&&l.w.length<30)errs.push(`${where}: 단어 30개 미만(${l.w.length})`);
    if(!l.plan&&l.w.length<4)errs.push(`${where}: 카드가 4장 미만`);
    for(const f of ['m','lab','labm'])for(const [v,n] of count(l.w.map(e=>e[f])))if(n>1)errs.push(`${where}: '${f}' 중복 "${v}" → 퀴즈 보기 겹침`);
    if(l.w[0]?.exr)for(const [v,n] of count(l.w.map(e=>e.exr)))if(n>1)errs.push(`${where}: 읽기 중복 "${v}"`);
    for(const e of l.w){
      if(!e.w||!e.m||!e.lab||!e.say)errs.push(`${where}: 빈 칸 ${JSON.stringify(e)}`);
      if(e.on!=null&&!(e.on&&e.kun&&e.ex&&e.exr&&e.exm))errs.push(`${where}: 한자 항목 칸 부족 ${e.w}`);
      if(/[|]/.test(e.m))errs.push(`${where}: 구분자 오류 ${e.w}`);
      if(k==='zh'&&/^[\u4e00-\u9fff]+$/.test(e.w)&&e.o&&ctx.pinyinHTML(e.o).tones.length!==[...e.w].length-(e.w.slice(1).match(/儿/g)||[]).filter(()=>/r\b/.test(e.o)).length)errs.push(`${where}: 병음 음절 수가 글자 수와 다름 ${e.w} ${e.o}`);
      if(!e.o||!e.k)errs.push(`${where}: 발음 누락(${!e.o?'원어':''}${!e.k?' 한국어':''}) ${e.id}`);
      if(ids[e.id])errs.push(`${where}: id 중복 "${e.id}" (${ids[e.id]}와 겹침)`);ids[e.id]=l.t}}}
for(const k in ctx.GAP){const ws=new Set(D[k].levels.filter(l=>l.tab===3).flatMap(l=>l.w.map(e=>e.w)));
  for(const w of ws)if(!ctx.GAP[k][w])errs.push(`gap ${k}: 빈칸 문제 없음 "${w}"`);
  for(const w in ctx.GAP[k]){const[p,a,...d]=ctx.GAP[k][w].split('|');if(!ws.has(w)||w.substr(+p,a.length)!==a||d.length<2||new Set([a,...d]).size!==d.length+1)errs.push(`gap ${k}: 빈칸 오류 "${w}"`)}}
for(const k in D)for(const l of D[k].levels)for(const r of l.ask||[])if(new Set(r.split('|')).size!==5)errs.push(`${k} / ${l.t}: 이해 문제 칸 오류 ${r}`);
function count(a){const m=new Map;for(const x of a)m.set(x,(m.get(x)||0)+1);return m}
const n=Object.values(D).flatMap(x=>x.levels).reduce((a,l)=>a+l.w.length,0);
console.log(errs.length?errs.join('\n'):'문제 없음',`\n언어 ${Object.keys(D).length}개, 단원 ${Object.values(D).reduce((a,x)=>a+x.levels.length,0)}개, 카드 ${n}장`);
process.exitCode=errs.length?1:0;
