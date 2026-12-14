# Deployment and rollback

ARE Academy is a static web app: no server, no database, no accounts. Progress lives in the browser's own storage. "Deploying" means publishing the built files somewhere you can open them. Nothing is deployed, and `main` is not changed, without your explicit approval.

## What the release candidate is

- **Source:** the head of `phases-1-6-qa` at the time you approve; the final report names the commit.
- **Build:** `python3 source/build.py` produces:
  - `source/pwa/`: the installable, offline-capable app (`index.html`, `sw.js`, `manifest.webmanifest`, `icons/`). **This folder is what you deploy.**
  - `source/are-academy.html`: the same app as one file, used for the private Claude preview. It does not work offline.
  - `source/ARE-Academy-app.zip`: the `pwa/` folder zipped. **Keep a copy of each deployed zip as your rollback point.**
- **Build identifier:** shown at the bottom of **Backup & data** ("App build …"), so you can confirm which build is running.

## Checks already done on the release candidate

| Check | How | Result |
|---|---|---|
| Build integrity | CI builds from source, runs `node --check` on the bundle, then runs every test | Green |
| Offline and updates | `browser-pwa`: offline lessons and practice, update notice never shown during an exam, one exam tab at a time | Passed in CI and locally |
| Existing progress | `browser-data`: an older-format save loads with every answer, note, bookmark and flashcard; migration is repeatable | Passed |
| Storage compatibility | `main` and this branch use the same storage keys (`are-academy-v1`, `are-academy-session`) | Same |
| Credentials | The AI key is held in memory only, never written to storage or backups (`browser-tutor`); the build was scanned for key patterns | None found |
| Development-only content | The build was scanned for TODO, debug and test markers. The only `localhost` reference is the default address of the optional local-model provider, which is intended. | None found |
| Merge into `main` | A trial merge (`git merge-tree`) produced no conflicts, and the result equals this branch | Clean |

## Deploying (after you approve)

1. **Before anything else, in the app you use now:** open Backup & data, export a backup, and note the build ID.
2. **Merge:** approve a pull request from `phases-1-6-qa` into `main`; Claude can open it once you ask. Wait for CI to pass.
3. **Build** from `main`: `python3 source/build.py`. Archive `source/ARE-Academy-app.zip` with the date and build ID.
4. **Publish** `source/pwa/` to your chosen host. It must be served over HTTPS for offline use and installation.
   - **Private Claude preview** (current): publish `are-academy.html` to the existing artifact. Online only.
   - **GitHub Pages (optional):** enable Pages yourself (Settings → Pages → Source: GitHub Actions), then Actions → "Deploy to GitHub Pages" → Run workflow on `main`, typing DEPLOY. The site is public; see the table above.
   - **Any static HTTPS host:** upload the contents of `pwa/`.
5. **Open the app.** When the "update available" notice appears, accept it (it never appears during a timed exam). The new service worker activates and removes the old cache.
6. **Verify:** Backup & data shows the new build ID; your progress, the dashboard, a lesson, a question and a readiness page all open. Re-enter your AI key if you use the tutor, since keys are never stored.

## Hosting recommendation (reviewed 2026-12-13)

**Recommended: the private Claude artifact as your main study app.** GitHub Pages is optional, as a second copy for offline study. Nothing is deployed or merged without your approval.

| Requirement | Private Claude artifact | GitHub Pages |
|---|---|---|
| Cost | None | None (the repository is public) |
| Who can open it | Only you; the link fails for everyone else | Anyone with the address |
| Personal progress | Your browser, **plus** a private copy in your Claude account that only you can read, so it follows you between devices | Your browser only, on each device separately; move it with backups |
| AI tutor credentials | **None needed**: the tutor uses your Claude plan through the artifact | Your own Gemini key (or Ollama), held in page memory only; re-enter it each session |
| Uploaded reference documents | Page memory only; never stored or synced; gone on reload | Same |
| Desktop, tablet and phone | Yes, wherever you are signed in to Claude | Yes, in any browser; installable as an app |
| Offline study | **No** | **Yes** (service worker) |
| Updates | Claude republishes the approved build; reload to get it | A manual, confirmed workflow run (below) |
| Backup and restore | Backup & data; also the synced copy | Backup & data only |

**What GitHub Pages would make public**
- The app and all its curriculum: lessons, questions, explanations and cases. All of it is already public in this repository.
- The reference *list*: titles, editions and links. Your Google Drive links are included, but all 28 files and the "ARE Prep" folder are shared with you only (checked 2026-12-13). Anyone else who follows them sees "access denied".
- The contents page of your copy of the AIA Handbook, 15th ed. (section titles and page numbers).

**What is never published, on either host**
- Textbooks, practice exams and contract documents. No such file is in the repository; the only PDFs are four small generated test fixtures.
- Your progress, notes, AI keys and uploaded documents. These exist only in your browser and, on the artifact, your private Claude storage.

**Deployment safeguards.** The Pages workflow (`.github/workflows/pages.yml`, on this branch) can no longer publish automatically:
- It runs only when started by hand from Actions, with **DEPLOY** typed to confirm.
- It runs only from `main`.
- It no longer tries to switch Pages on. You would enable Pages yourself in Settings → Pages.

The copy of the workflow on `main` still has the older trigger (it runs on every push to `main`). It has never published anything, because Pages is not enabled: its one run failed. The safer version reaches `main` only with the next merge you approve.

**Paths and caching (checked).**
- Every asset path is relative, and the service worker and manifest use scope `./`. The app works under `https://lexiacobelli-li.github.io/are-academy/`.
- Each build has its own cache name, and old caches are deleted when the new version activates.
- AI requests are never cached.

## Rolling back

Choose the smallest step that fixes the problem:

1. **Wrong build published:** on the Claude artifact, ask Claude to republish the previous version (every version is kept). On GitHub Pages, run the workflow again from the previous `main` commit, or re-upload a previous archived zip to another host. The service worker treats it as a new version and offers the update; accept it, then confirm the build ID.
2. **Problem traced to the merge:** on `main`, run `git revert -m 1 <merge commit>`, push, rebuild, and publish as in step 4.
3. **Progress looks wrong:** Backup & data → import the backup you exported in step 1. Storage keys did not change, so a rollback by itself does not touch progress.

Record what happened and which build IDs were involved, so the defect can be fixed on `phases-1-6-qa` before the next deployment.
