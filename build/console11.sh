#!/bin/zsh
# 自测报错：走完一页（或整套）的每个状态，先往前再倒回，列出经过的状态和所有报错。
#   build/console11.sh p07          只走 P07
#   build/console11.sh all          从 P05 走到最后一页再倒回
#   第二个参数是虚拟时间预算（毫秒），默认单页 8000、整套 40000
# 输出：WALK 一行是经过的状态；ERR 开头的是报错（MISSING 是文件没找到）；最后一行 END 表示走完了。没有 END 就是预算不够或页面卡死。
cd "${0:A:h}/.."
T="${1:-all}"
if [[ "$T" == all ]]; then H="p05.0"; WAIT="${2:-40000}"; else H="$T.0"; WAIT="${2:-8000}"; fi
PROF=$(mktemp -d /tmp/c11_prof.XXXXXX)
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --no-first-run --no-default-browser-check \
  --user-data-dir="$PROF" --window-size=1600,900 --virtual-time-budget=$WAIT --autoplay-policy=no-user-gesture-required \
  --dump-dom "file://$PWD/deck.html?bare&walk=$T#$H" 2>/dev/null \
  | sed -n '/<pre id="__report">/,/END/p' \
  | sed -e 's/.*<pre id="__report">//' -e 's#</pre>.*##' -e 's/&lt;/</g;s/&gt;/>/g;s/&quot;/"/g;s/&#39;/'"'"'/g;s/&amp;/\&/g' > "$PROF/out.txt"
# 还没写出来的页文件不算报错，单独列一行
grep -v '^ERR MISSING assets/v11/pages/p[0-9]*\.js$' "$PROF/out.txt"
NOTYET=$(grep -o '^ERR MISSING assets/v11/pages/p[0-9]*' "$PROF/out.txt" | sed 's#.*/##' | tr '\n' ' ')
[[ -n "$NOTYET" ]] && echo "（还没有的页文件，不算报错：$NOTYET）"
rm -rf "$PROF"
