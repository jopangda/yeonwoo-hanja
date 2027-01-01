# 연우 한자 카드놀이

빌드 없는 정적 웹앱. `index.html`(놀이 전체), `exam.js`(급수시험 연습), `drill.js`(시험 유형별 연습: 뜻 찾기·소리 읽기·뜻과 소리·한자어), `idioms.js`(성어). 성어와 쓰기는 탭을 숨김.

8급은 어문회 50자에 한자실력급수 시험지에만 있는 口子上下를 더한 54자. 협회를 구분하지 않고 많은 쪽에 맞춤(사용자 요청). 8급 글자를 추가하면 `drill.js`에 문장도 넣을 것.

## 시험지 추가하기 (사용자 요청)

시험지 사진을 받으면 그때마다 넣고 섞은 시험지에도 나오게 할 것. `exam.js`의 `EXAMS`에 같은 꼴로 하나 더 넣으면 첫 화면 버튼과 "섞은 시험지"에 저절로 들어감. 줄바꿈(`|`)과 글자는 사진 그대로. 새로 나온 한자어는 `drill.js`의 `DWORDS`·`DBOOK`에도 넣을 것. 지금은 제123·125·126회.

시험지의 **따라쓰기** 버튼(`hj-exam-trace`): 연우가 한글 쓰기에 익숙지 않아, 한글로 쓰는 31~50번 괄호에 연한 답을 보여 줌. 켜고 쓴 시험은 `X.tr`과 기록의 `tr`로 구분하고 그 한글 답은 아는 글자·틀린 글자로 세지 않음.

## 읽기 쉽게 (사용자 요청)

유치원생이 태블릿으로 봄. 글자는 18px 이상, 배경과의 대비는 4.5 이상. 모양은 `index.html` CSS 끝의 "읽기 쉽게" 부분에 모아 둠. 고친 뒤 전체 흐름을 최소 3번 테스트할 것.

시험지를 뺀 모든 코너는 가로·세로 태블릿에서 스크롤 없이 한 화면에 들어와야 함. 그래도 넘치면 `fitStage()`가 줄임.

## 고치면 두 곳에 모두 반영하기 (사용자 요청)

1. **GitHub Pages**: https://jopangda.github.io/yeonwoo-hanja/ . main에 올리면 자동 배포됨. 배포가 끝났는지 확인할 것.
2. **claude.ai 아티팩트**: slug `b50c0fb4-e9bf-4d59-a7ca-a5b4980ef95a` ("연우 한자 카드놀이")
   - `sh claude-ai/build.sh <임시 폴더>`로 만든 파일을 `publish_files`(patch)로 같은 slug에 올림. 새로 만들지 않음.
   - 새 파일을 추가하면 `claude-ai/build.sh`의 복사 목록에도 넣을 것.
   - 선언된 기능: mcp(Google Calendar, Google Sheets), tts, sample(images).

## 두 버전의 차이

claude.ai에서는 외부 주소로 요청할 수 없어 `claude-ai/host.js`의 `HJ_HOST`가 대신함. 공용 코드에서는 `window.HJ_HOST`가 있는지로 구분.

- 글씨 읽기: Pages는 구글 손글씨 인식(inputtools.google.com), claude.ai는 Claude
- 기록: Pages는 `config.js`의 앱스 스크립트로 자동 저장, claude.ai는 버튼을 눌러 커넥터로 저장
- `config.js`는 claude.ai 버전에 넣지 않음

localStorage의 `hj-` 키에 연우의 도장·진도·풀던 시험지가 있으니 이름이나 꼴을 바꿀 때는 옛 값도 읽히게 할 것.
