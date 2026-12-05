#!/bin/sh
# Rebuild the site and publish it to GitHub Pages (gh-pages branch).
# Usage: npm run deploy
set -e
cd "$(dirname "$0")/.."
npm run check
npm run build
touch dist/.nojekyll
cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git -c user.name="Colter Dawson" -c user.email="290181540+Colter-Dawson@users.noreply.github.com" commit -q -m "Deploy site"
git push -q -f https://github.com/Colter-Dawson/ghazal-mirrors.git gh-pages
rm -rf .git
echo "Published: https://colter-dawson.github.io/ghazal-mirrors/ (live in about a minute)"
