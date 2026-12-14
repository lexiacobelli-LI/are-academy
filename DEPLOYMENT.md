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
   - **GitHub Pages:** enable Pages for the repository and publish the `pwa/` folder. Pages for a private repository may need a paid GitHub plan; decide before enabling anything.
   - **Any static HTTPS host:** upload the contents of `pwa/`.
5. **Open the app.** When the "update available" notice appears, accept it (it never appears during a timed exam). The new service worker activates and removes the old cache.
6. **Verify:** Backup & data shows the new build ID; your progress, the dashboard, a lesson, a question and a readiness page all open. Re-enter your AI key if you use the tutor, since keys are never stored.

## Where it is deployed (chosen 2026-12-13: both)

- **Private Claude artifact:** the existing preview, updated by publishing `are-academy.html`. Online only; only you can open it.
- **GitHub Pages:** `.github/workflows/pages.yml` builds from `main` and publishes `source/pwa/` on every push to `main`, at `https://lexiacobelli-li.github.io/are-academy/`. Installable and works offline. The address is public, but it holds only the app; your progress stays in your own browser. Progress does not move between the two automatically: export a backup from one and import it in the other.
- Each Pages run keeps `ARE-Academy-app-<commit>` (the zipped build) as a workflow artifact for 90 days; it is a rollback copy.

## Rolling back

Choose the smallest step that fixes the problem:

1. **Wrong build published:** on GitHub Pages, re-run the "Deploy to GitHub Pages" workflow for the previous `main` commit (Actions → the earlier run → Re-run), or re-upload a previous archived zip to another host. The service worker treats it as a new version and offers the update; accept it, then confirm the build ID.
2. **Problem traced to the merge:** on `main`, run `git revert -m 1 <merge commit>`, push, rebuild, and publish as in step 4.
3. **Progress looks wrong:** Backup & data → import the backup you exported in step 1. Storage keys did not change, so a rollback by itself does not touch progress.

Record what happened and which build IDs were involved, so the defect can be fixed on `phases-1-6-qa` before the next deployment.
