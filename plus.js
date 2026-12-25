/* 32차 공통: 입문 이야기·상황 회화(4·5단계)·스마트폰 단어. 실제 내용은 plus-ja/zh/es/en.js(모두 직접 작성). lv가 단계를 정함
   say 형식은 fill.js의 회화 줄과 같음. eg는 줄마다 '단어|예문|뜻' */
window.plus=(k,o)=>{const S='처음엔 뜻을 숨기고 끝까지 읽어 보세요. 다 읽은 뒤 「내용 이해」 문제로 확인해요.';
EXTRA[k].push(
{t:'이야기: '+o.story.t+' (입문)',d:'짧은 이야기',free:1,sec:'짧은 이야기',story:1,lv:1,tip:S,say:o.story.say,ask:o.story.ask,idp:'이:'},
{t:'회화: 집 구하기·이사',d:'상황 회화',free:1,sec:'상황 회화',lv:4,tip:o.home.tip,say:o.home.say,idp:'회:'},
{t:'회화: 면접 질문과 답변',d:'상황 회화',free:1,sec:'상황 회화',lv:5,tip:o.job.tip,say:o.job.say,idp:'회:'},
{t:'단어: 스마트폰·인터넷',d:'주제별 단어',free:1,sec:'주제별 단어',lv:3,say:o.phone,idp:'스:'});
window.EG=window.EG||{};EG[k]=(EG[k]||'')+'\n'+o.eg.trim()};
