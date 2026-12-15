# TP1: marksync

Real-time collaborative Markdown editing. Clients join a document over Socket.IO and see each other's edits and cursors. The browser renders the Markdown with `marked`.

## Run

```bash
npm install
npm start   # node server.js
npm test    # node test.js
```

## Pipeline

`.gitlab-ci.yml` runs build, tests, a secret scan, a dependency scan, a Docker image build, and staging and production deploy jobs.

This project has no database.
