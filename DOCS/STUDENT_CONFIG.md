# Student & Course Configuration Guide

All personal details, course metadata, and GitHub links are stored in one central file at the repository root:

- [`config.js`](../config.js)

## Fields to Update
Open `config.js` and edit `window.PROJECT_CONFIG`:

```js
window.PROJECT_CONFIG = {
  projectTitle: "Backend Development – UPES 2026",
  courseName: "Backend Development",
  courseCode: "CSFS3008P",
  university: "UPES",
  academicYear: "2026",
  program: "B.Tech CSE (Full Stack)",
  semester: "Semester V",
  instructor: "Dr. Faculty Name",
  student: {
    name: "Your Full Name",
    sapId: "5900XXXXX",
    rollNumber: "RXXXXXXXX",
    batch: "Batch X"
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
