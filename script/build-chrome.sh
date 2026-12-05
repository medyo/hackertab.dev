#!/usr/bin/env bash
set -euo pipefail

echo 'building extension for Chrome...'

# Merge manifests using the package version
echo 'Generate Chrome manifest'
jq -s '.[0] * .[1] * {version: .[2].version}' \
    ./public/base.manifest.json ./public/chrome.manifest.json ./package.json > ./public/manifest.json

# Remove previous artifacts
echo 'Remove previous zipped extension'
rm -f chrome_extension.zip

# Install dependencies
echo 'Install dependencies'
yarn build:ext

# Zip the distribution folder
echo 'Zip the extension'
cd dist/chrome/ && zip -r ../../chrome_extension.zip * -x "*.DS_Store" "web_manifest.json" "screenshots/*" "images/*" "robots.txt" "base.manifest.json" "chrome.manifest.json" "firefox.manifest.json" && cd ../..
