# 한걸음 언어 학습

일본어·중국어·스페인어·영어·TOEIC 스피킹 학습 앱. 빌드 도구 없이 `index.html`과 전역 변수에 데이터를 넣는 `.js` 파일로 되어 있다.

- 로컬 실행: `python3 -m http.server 8000` 후 http://localhost:8000
- 데이터 검사: `node check.js` ("문제 없음"이 나와야 함). 내용을 고치면 항상 실행.
- 배포본: https://claude.ai/artifact/FyDFuaGvNPYQWTJr8647K2 (이 폴더의 파일을 고쳐도 배포본은 자동으로 바뀌지 않음)
- 데이터 파일을 고치면 `index.html`의 해당 `?v=` 숫자를 올린다. 새 파일은 `index.html`과 `check.js` 양쪽에 추가한다.

## 파일
- `index.html`: 화면, 퀴즈, 간격 반복(FSRS), 기기 간 동기화 코드 전부
- `grammar.js`: 문법 단원(4개 언어). `gap.js`: 그 예문의 빈칸 문제(예문을 고치면 함께 고칠 것)
- `fill-gram.js`: 문법 단원마다 추가한 예문 5개와 그 빈칸 문제. `fill-toeic.js`: 토익스피킹 추가 문장
- `story.js`, `story2.js`: 이야기. `story2.js`는 5·6단계 긴 이야기와 내용 이해 문제. `story-ask.js`: 2~4단계 이야기의 내용 이해 문제
- `convo.js`, `pattern.js`, `textbook.js`, `cert.js`, `level.js`, `fill*.js`, `extra*.js`, `kanji.js`: 단어·회화 단원
- `plus.js`(공통 틀)와 `plus-ja/zh/es/en.js`: 입문 이야기, 상황 회화(집 구하기·면접), 스마트폰 단어와 그 예문(예문이 덮이지 않게 `eg*.js` 뒤에 읽음)
- `mascot.js`: 캐릭터 「걸음이」(기본·정답·오답·축하)와 단계별 보스 여섯, 배지 메달, 꾸미기 옷 그림. 색은 `index.html`의 `--ch-*`, `--bs-*`
- `eg*.js` 예문, `pic*.js` 그림, `pron*.js` 발음

## 주의
- 학습 기록은 카드 id(문장·단어 자체)와 단원 제목이 키다. 기존 단어·문장·제목을 바꾸면 그 기록이 끊긴다.
- 기록은 `localStorage.lingo`에 저장된다. `S.srs` 복습, `S.best` 최고 점수, `S.wrong` 틀린 문제, `S.lt` 레벨 테스트, `S.td` 오늘 모은 XP(xp)와 오늘의 학습(언어별 n 새 카드 수, done 끝냄), `S.boss` 물리친 보스, `S.spd` 스피드 퀴즈 최고 기록(둘 다 키는 언어-단계), `S.badge` 받은 배지(id는 바꾸지 말 것), `S.lv` 마지막으로 축하한 레벨, `S.wear` 걸음이가 입은 것. XP는 항상 `earn(n)`으로 더한다(오늘의 목표에 함께 쌓임).
- 데이터 문자열에는 곧은 큰따옴표를 쓰지 않는다(HTML 속성이 깨짐). “ ”를 쓴다.
