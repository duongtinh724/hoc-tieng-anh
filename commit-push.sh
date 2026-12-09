#!/bin/sh
set -e

cd "$(dirname "$0")"

if git diff --quiet && git diff --cached --quiet && [ -z "$(git ls-files --others --exclude-standard)" ]; then
  echo "Không có thay đổi để commit."
  exit 0
fi

MSG="test + $(date "+%d/%m/%Y %H:%M")"

git add -A
git commit -m "$MSG"
git push -u origin HEAD

echo "Đã commit và push: $MSG"
