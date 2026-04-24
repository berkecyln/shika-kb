# Expected Vault Structure

The prebuild script expects the vault to have this layout:

```
vault/
├── Repo/                          ← all content notes (flat, no subfolders)
│   ├── Transformers.md
│   ├── Gradient Descent.md
│   ├── ...
│   └── Attachments/               ← all images and media
│       ├── transformer_encoder.png
│       └── ...
│
├── Advanced DL/
│   └── 00-Advanced DL Navigation.md   ← only this file is read
│
├── AutoML/
│   └── 00-AutoML Navigation.md
│
├── Computer Vision/
│   └── 00-CV Navigation.md
│
├── Foundations of DL/
│   └── 00-DL Navigation.md
│
├── Introduction to AI/
│   └── 00-AI Navigation.md
│
├── Machine Learning/
│   └── 00-ML Navigation.md
│
└── Reinforcement Learning/
    └── 00-RL Navigation.md
```

Only the `00-Navigation.md` files are read from course subfolders — other files (`01-Tasks`, `02-Questions`, etc.) are ignored.

## Changing the vault location

Edit the fallback path in `scripts/prebuild.js`:

```js
const VAULT_ROOT = fs.existsSync(path.resolve('vault'))
  ? path.resolve('vault')
  : path.resolve('/your/path/here')
```

## Adding a new course

1. Add the course entry to `src/data/courses.js`
2. Add the nav file path to `COURSE_NAV_FILES` in `scripts/prebuild.js`
3. Add the course color to `src/theme/colors.css`
4. Add the color mapping to `tailwind.config.js`
5. Add static class strings to `CourseCard.jsx` and `TagBadge.jsx`
