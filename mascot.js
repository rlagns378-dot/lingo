/* 캐릭터 「걸음이」: 새싹을 달고 운동화를 신은 아기 거북이(직접 그림). mascot('hi'|'ok'|'bad'|'win') → SVG. 색은 index.html의 --ch-* */
/* 꾸미기 그림. 자리: head·face·neck은 SVG 조각, shell은 등껍질 색. 받는 조건은 index.html의 WEARS */
const DRESS={
  straw:'<ellipse cx="60" cy="29" rx="41" ry="8" fill="var(--color-accent-deep)"/><path d="M36 28Q36 5 60 5t24 23q-24 7-48 0z" fill="var(--color-accent)"/><path d="M36 28q0-4 1-7 23 6 46 0 1 3 1 7-24 7-48 0z" fill="var(--ch-shoe)"/>',
  cap:'<path d="M28 34Q30 9 60 9t31 25q-31-9-63 0z" fill="var(--ch-shoe)"/><path d="M60 27q35-2 48 11-20 1-48-3z" fill="var(--bs-6)"/><circle cx="60" cy="9" r="4" fill="var(--ch-belly)"/>',
  grad:'<path d="M36 34V20h48v14q-24-9-48 0z" fill="var(--bs-hat)"/><path d="M60 3l44 14-44 14-44-14z" fill="var(--ch-ink)" stroke="var(--bs-1)" stroke-width="2" stroke-linejoin="round"/><path d="M60 17l35 5v13" fill="none" stroke="var(--color-accent)" stroke-width="3" stroke-linecap="round"/><circle cx="95" cy="37" r="4" fill="var(--color-accent)"/>',
  crown:'<path d="M36 31L31 6l15 10L60 2l14 14L89 6l-5 25q-24-8-48 0z" fill="var(--color-accent)" stroke="var(--color-accent-deep)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="60" cy="20" r="3.5" fill="var(--ch-shoe)"/>',
  glass:'<g fill="none" stroke="var(--ch-ink)" stroke-width="3"><circle cx="44" cy="47" r="11.5"/><circle cx="76" cy="47" r="11.5"/><path d="M55.5 46q4.5-3 9 0"/></g>',
  sun:'<path d="M29 40h28v7q0 11-14 11T29 47zM63 40h28v7q0 11-14 11T63 47z" fill="var(--ch-ink)"/><path d="M29 42h62" stroke="var(--ch-ink)" stroke-width="4" stroke-linecap="round"/><path d="M35 45l5 0M69 45l5 0" stroke="var(--ch-belly)" stroke-width="3" stroke-linecap="round" opacity=".7"/>',
  scarf:'<path d="M70 78l12 3 3 25-13 2z" fill="var(--bs-6)"/><path d="M72 99l13-2" stroke="var(--ch-belly)" stroke-width="3"/><path d="M33 72q27 14 54 0 4 9-3 13-24 9-48 0-7-4-3-13z" fill="var(--ch-shoe)"/>',
  bow:'<path d="M60 80L42 71v18zM60 80l18-9v18z" fill="var(--bs-2)" stroke="var(--bs-2)" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="80" r="4.5" fill="var(--bs-hat)"/>',
  medal:'<path d="M43 72l17 20 17-20" fill="none" stroke="var(--bs-2)" stroke-width="5" stroke-linejoin="round"/><circle cx="60" cy="95" r="9.5" fill="var(--color-accent)" stroke="var(--color-accent-deep)" stroke-width="2.5"/>',
  sky:'--bs-2',pink:'--bs-4',star:'--bs-1'};
