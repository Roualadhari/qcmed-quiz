# app/

This folder contains the Expo Router routes and the core UI screens for the QCMed Quiz app.

Overview
- `index.tsx` — Home screen showing available quizzes and navigation to the quiz.
- `quiz.tsx` — Quiz runner: fetches questions from `api/opentdb.ts`, shows answers, tracks score, and navigates to results.
- `result.tsx` — Displays final score and summary.
- `api/opentdb.ts` — Small helper that exports `fetchQuestions(amount)` which returns questions from Open Trivia DB.

Run the app (from project root)
```powershell
npm install
npm start
```

Open in a simulator or Expo Go using the options shown by the Expo dev server.

Notes for developers
- Styles live under `src/styles/` (e.g. `homeStyles.ts`, `quizStyles.ts`). Ensure style modules export the expected default objects.
- The quiz fetcher returns multiple-choice questions and the app randomizes answer order — be mindful of HTML-encoded text from the API (you may want to decode entities).
- To change question count, edit the call to `fetchQuestions()` in `quiz.tsx`.

Common fixes performed
- `homeStyles.ts` was empty; a default `homeStyles` StyleSheet was added so `index.tsx` can import it.
- Fixed an import syntax error in `quiz.tsx` so `fetchQuestions` imports from `./api/opentdb` correctly.

If you want, I can add a short CONTRIBUTING section, a development checklist, or a script to run TypeScript checks automatically.