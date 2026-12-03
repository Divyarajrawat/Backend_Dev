# Student & Course Configuration Guide

All personal details, course metadata, and GitHub links are stored in one central file at the repository root:

- [`config.js`](../config.js)

## Current Fields (`window.PROJECT_CONFIG`)
Open `config.js` to view or edit your details:

```js
window.PROJECT_CONFIG = {
  projectTitle: "Backend Development – UPES 2026",
  courseName: "Backend Development",
  university: "UPES",
  academicYear: "2026",
  program: "BTech CSE Core",
  instructor: "Dr. Prateek Raj Gautam",
  student: {
    name: "Divyaraj Rawat",
    sapId: "590015172"
  },
  github: {
    username: "Divyarajrawat",
    repoName: "Backend_Dev",
    branch: "main",
    repoUrl: "https://github.com/Divyarajrawat/Backend_Dev"
  }
};
```

Saving `config.js` automatically updates the header, hero profile card, and footer across `index.html`.
To refresh the downloadable PDF report after editing `config.js`, run:

```bash
python reports/build_report.py
```
