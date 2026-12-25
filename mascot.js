/* 캐릭터 「걸음이」: 새싹을 달고 운동화를 신은 아기 거북이(직접 그림). mascot('hi'|'ok'|'bad'|'win') → SVG. 색은 index.html의 --ch-* */
window.mascot=(m='hi')=>{
  const arm={hi:[10,-92],ok:[60,-60],bad:[-8,8],win:[92,-92]}[m],happy=m==='ok'||m==='win';
  const eye=x=>happy?`<path d="M${x-6} 49q6-9 12 0" fill="none" stroke="var(--ch-ink)" stroke-width="3.4" stroke-linecap="round"/>`
    :`<circle cx="${x}" cy="47" r="5.4" fill="var(--ch-ink)"/><circle cx="${x+1.8}" cy="45" r="1.8" fill="var(--ch-belly)"/>`;
  const shoe=x=>`<path d="M${x} 102v11" stroke="var(--ch-body)" stroke-width="12" stroke-linecap="round"/><path d="M${x-9} 124v-8q0-5 5-5h7q2 5 9 6 5 1 5 7z" fill="var(--ch-shoe)"/><path d="M${x-10} 124h28" stroke="var(--ch-sole)" stroke-width="4" stroke-linecap="round"/>`;
  return `<svg class="ch ch-${m}" viewBox="-6 0 132 132" aria-hidden="true"><ellipse cx="62" cy="128" rx="34" ry="3.5" fill="var(--ch-ink)" opacity=".14"/>
  ${m==='win'?'<g class="bits"><path d="M8 20l8 3-5 7z" fill="var(--ch-shoe)"/><path d="M104 12l9-2-2 9z" fill="var(--ch-leaf)"/><path d="M28 4l7 2-4 6z" fill="var(--ch-shell)"/><path d="M88 0l5 6-8 2z" fill="var(--ch-cheek)"/></g>':''}
  <g class="chb"><ellipse cx="60" cy="83" rx="43" ry="32" fill="var(--ch-rim)"/><ellipse cx="60" cy="81" rx="38" ry="28" fill="var(--ch-shell)"/>
  <path d="M22 84h16M82 84h16M31 100l9-6M89 100l-9-6" stroke="var(--ch-rim)" stroke-width="3" stroke-linecap="round"/>
  ${shoe(46)}${shoe(70)}
  <ellipse cx="60" cy="88" rx="26" ry="23" fill="var(--ch-body)"/><ellipse cx="60" cy="90" rx="19" ry="18" fill="var(--ch-belly)"/><path d="M43 85q17 5 34 0M43 96q17 5 34 0" fill="none" stroke="var(--ch-line)" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M35 80Q25 86 21 95" transform="rotate(${arm[0]} 35 80)" fill="none" stroke="var(--ch-shade)" stroke-width="12" stroke-linecap="round"/><path d="M85 80Q95 86 99 95" transform="rotate(${arm[1]} 85 80)" fill="none" stroke="var(--ch-shade)" stroke-width="12" stroke-linecap="round"/>
  <path d="M60 25C58 17 60 12 61 8" fill="none" stroke="var(--ch-leaf)" stroke-width="3.6" stroke-linecap="round"/><path d="M61 11C52 12 46 8 45 1c9-1 15 3 16 10zM61 13c1-8 7-12 16-11 0 8-7 12-16 11z" fill="var(--ch-leaf)"/>
  <ellipse cx="60" cy="50" rx="33" ry="27" fill="var(--ch-shade)"/><ellipse cx="60" cy="48" rx="33" ry="27" fill="var(--ch-body)"/>
  <ellipse cx="35" cy="57" rx="6" ry="4" fill="var(--ch-cheek)"/><ellipse cx="85" cy="57" rx="6" ry="4" fill="var(--ch-cheek)"/>${eye(44)}${eye(76)}
  <path d="M57.5 53v.1M62.5 53v.1" stroke="var(--ch-ink)" stroke-width="2.2" stroke-linecap="round"/>
  ${m==='bad'?'<path d="M36 38l10-4M84 38l-10-4" stroke="var(--ch-ink)" stroke-width="3" stroke-linecap="round"/>':''}
  ${happy?'<path d="M51 59q9 15 18 0z" fill="var(--ch-shoe)" stroke="var(--ch-ink)" stroke-width="2.6" stroke-linejoin="round"/>':`<path d="${m==='bad'?'M54 64q6-6 12 0':'M52 60q8 7 16 0'}" fill="none" stroke="var(--ch-ink)" stroke-width="3" stroke-linecap="round"/>`}</g></svg>`};
