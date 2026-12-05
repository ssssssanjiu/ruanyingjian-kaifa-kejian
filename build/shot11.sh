#!/bin/zsh
# 拍 v11 课件某一页某个状态：build/shot11.sh p07.3 /tmp/out.png [等待毫秒]
# 用 ?bare 去掉目录和顶栏，画布正好 1600×900。直接打开到这个状态（不播进场动画），等待时间里循环动画照常跑。
cd "${0:A:h}/.."
H="${1:-p05.0}"; OUT="${2:-/tmp/shot_$H.png}"; WAIT="${3:-1500}"
PROF=$(mktemp -d /tmp/s11_prof.XXXXXX)
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --no-first-run --no-default-browser-check \
  --user-data-dir="$PROF" --window-size=1600,900 --virtual-time-budget=$WAIT --autoplay-policy=no-user-gesture-required \
  --screenshot="$OUT" "file://$PWD/deck.html?bare#$H" >/dev/null 2>&1
rm -rf "$PROF"
echo "$OUT"
