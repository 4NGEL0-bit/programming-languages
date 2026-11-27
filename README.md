# SQL — from foundations to offensive & defensive security

A self-contained, zero-setup learning repo that takes you from `SELECT *` to exploiting and defending a database — everything runs in the browser on a real SQLite engine (compiled to WebAssembly), **offline, no backend, nothing leaves the page.**

Two pieces, one journey:

| | File | What it is |
|---|---|---|
| 📚 | **`sql-course.html`** | An interactive SQL course — 30 lessons + a 5-page cheat-sheet + a 60-question quiz, with a live SQL terminal and auto-graded exercises. |
| 🛡️ | **`sql-security-lab.html`** | The capstone: a SQL **security lab** — exploit 8 injection classes, triage logs like a SOC analyst, audit code, apply defenses, and test yourself. |

> Open either file in any browser. No install, no internet, no server.

---

## 📚 `sql-course.html` — learn SQL by running it

A friendly, hands-on course with a real in-browser database you query as you learn.

- **Part 1 — Foundations:** SELECT · WHERE · functions & NULLs · aggregates · GROUP BY/HAVING · database design & normalization · JOINs · subqueries · set operations · DDL/DML · transactions & ACID · views & indexes · CASE · **CTEs & recursion** · window functions · procedural SQL.
- **Part 2 — SQL & security:** the database attack surface · a **live SQL-injection demo** (exploit it, then flip to Safe mode and watch it die) · injection flavors · parameterized-query defenses · access control & least privilege · auditing with triggers · password hashing & encryption · hardening.
- **Part 3 — Reference / Cheat Sheet:** every statement, clause, operator, function, constraint, security payload+defense, and cross-dialect difference (SQLite/Postgres/MySQL/SQL Server/Oracle) — one-line definitions.
- **Live terminal** (side panel) to run any query · **auto-graded exercises** · a **60-question quiz** (Easy→Impossible, shuffled answers, retry-until-correct, dedicated cyber section).

## 🛡️ `sql-security-lab.html` — attack · detect · audit · defend

The capstone project, five modules, one real SQLite engine in the browser:

- **⚔ Attack Range** — exploit **eight** SQL-injection classes against a live database, each with a **"Patch it"** toggle that proves the parameterized (or allowlisted) fix is unexploitable:
  1. Authentication bypass · 2. UNION-based exfiltration · 3. Error-based recon · 4. Boolean-blind extraction (**automated char-by-char**) · 5. Stacked/destructive queries · 6. Second-order injection · 7. ORDER BY injection (fixed by allowlisting, *not* parameterization) · 8. Time-based blind. *(Capture the flag: `ATLAS{…}`.)*
- **📡 Detect** — the blue-team view: triage a web-server access log (classify each line as attack or normal, graded), plus the WAF/IDS **detection signatures** that catch each injection class.
- **🔎 Security Auditor** — a static analyzer with a **12-rule** set: flags concatenated queries, string-formatted SQL (f-strings), hardcoded secrets, weak hashing, over-privileged grants, injectable `ORDER BY`, disabled TLS, error leakage, missing `WHERE`, dynamic SQL and `= NULL` bugs — each with a fix.
- **🛡 Defender** — password hashing (why MD5 fails; salting & slow KDFs), least-privilege access control with real `GRANT`/`REVOKE`, a **live audit trigger** you build and fire, the audit trail of your own attacks, a hardening checklist, and parameterized-query patterns in Python/PHP/Node/Java.
- **🎓 Security Quiz** — a shuffled, retry-until-correct QCM (23 questions) on injection, defenses, hashing, least privilege and auditing.

---

## Concepts covered

**SQL:** querying, filtering, joins, aggregation, subqueries, set operations, DDL/DML, transactions, views, indexes, CTEs & recursion, window functions, procedural SQL, normalization, dialect differences.

**Security:** SQL injection (classic, UNION, error-based, boolean-blind, time-based blind, stacked, ORDER BY, second-order), automated blind extraction, parameterized queries & allowlisting, least privilege & RBAC with `GRANT`/`REVOKE`, audit triggers, log triage & WAF/IDS detection signatures, password hashing (bcrypt/scrypt/Argon2), encryption at rest/in transit, secure code review, database hardening.

## Tech

Pure HTML/CSS/JS. SQLite via [**sql.js**](https://github.com/sql-js/sql.js) (WASM), embedded for offline use. No build step, no dependencies to install.

## Run it

```text
Open sql-course.html or sql-security-lab.html in any modern browser.
(Or host the folder on GitHub Pages and share the link.)
```

## Certifications

The author holds the full HackerRank SQL certification track:

| Certification | Issuer | Level |
|---|---|---|
| **SQL (Basic)** | HackerRank | Foundations — SELECT, WHERE, joins, aggregates |
| **SQL (Intermediate)** | HackerRank | Subqueries, grouping, complex joins |
| **SQL (Advanced)** | HackerRank | Window functions, CTEs, advanced query design |

> This repo is the **applied companion** to those certifications — where the certified SQL knowledge is *used, attacked, and defended* rather than just tested. The course covers every concept the track examines; the lab turns that SQL into an offensive-and-defensive security exercise.

*Verification links live on the author's HackerRank profile.* <!-- To embed clickable "Verify" badges, drop the three hackerrank.com/certificates/<id> links here. -->


## ⚖️ Scope & ethics

Every lab runs on its own in-browser sandbox database — nothing is sent anywhere. The offensive techniques are taught to **build and defend** systems. Only ever test systems you own or are explicitly authorized to test.

## License

MIT. Third-party components (sql.js) retain their own licenses.
