#!/usr/bin/env bash
# Prepare a fresh cloud session (Ubuntu 24.04, Node 22+) to render post visuals.
# Safe to run again. Text-only drafts and scripts/count.mjs need none of this.
#
#   bash scripts/cloud-setup.sh
#
# CLOUD_SIBLINGS  space-separated ChanMeng666 repos to clone next to this one when they are
#                 not attached already. Default: chanmeng-monkey-illustrations (the monkey route
#                 finds it at ../chanmeng-monkey-illustrations). Set it to "" to skip.
# CLOUD_FFMPEG=0  skip installing ffmpeg (only render-video.mjs needs it).
set -euo pipefail
cd "$(dirname "$0")/.."
root="$(cd .. && pwd)"

npm ci
# Playwright's Chromium renders every route, Mermaid included. --with-deps needs apt as root.
npx playwright install --with-deps chromium || npx playwright install chromium

if [ "${CLOUD_FFMPEG:-1}" != 0 ] && ! command -v ffmpeg >/dev/null; then
  if [ "$(id -u)" = 0 ]; then apt-get update -qq && apt-get install -y -qq ffmpeg || true
  elif command -v sudo >/dev/null; then sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg || true
  fi
  command -v ffmpeg >/dev/null || echo "ffmpeg not installed: render-video.mjs will exit 2."
fi

for repo in ${CLOUD_SIBLINGS-chanmeng-monkey-illustrations}; do
  [ -d "$root/$repo" ] && continue
  # gh uses GH_TOKEN when it is set, so the token never lands in a git remote URL.
  if gh auth status >/dev/null 2>&1; then gh repo clone "ChanMeng666/$repo" "$root/$repo" -- --depth 1
  else git clone --depth 1 "https://github.com/ChanMeng666/$repo.git" "$root/$repo"
  fi
done

# The monkey route runs that skill's Python script. Ubuntu's Python is "externally managed".
req="$root/chanmeng-monkey-illustrations/chanmeng-monkey-illustrations/requirements.txt"
if [ -f "$req" ]; then
  python3 -m pip install -q -r "$req" 2>/dev/null \
    || python3 -m pip install -q --break-system-packages -r "$req" \
    || echo "pip install failed: the monkey route will exit 2; use the hero plate."
fi
[ -n "${OPENAI_API_KEY:-}" ] || echo "OPENAI_API_KEY is not set: the monkey route will exit 2."
echo "cloud-setup done."
