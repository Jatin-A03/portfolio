# Documents Folder

Place your resume PDF here named `resume.pdf` (so the path is `assets/documents/resume.pdf`).

Then open `data/profile.js` and set:

```js
resumeUrl: './assets/documents/resume.pdf',
```

When `resumeUrl` is empty (`''`), the "Download Resume" button safely displays an inline message instead of leading to a broken 404 link.
