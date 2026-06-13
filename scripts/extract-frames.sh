#!/usr/bin/env bash
# Run this script from the project root before `npm run dev`.
# It extracts the uploaded zip and places frames into public/frames/.

set -e

ZIP_PATH="${1:-villa_frames_webp_121.zip}"

if [ ! -f "$ZIP_PATH" ]; then
  echo "❌  Zip file not found: $ZIP_PATH"
  echo "    Usage: bash scripts/extract-frames.sh /path/to/villa_frames_webp_121.zip"
  exit 1
fi

echo "📦  Extracting frames from $ZIP_PATH …"
mkdir -p public/frames
unzip -j "$ZIP_PATH" "*.webp" -d public/frames
echo "✅  Frames extracted to public/frames/"
ls public/frames | head -5
echo "    …"
ls public/frames | wc -l
echo "    files total"
