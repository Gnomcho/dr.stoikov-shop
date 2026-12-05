---
name: kachi-promenite
description: Commit all changes and push them straight to main. Use when the user says „качи промените“ (or „качи“, „пушни промените“, "ship it", "push the changes").
---

# Качи промените

In this repo the owner wants changes committed and pushed **directly to `main`**: no feature branch and no pull request.
„Мастър“ means `main`, the repo's default branch.

1. **Look first.** Run `git status` and `git diff --stat`. Make sure `.env*` and `.shopify/` stay ignored. Scan the
   staged diff for tokens and passwords (`shpat_`, `shpss_`, API keys). If anything looks secret, stop and ask.
2. **Check.** Run `pnpm exec tsc --noEmit`, `pnpm exec eslint .` and `pnpm test`. If any of them fails, stop and report
   the output; don't push broken code. Prettier warnings in files you didn't touch can be mentioned and left alone.
3. **Commit everything** with `git add -A` and one commit. Write a short imperative subject in English, like the
   existing history, then a body saying what changed and why. End it with the attribution lines the session gives.
4. **Get onto `main`.**
   - On `main`: commit there.
   - On another branch: `git fetch origin`. If `origin/main` is an ancestor of the branch, fast-forward with
     `git push origin HEAD:main`. Otherwise rebase the branch onto `origin/main`, resolve conflicts, re-run step 2,
     then push it to `main`. Never force-push `main`.
   - Afterwards move the local `main` to `origin/main` (`git branch -f main origin/main` when not checked out).
5. **Push** to `origin main` and confirm with `git log --oneline -1 origin/main`.
6. **Report** the commit hash and subject. Every push to `main` starts the Oxygen deployment workflow
   (`.github/workflows/oxygen-deployment-*.yml`), so say that a deploy is running and offer to watch it.