window.mascot=(m='hi',w=window.WEAR||{})=>{
  const sc=DRESS[w.shell],tint=sc?` style="--ch-shell:var(${sc});--ch-rim:color-mix(in oklch,var(${sc}) 62%,var(--ch-ink))"`:'',stars=w.shell==='star'?'<path d="M26 70l2 4 4 .6-3 3 .8 4.4-3.8-2-3.8 2 .8-4.4-3-3 4-.6zM94 70l2 4 4 .6-3 3 .8 4.4-3.8-2-3.8 2 .8-4.4-3-3 4-.6zM30 92l1.5 3 3.5.5-2.5 2.5.5 3.5-3-1.7-3 1.7.5-3.5-2.5-2.5 3.5-.5zM90 92l1.5 3 3.5.5-2.5 2.5.5 3.5-3-1.7-3 1.7.5-3.5-2.5-2.5 3.5-.5z" fill="var(--color-accent)"/>':'';
  const arm={hi:[10,-92],ok:[60,-60],bad:[-8,8],win:[92,-92]}[m],happy=m==='ok'||m==='win';
  const eye=x=>happy?`<path d="M${x-6} 49q6-9 12 0" fill="none" stroke="var(--ch-ink)" stroke-width="3.4" stroke-linecap="round"/>`
    :`<circle cx="${x}" cy="47" r="5.4" fill="var(--ch-ink)"/><circle cx="${x+1.8}" cy="45" r="1.8" fill="var(--ch-belly)"/>`;
  const shoe=x=>`<path d="M${x} 102v11" stroke="var(--ch-body)" stroke-width="12" stroke-linecap="round"/><path d="M${x-9} 124v-8q0-5 5-5h7q2 5 9 6 5 1 5 7z" fill="var(--ch-shoe)"/><path d="M${x-10} 124h28" stroke="var(--ch-sole)" stroke-width="4" stroke-linecap="round"/>`;
  return `<svg class="ch ch-${m}" viewBox="-6 0 132 132" aria-hidden="true"${tint}><ellipse cx="62" cy="128" rx="34" ry="3.5" fill="var(--ch-ink)" opacity=".14"/>
  ${m==='win'?'<g class="bits"><path d="M8 20l8 3-5 7z" fill="var(--ch-shoe)"/><path d="M104 12l9-2-2 9z" fill="var(--ch-leaf)"/><path d="M28 4l7 2-4 6z" fill="var(--ch-shell)"/><path d="M88 0l5 6-8 2z" fill="var(--ch-cheek)"/></g>':''}
  <g class="chb"><ellipse cx="60" cy="83" rx="43" ry="32" fill="var(--ch-rim)"/><ellipse cx="60" cy="81" rx="38" ry="28" fill="var(--ch-shell)"/>
  <path d="M22 84h16M82 84h16M31 100l9-6M89 100l-9-6" stroke="var(--ch-rim)" stroke-width="3" stroke-linecap="round"/>${stars}
  ${shoe(46)}${shoe(70)}
  <ellipse cx="60" cy="88" rx="26" ry="23" fill="var(--ch-body)"/><ellipse cx="60" cy="90" rx="19" ry="18" fill="var(--ch-belly)"/><path d="M43 85q17 5 34 0M43 96q17 5 34 0" fill="none" stroke="var(--ch-line)" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M35 80Q25 86 21 95" transform="rotate(${arm[0]} 35 80)" fill="none" stroke="var(--ch-shade)" stroke-width="12" stroke-linecap="round"/><path d="M85 80Q95 86 99 95" transform="rotate(${arm[1]} 85 80)" fill="none" stroke="var(--ch-shade)" stroke-width="12" stroke-linecap="round"/>
  ${w.neck==='scarf'||w.neck==='medal'?DRESS[w.neck]:''}${w.head?'':`<path d="M60 25C58 17 60 12 61 8" fill="none" stroke="var(--ch-leaf)" stroke-width="3.6" stroke-linecap="round"/><path d="M61 11C52 12 46 8 45 1c9-1 15 3 16 10zM61 13c1-8 7-12 16-11 0 8-7 12-16 11z" fill="var(--ch-leaf)"/>`}
  <ellipse cx="60" cy="50" rx="33" ry="27" fill="var(--ch-shade)"/><ellipse cx="60" cy="48" rx="33" ry="27" fill="var(--ch-body)"/>
  <ellipse cx="35" cy="57" rx="6" ry="4" fill="var(--ch-cheek)"/><ellipse cx="85" cy="57" rx="6" ry="4" fill="var(--ch-cheek)"/>${eye(44)}${eye(76)}
  <path d="M57.5 53v.1M62.5 53v.1" stroke="var(--ch-ink)" stroke-width="2.2" stroke-linecap="round"/>
  ${m==='bad'?'<path d="M36 38l10-4M84 38l-10-4" stroke="var(--ch-ink)" stroke-width="3" stroke-linecap="round"/>':''}
  ${happy?'<path d="M51 59q9 15 18 0z" fill="var(--ch-shoe)" stroke="var(--ch-ink)" stroke-width="2.6" stroke-linejoin="round"/>':`<path d="${m==='bad'?'M54 64q6-6 12 0':'M52 60q8 7 16 0'}" fill="none" stroke="var(--ch-ink)" stroke-width="3" stroke-linecap="round"/>`}${w.neck==='bow'?DRESS.bow:''}${w.face?DRESS[w.face]:''}${w.head?DRESS[w.head]:''}</g></svg>`};
