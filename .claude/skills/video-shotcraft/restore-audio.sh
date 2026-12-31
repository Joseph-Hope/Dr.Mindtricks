#!/bin/bash
# The 165 Mixkit music and sound files that ship with this skill are not in this public repository,
# because Mixkit does not allow its files to be shared on their own.
# This puts them back from the original kit:  bash restore-audio.sh [path/to/Edit-Kit.zip]
# Git ignores the restored files.
set -euo pipefail
ZIP="${1:-/mnt/project-files/Edit-Kit.zip}"
HERE="$(cd "$(dirname "$0")" && pwd)"
[ -f "$ZIP" ] || { echo "Edit-Kit.zip not found at $ZIP" >&2; exit 1; }
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
unzip -q "$ZIP" 'Edit-Kit/skills/video-shotcraft/*.mp3' -d "$TMP"
cp -R "$TMP/Edit-Kit/skills/video-shotcraft/." "$HERE/"
echo "restored $(find "$HERE" -name '*.mp3' | wc -l) audio files"
