# Privacy and security acceptance

Reviewed 2026-12-13 by Claude on branch `phases-1-6-qa`. Each finding below says how it was established:
- **test:** an automated browser test that runs in CI;
- **probe:** a one-off check run this session;
- **code:** read from the source.

## Findings

| Question | Finding | Evidence |
|---|---|---|
| Where is personal progress stored? | **In the browser:** localStorage (`are-academy-v1`, `are-academy-session`) and IndexedDB (`are-academy`). **In the Claude artifact:** also a private copy in your Claude account (artifact database, owner only), which syncs between devices. No other server. | code (engine.js); artifact declaration read 12-13: owner-only, capabilities `db`, `sample`, `user`, `downloads` |
| Where are AI provider credentials stored? | **In page memory only.** Keys are never written to localStorage, IndexedDB, saved progress or backups, and they are cleared on reload. In the Claude artifact no key is needed: the tutor uses your Claude plan. | test (browser-tutor: key never in storage or state); probe: IndexedDB, localStorage and sessionStorage searched after setting a key, nothing found |
| Can application scripts read the key? | **Yes.** Any script running in the page can read page memory. This is a limit of every browser-only app; browser storage is **not** equivalent to secure server-side credential storage. | code |
| What reduces that risk? | The app loads no third-party scripts at startup. PDF.js is loaded only when you import a PDF, from a pinned version with an integrity hash, so a modified copy is refused. Tutor replies are escaped before display, so model output cannot run script. Keys echoed back in provider errors are masked. | code (refs6.js; ai.js `AI.md`, `AI.errText`); test (browser-tutor: injected `<img onerror>` not executed) |
| Where are uploaded reference documents stored? | **In page memory only.** They are not saved, synced or included in backups, and they are gone after a reload. | test (browser-ingest, browser-tutor); probe: after an authorized upload, no storage held the text; 0 documents after reload |
| What is sent to AI providers? | Your question, the current lesson or question context, short course excerpts, your recent answers on that objective, and each question's verification record. A passage from your own documents is sent **only after you approve that passage**, as labelled data, in a single request without earlier history. | test (browser-tutor, browser-tutor-scenarios) |
| Can deleted documents linger? | **No.** Removing a document clears its prepared excerpts, cancels any request in progress that uses it, and makes stale picker values send nothing. Re-adding the same file does not bring back removed excerpts. | test (browser-tutor: removal, stale-picker and revival checks) |
| Do backups contain credentials or private references? | **No.** A backup holds progress, notes, flashcards and settings; it holds neither keys nor uploaded passages. The data screen lists what is and is not included. | test (browser-data, browser-month) |
| Does hosting add exposure? | **Claude artifact:** none; it is owner-only. **GitHub Pages:** the app and curriculum become publicly usable, but they are already public in the repository. Your Google Drive links are owner-only (all 28 files and the folder checked 12-13). | probe (Drive permissions read-only, unchanged); DEPLOYMENT.md |
| Could a deployment happen by accident? | **Not from this branch's workflow:** it is manual, needs the word DEPLOY, runs from `main` only, and never enables Pages. Until your next approved merge, `main` keeps the older push trigger, which cannot publish while Pages is disabled. | code (.github/workflows/pages.yml) |

## Limitations of a client-side app (documented, not solved)

- **No server-side key protection.** With your own Gemini key, the key lives in page memory while the page is open. Use a key restricted to the Generative Language API, with a spending limit, and revoke it if you suspect exposure. The Claude artifact avoids keys altogether.
- **No content-security policy header.** The app is one self-contained file served as static content. A strict policy would block the custom AI endpoint and local-model options, so none was added during the freeze.
- **Browser storage can be cleared.** Clearing site data, private windows and some phone storage-saving modes delete local progress. On the artifact the synced copy remains. Everywhere, export a backup weekly.
- **Shared devices.** Anyone using your browser profile can open your progress. Use your own profile.
- **Live providers are untested in CI.** Provider behaviour is checked with a simulated provider. The live checks are in ACCEPTANCE-CHECKLIST.md, section C.
