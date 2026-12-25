#!/bin/sh
# claude.ai에 올릴 폴더를 만듦: sh claude-ai/build.sh <나갈 폴더>
set -e
cd "$(dirname "$0")/.."; out="$1"; mkdir -p "$out"
cp exam.js drill.js idioms.js hanzi-writer.min.js strokes.js dad-mini.jpg pair-mini.jpg yeonu-mini.jpg yeonu-mini-face.jpg "$out/"
cp claude-ai/host.js "$out/"
sed -e 's#<script src="config.js"></script>#<script src="host.js"></script>#' \
    -e '/rel="manifest"/d' -e '/apple-touch-icon/d' -e '/<link rel="icon"/d' -e 's/, viewport-fit=cover//' \
    -e 's#^<title>.*</title>#&\n<meta name="claude:search" content="한자 놀이와 급수시험 연습 앱. 카드 공부와 짝 맞추기, 시험 유형별 문제로 한자를 익히고, 종이 시험지 모양 화면에 펜으로 답을 써서 채점까지 해요. 하늘색 바탕에 알록달록한 카드. Hanja learning game with flashcards, memory match, exam-style drills and a handwritten mock exam.">#' \
    index.html > "$out/index.html"
