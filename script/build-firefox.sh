#!/usr/bin/env bash
set -euo pipefail

echo 'building extension for Firefox...'

# Merge manifests using the package version
echo 'Generate Firefox manifest'
jq -s '.[0] * .[1] * {version: .[2].version}' \
    ./public/base.manifest.json ./public/firefox.manifest.json ./package.json > ./public/manifest.json

# Remove previous artifacts
echo 'Remove previous zipped extension and sourcecode'
rm -f source_code.zip
rm -f firefox_extension.zip

# Install dependencies
echo 'Install dependencies'
yarn build:ext

# Zip the distribution folder
echo 'Zip the extension'
cd dist/firefox/ && zip -r ../../firefox_extension.zip * -x "*.DS_Store" "web_manifest.json" "screenshots/*" "images/*" "robots.txt" "base.manifest.json" "chrome.manifest.json" "firefox.manifest.json" && cd ../..

#
echo 'Zip the source code'
zip -r source_code.zip \
    'public/' 'script/' 'src' 'index.html' 'LICENSE' 'package.json' 'yarn.lock' \
    'README.md' 'vite.config.mjs' 'tsconfig.json' 'tsconfig.node.json' \
    -x "*.DS_Store" '.env*' '*/.env*'
