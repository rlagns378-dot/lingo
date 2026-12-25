/* 발음 도구: 가나→한글, 스페인어 철자→IPA(스페인 표준), 중국어 병음 성조 표시 */
{
// ---------- 가나 → 한글 ----------
const kata2hira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const R='아이우에오|카키쿠케코|가기구게고|사시스세소|자지즈제조|타치츠테토|다지즈데도|나니누네노|하히후헤호|바비부베보|파피푸페포|마미무메모|야 유 요|라리루레로'.split('|');
const H='あいうえお|かきくけこ|がぎぐげご|さしすせそ|ざじずぜぞ|たちつてと|だぢづでど|なにぬねの|はひふへほ|ばびぶべぼ|ぱぴぷぺぽ|まみむめも|や ゆ よ|らりるれろ'.split('|');
const K1={};H.forEach((row,i)=>[...row].forEach((c,j)=>{if(c!==' ')K1[c]=R[i][j]}));Object.assign(K1,{わ:'와',を:'오',ゔ:'부'});
// 요음(작은 ゃゅょ)과 외래어용 작은 모음
const Y={き:'캬큐쿄',ぎ:'갸규교',し:'샤슈쇼',じ:'자주조',ち:'차추초',に:'냐뉴뇨',ひ:'햐휴효',び:'뱌뷰뵤',ぴ:'퍄퓨표',み:'먀뮤묘',り:'랴류료'};
const SM={ふぁ:'파',ふぃ:'피',ふぇ:'페',ふぉ:'포',てぃ:'티',でぃ:'디',うぃ:'위',うぇ:'웨',うぉ:'워',じぇ:'제',ちぇ:'체',しぇ:'셰',ゔぁ:'바'};
const addJong=(s,j)=>{const c=s.charCodeAt(s.length-1)-0xAC00;return c<0||c>11171||c%28?s:s.slice(0,-1)+String.fromCharCode(0xAC00+c+j)};
const vowelOf=h=>{const c=h.charCodeAt(0)-0xAC00;return c<0||c>11171?'':['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'][Math.floor(c/28)%21]};
window.kana2ko=(s,longMark)=>{s=kata2hira(s).replace(/-/g,'');let out='';
  for(let i=0;i<s.length;i++){const c=s[i],n=s[i+1];
    if(SM[c+n]){out+=SM[c+n];i++;continue}
    if('ゃゅょ'.includes(n)&&Y[c]){out+=Y[c]['ゃゅょ'.indexOf(n)];i++;continue}
    if(c==='ん'){const nx=K1[s[i+1]]||'';out=addJong(out,/^[마미무메모바비부베보파피푸페포]/.test(nx)?16:/^[카키쿠케코가기구게고]/.test(nx)?21:4);continue}
    if(c==='っ'){const nx=K1[s[i+1]]||'';out=addJong(out,/^[카키쿠케코가기구게고]/.test(nx)?1:/^[파피푸페포바비부베보]/.test(nx)?17:19);continue}// 촉음은 뒤 자음 소리로
    if(c==='ー'){out+='-';continue}
    const last=out.charCodeAt(out.length-1)-0xAC00;// 받침 있는 글자 뒤(ん·っ)는 장음 아님
    if(longMark&&last>=0&&last<=11171&&!(last%28)&&((c==='う'&&/^(o|yo|u|yu)$/.test(vowelOf(out.slice(-1))))||(c==='い'&&/^e$/.test(vowelOf(out.slice(-1)))))){out+='-';continue}
    out+=K1[c]||c}
  return out};
// 문장용: 한자·가타카나가 시작되는 곳에서 띄우고 조사 は·へ는 와·에로 읽음. 가나와 짝이 안 맞으면 kana2ko 그대로
window.jaSay=(w,k)=>{const P='[、。！？!?「」“”\\s]',N='(?!ず|じめ|や[くい]|なし|なれ|っき|さみ)';
  const cs=w.match(/[^ぁ-ん、。！？!?「」“”\s]*[ぁ-ん]*[、。！？!?「」“”\s]*/g).filter(Boolean).map(c=>c.match(/^([^ぁ-ん、。！？!?「」“”\s]*)([ぁ-ん]*)(.*)$/));
  const m=kata2hira(k).match(new RegExp('^'+P+'*'+cs.map((c,i)=>(c[1]?'('+c[1].replace(/([ァ-ヶー]+)|母|[^ァ-ヶー母]+/g,(x,y)=>y?kata2hira(y):x==='母'?'(?:はは|かあ|ぼ)':'(?![んっゃゅょー])[^、。！？!?「」“”\\s]+?')+')':'()')+c[2]+P+(c[1]&&!c[2]&&c[3]&&i<cs.length-1?'+':'*')).join('')+'$'));
  if(!m)return kana2ko(k,1);
  return cs.map((c,i)=>{const more=i<cs.length-1;let t=c[2];
    t=t.replace(/ならでは/g,'ならでわ');if(c[1])t=t.replace(new RegExp('^([みりちいしきえけせれめ]?|たり)は'+N),'$1わ ').replace(/^へ/,'え ');
    t=t.replace(new RegExp('(に|で|と|の|て|から|まで|とき|こと|もの|ほう|ころ|これ|それ|あれ|ここ|そこ|ちら|わたし|あなた|だけ|より|さん|ため)は'+N,'g'),'$1わ ').replace(/を/g,'を ');
    if(more||c[3])t=t.replace(/は$/,'わ').replace(/へ$/,'え').replace(/(?<=[ぁ-ん])((?<!な)お|(?<![んかまあち])ご)$/,' $1');
    const glue=!c[3]&&(/(^|\s)[おご]$/.test(t)&&!(c[1]&&t.length===1)||c[1]&&/^[りべっえきみしけげれめせちびぎじつ]$/.test(t));// お湯, 食べ物처럼 한 낱말이면 붙임
    return kana2ko(m[i+1]+t,1)+c[3].replace(/、/g,', ').replace(/[。！？!?]/g,x=>more?({'。':'. ','！':'! ','？':'? '}[x]||x):'').replace(/「/g,'“').replace(/」/g,'”')+(more&&!glue?' ':'')}).join('').replace(/\s+/g,' ').replace(/ ([,.!?”])/g,'$1').replace(/“ /g,'“').trim()};

// ---------- 스페인어 → IPA ----------
window.esIPA=text=>text.replace(/[¿¡]/g,'').split(/\s+/).map(w=>{
  const lw=w.toLowerCase().replace(/[.,!?;:]/g,'');if(!lw)return'';
  const acc=lw.search(/[áéíóú]/);let s=lw.normalize('NFC'),p=[];// p: [소리, 모음여부, 강세여부, 강모음여부]
  for(let i=0;i<s.length;i++){const c=s[i],n=s[i+1]||'',nn=s[i+2]||'';const V=(x,str,accent)=>p.push([x,1,accent,str]);
    if('aeo'.includes(c))V(c,1,0);else if('áéó'.includes(c))V({á:'a',é:'e',ó:'o'}[c],1,1);
    else if(c==='í'||c==='ú')V(c==='í'?'i':'u',1,1);else if(c==='i'||c==='u')V(c,0,0);else if(c==='ü')V('w',0,0);
    else if(c==='y'){if(!n||!/[aeiouáéíóú]/.test(n))V('i',0,0);else p.push(['ʝ',0])}
    else if(c==='c'&&n==='h'){p.push(['tʃ',0]);i++}
    else if(c==='l'&&n==='l'){p.push(['ʝ',0]);i++}
    else if(c==='r'&&n==='r'){p.push(['r',0]);i++}
    else if(c==='q'){p.push(['k',0]);if(n==='u')i++}
    else if(c==='g'&&n==='u'&&/[eiéí]/.test(nn)){p.push(['ɡ',0]);i++}
    else if(c==='g')p.push([/[eiéí]/.test(n)?'x':'ɡ',0]);
    else if(c==='c')p.push([/[eiéí]/.test(n)?'θ':'k',0]);
    else if(c==='z')p.push(['θ',0]);else if(c==='j')p.push(['x',0]);else if(c==='ñ')p.push(['ɲ',0]);
    else if(c==='h'){}else if(c==='v'||c==='b')p.push(['b',0]);else if(c==='x')p.push(['ks',0]);
    else if(c==='r')p.push([i===0||/[nls]/.test(s[i-1]||'')?'r':'ɾ',0]);
    else p.push([c,0])}
  // 약모음 i,u: 다른 모음 옆이면 반모음 j,w
  p.forEach((x,i)=>{if(x[1]&&!x[3]&&!x[2]){const prevV=p[i-1]&&p[i-1][1],nextV=p[i+1]&&p[i+1][1];if(nextV&&p[i+1][0]!==x[0])x[0]=x[0]==='i'?'j':'w',x[1]=0}});
  // 음절핵 = 연속 모음 중 강모음은 각자 핵(모음 충돌), 약모음은 앞 핵에 붙음
  const nuc=[];p.forEach((x,i)=>{if(!x[1])return;const prev=p[i-1];if(prev&&prev[1]&&!(x[3]||x[2])&&nuc.length)return;nuc.push(i)});
  if(!nuc.length)return p.map(x=>x[0]).join('');
  let st=acc>=0?nuc.findIndex(i=>p[i][2]):(/[aeiouns]$/.test(lw.normalize('NFD').replace(/[̀-ͯ]/g,''))?nuc.length-2:nuc.length-1);
  if(st<0)st=0;
  if(nuc.length>1){// 강세 음절 앞에 ˈ: 시작 자음(겹자음 pr·bl 등, 반모음 포함)부터
    let start=nuc[st];while(start>0&&!p[start-1][1])start--;
    const cons=nuc[st]-start;let on=start;
    if(st>0){const cl=p.slice(start,nuc[st]).map(x=>x[0]);let keep=cl.length;
      if(cl.length>=2){const two=cl.slice(-2).join('');keep=/^[pbtdkɡf][ɾl]$/.test(cl.slice(-2).join(''))&&!/^[td]l$/.test(two)?2:/[jw]$/.test(two)?(/^[pbtdkɡf][ɾl]/.test(cl.slice(-3,-1).join(''))?3:2):1}
      on=nuc[st]-Math.min(keep,cons)}
    p.splice(on,0,['ˈ',0])}
  return p.map(x=>x[0]).join('')}).join(' ');

// ---------- 병음 성조 ----------
const TONE={āēīōūǖ:1,áéíóúǘ:2,ǎěǐǒǔǚ:3,àèìòùǜ:4};
const toneOf=syl=>{for(const k in TONE)if([...syl].some(c=>k.includes(c)))return TONE[k];return 5};
const isV=c=>/[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/i.test(c);
// 병음 한 단어를 음절로 자름: 모음 묶음마다 한 음절, 사이 자음은 n·ng·r 받침을 앞에 남기고 나머지는 뒤로
const syllables=w=>{const parts=[];let cur='',i=0;const s=w;
  const groups=[];let m;const re=/[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+/gi;while((m=re.exec(s)))groups.push([m.index,m.index+m[0].length]);
  if(groups.length<2)return[w];let start=0;
  for(let g=0;g<groups.length-1;g++){const a=groups[g][1],b=groups[g+1][0],cl=s.slice(a,b).toLowerCase();
    let cut=a;if(cl.startsWith("'"))cut=a;else if(cl.startsWith('ng')&&cl.length>2)cut=a+2;else if(cl[0]==='n'&&cl.length>1)cut=a+1;else if(cl[0]==='r'&&cl.length>1&&/^[eēéěè]$/i.test(s.slice(groups[g][0],a)))cut=a+1;
    parts.push(s.slice(start,cut).replace("'",''));start=cut}
  parts.push(s.slice(start).replace("'",''));return parts};
window.pinyinHTML=py=>{const tones=[];
  const html=py.split(/(\s+|[,，。.?？!！])/).map(tok=>{if(!/[a-zü]/i.test(tok))return tok;
    return syllables(tok).map(sy=>{const t=toneOf(sy);tones.push(t);return`<span class="t${t}">${sy}<sup>${t}</sup></span>`}).join('')}).join('');
  const notes=[];for(let i=0;i<tones.length-1;i++)if(tones[i]===3&&tones[i+1]===3){notes.push('3성이 연속되면 앞의 3성은 2성처럼 올려 읽어요');break}
  return{html,tones,note:notes[0]||''}};

// 자체 점검
console.assert(jaSay('今日は家で休む','きょうはいえでやすむ')==='쿄-와 이에데 야스무'&&jaSay('母へお菓子を送るはずです','ははへおかしをおくるはずです')==='하하에 오카시오 오쿠루하즈데스'&&jaSay('夏休みはいつですか？','なつやすみはいつですか')==='나츠야스미와 이츠데스카','일본어 문장 발음');
console.assert(kana2ko('がっこう',1)==='각코-'&&kana2ko('しんぶん',1)==='심분'&&kana2ko('ちゅうごく',1)==='추-고쿠'&&kana2ko('げんいん',1)==='겐인'&&kana2ko('ニチ・ジツ')==='니치・지츠',kana2ko('がっこう',1),kana2ko('しんぶん',1),kana2ko('ちゅうごく',1));
console.assert(esIPA('gracias')==='ˈɡɾaθjas'&&esIPA('mañana')==='maˈɲana'&&esIPA('hola')==='ˈola'&&esIPA('ciudad')==='θjuˈdad'&&esIPA('perro')==='ˈpero',esIPA('gracias'),esIPA('mañana'),esIPA('hola'),esIPA('ciudad'),esIPA('perro'));
console.assert(syllables('Zhōngguó').join('|')==='Zhōng|guó'&&syllables('jīntiān').join('|')==='jīn|tiān'&&syllables('xièxie').join('|')==='xiè|xie'&&syllables('Hánguó').join('|')==='Hán|guó',syllables('Zhōngguó'),syllables('Hánguó'));
console.assert(pinyinHTML('nǐ hǎo').tones.join()==='3,3'&&pinyinHTML('xièxie').tones.join()==='4,5');
}
