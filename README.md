# QuizCast

Static companion website for [QuizCast](https://quizcastparty.com). GitHub Pages serves `main` from `/docs`. Keep the CNAME and .nojekyll files in that folder.

Edit the copy and markup in build.mjs, questions in rounds.mjs, interaction in play.js and styles in docs/style.css. The build uses Node.js built-ins only.

```sh
node build.mjs
python3 -m http.server 8832 --bind 127.0.0.1 --directory docs
```

Open http://127.0.0.1:8832 and test the home round, all quiz topics, printing and TV guide. Commit source and generated files together and push main to publish. The QR image and share card are static assets. Regenerate the QR if the App Store destination changes.

Typography uses the native system font, including San Francisco on Apple devices. No font downloads are required.