/* 보스 여섯: 공부를 방해하는 녀석들. 몸은 같고 색(--bs-*)과 머리 장식이 다름. boss(단계 1~6, 'hi'|'hit'|'down') */
window.BOSS=['졸음이','깜빡이','미루미','헷갈이','지루미','포기대왕'];
window.boss=(s,m='hi')=>{
  const hat=['<path d="M34 42Q46 10 88 14 108 18 104 38 96 28 84 30 88 36 87 44 60 30 34 42z" fill="var(--bs-hat)"/><circle cx="104" cy="41" r="7" fill="var(--ch-belly)"/>',
    '<path d="M60 32C58 20 72 20 71 11 70 3 58 2 55 9" fill="none" stroke="var(--bs-hat)" stroke-width="6" stroke-linecap="round"/>',
    '<path d="M32 46Q22 34 28 20 38 26 47 34zM88 46q10-12 4-26-10 6-19 14z" fill="var(--bs-hat)"/>',
    '<path d="M30 50Q8 40 12 16q22 0 31 20zM90 50q22-10 18-34-22 0-31 20z" fill="var(--bs-hat)"/>',
    '<path d="M30 48l-6-22 19 9 0-23 17 15 17-15 0 23 19-9-6 22z" fill="var(--bs-hat)"/>',
    '<path d="M28 52Q8 44 8 20q16 4 28 18zM92 52q20-8 20-32-16 4-28 18z" fill="var(--bs-hat)"/><path d="M40 33l-3-24 12 9 11-14 11 14 12-9-3 24q-20-8-40 0z" fill="var(--color-accent)" stroke="var(--color-accent-deep)" stroke-width="2.5" stroke-linejoin="round"/>'][s-1];
  const eye=(x,d)=>m==='hi'?`<circle cx="${x}" cy="66" r="11" fill="var(--ch-belly)"/><circle cx="${x+3}" cy="68" r="5" fill="var(--ch-ink)"/><path d="M${x-12} ${60-d*5}L${x+12} ${60+d*5}" stroke="var(--ch-ink)" stroke-width="5" stroke-linecap="round"/>`
    :m==='hit'?`<path d="M${x-d*7} 59L${x+d*6} 66 ${x-d*7} 73" fill="none" stroke="var(--ch-ink)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`
    :`<path d="M${x-7} 60l14 13M${x+7} 60l-14 13" stroke="var(--ch-ink)" stroke-width="4.5" stroke-linecap="round"/>`;
  return `<svg class="ch bs bs-${m}" viewBox="-6 0 132 132" aria-hidden="true" style="--bs:var(--bs-${s})"><ellipse cx="60" cy="127" rx="42" ry="4" fill="var(--ch-ink)" opacity=".14"/><g class="chb">
  <path d="M20 122q-7 0-6-9C15 62 28 30 60 30s45 32 46 83q1 9-6 9-6 0-10-7-4 7-10 7t-10-7q-4 7-10 7t-10-7q-4 7-10 7t-10-7q-4 7-10 7z" fill="var(--bs)"/>${hat}${eye(43,1)}${eye(77,-1)}
  ${m==='hi'?'<path d="M44 90q16-9 32 0-16 11-32 0z" fill="var(--ch-ink)"/><path d="M49 87.5l4 6 4-7zM63 86.5l4 7 4-6z" fill="var(--ch-belly)"/>':m==='hit'?'<ellipse cx="60" cy="91" rx="8" ry="7" fill="var(--ch-ink)"/>':'<path d="M48 93q6-7 12 0t12 0" fill="none" stroke="var(--ch-ink)" stroke-width="4" stroke-linecap="round"/>'}</g></svg>`};
/* 배지 메달. badge(그림 이름, 숫자, 받았는지) */
window.badge=(k,n,on)=>{const[c,p]={
  foot:['--ch-shell','<ellipse cx="40" cy="47" rx="11" ry="14"/><circle cx="25" cy="31" r="4.5"/><circle cx="35" cy="24" r="5"/><circle cx="46" cy="24" r="5"/><circle cx="56" cy="31" r="4.5"/>'],
  fire:['--bs-5','<path d="M41 16c3 11 16 16 16 31 0 10-7 17-17 17s-17-7-17-16c0-7 4-11 7-16 2 4 4 5 6 5 3-6 1-13 5-21z"/>'],
  star:['--color-accent-deep','<path d="M40 17l7 14 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" stroke="var(--ch-belly)" stroke-width="3" stroke-linejoin="round"/>'],
  full:['--ch-body','<path d="M24 41l11 12 22-25" fill="none" stroke="var(--ch-belly)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'],
  bolt:['--bs-2','<path d="M45 15L23 45h14l-4 21 24-32H42z" stroke="var(--ch-belly)" stroke-width="3" stroke-linejoin="round"/>'],
  boss:['--bs-6','<path d="M20 55l-3-28 13 10 10-17 10 17 13-10-3 28z" stroke="var(--ch-belly)" stroke-width="3" stroke-linejoin="round"/>'],
  card:['--bs-3','<rect x="20" y="25" width="28" height="34" rx="5" opacity=".6"/><rect x="31" y="20" width="28" height="34" rx="5"/>'],
  talk:['--bs-1','<path d="M20 24h40q5 0 5 5v19q0 5-5 5H42L30 64V53H20q-5 0-5-5V29q0-5 5-5z"/>']}[k];
  return `<svg class="badge${on?' on':''}" viewBox="0 0 80 92" aria-hidden="true" style="--bg-c:var(${on?c:'--color-edge'})"><path d="M24 62l-8 28 14-7 10 9 10-9 14 7-8-28z" fill="var(${on?'--ch-shoe':'--color-rule'})"/><circle cx="40" cy="40" r="37" fill="var(--bg-c)"/><circle cx="40" cy="40" r="31" fill="none" stroke="var(--ch-belly)" stroke-width="2" opacity=".7"/><g fill="var(--ch-belly)">${p}</g>${n?`<rect x="${36-n.length*5}" y="62" width="${8+n.length*10}" height="20" rx="10" fill="var(--color-card)"/><text x="40" y="77" text-anchor="middle" font-size="15" font-weight="600" fill="var(--color-ink)">${n}</text>`:''}</svg>`};
