# Deployment on Vercel

The notes must be present during Vercel's build step because `prebuild.js` runs then.

## Setup

**Step 1 — Create the `vault/` folder at the project root.**

On your local machine a symlink is the cleanest approach:

```bash
ln -s /home/gunnleif/Drive/Gunnleif/Master /home/gunnleif/Projects/shika/vault
```

This means your Obsidian vault and the site always stay in sync with no copying.

**Step 2 — Commit to git.**

The symlink itself is just a pointer and is a few bytes. When you push to GitHub the symlink is committed but the actual files are not followed — you still need to commit the real files for Vercel to see them.

If you want Vercel to have the notes, commit the actual `vault/` folder contents (not as a symlink):

```bash
cp -r /home/gunnleif/Drive/Gunnleif/Master /home/gunnleif/Projects/shika/vault
git add vault/
git commit -m "add vault"
```

The `.md` files are plain text (~2 MB total). Attachments are ~37 MB — within GitHub's limits as long as no single file exceeds 100 MB.

**Step 3 — Connect to Vercel.**

Import the GitHub repo on vercel.com. No extra configuration needed — Vercel detects Vite automatically and runs `npm run build`, which triggers `prebuild.js` first.

## Keeping notes in sync

After editing notes in Obsidian, copy the updated vault and push:

```bash
rsync -a /home/gunnleif/Drive/Gunnleif/Master/ /home/gunnleif/Projects/shika/vault/
git add vault/
git commit -m "update notes"
git push
```

Vercel redeploys automatically on push.

## Excluding attachments from git (optional)

Add to `.gitignore`:
```
vault/Repo/Attachments/
```

Then host attachments separately (e.g. Cloudflare R2, S3) and update the `src` path in `src/utils/parseObsidian.js` to point to that URL.
