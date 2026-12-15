# Programming Languages Lab

An interactive, **offline** suite for learning programming languages by *running real code in the browser* — each language taken from the basics through its security side. No install, no server, no accounts: open a file and start stepping through code.

Every lab pairs a live in-browser runner (a real interpreter, renderer, or CPU/EVM emulator) with structured lessons, auto-graded exercises, and a quiz. Progress is saved automatically in your browser.

**→ Start at [`index.html`](index.html)** — the hub shows every lab, your combined progress, and a daily-revision view.

---

## The labs

17 labs across 16 languages (SQL has a dedicated security lab of its own). Each one includes a **security section** mapped to real offensive/defensive practice (Kotlin's is short: input validation and null safety).

| Lab | Runner | Covers |
|-----|--------|--------|
| [SQL](sql/course.html) | real SQLite (sql.js WASM) | queries → joins → injection, on a live database |
| [SQL Security](sql/security-lab.html) | real SQLite | dedicated red-vs-blue lab: SQLi and hardening |
| [NoSQL](nosql/lab.html) | mongo-style runner (a subset, not MongoDB) | documents and query operators → operator injection, type checks, secrets handling |
| [JavaScript](javascript/lab.html) | native browser JS | language, DOM, then web security (XSS, proto pollution, ReDoS, JWT, CORS) |
| [Python](python/lab.html) | real CPython (Pyodide) | foundations → generators/decorators → offensive scripting, injection, pickle |
| [HTML / CSS](html-css/lab.html) | live sandboxed render | structure, layout, fl/grid → XSS, CSP, SRI, CSRF |
| [Bash](bash/lab.html) | custom shell + virtual FS | the shell, pipes, scripting → privesc (SUID/GTFOBins), reverse shells, recon |
| [PHP](php/lab.html) | custom PHP interpreter | the web's backend → SQLi, LFI/RFI, type juggling, deserialization |
| [Assembly](assembly/lab.html) | stepping CPU emulator | registers, the stack, control flow → buffer overflows, stack smashing, ROP |
| [C](c/lab.html) | custom C interpreter | pointers, a modeled heap → memory safety, overflows, format strings, mitigations |
| [C++](cpp/lab.html) | custom C++ interpreter | classes, vectors, RAII → vtable hijacking, type confusion, smart pointers |
| [Java](java/lab.html) | custom Java interpreter | OOP, the JVM → injection, insecure deserialization, Log4Shell, Android notes |
| [Kotlin](kotlin/lab.html) | runner for the Kotlin subset the lessons use (classes are illustrative) | functions, collections, classes → input validation, null safety |
| [Solidity](solidity/lab.html) | EVM-ish simulator | contracts, transactions → reentrancy (live), oracle/flash-loan attacks, delegatecall |
| [PowerShell](powershell/lab.html) | custom PS interpreter | the object pipeline → LOLBins, AMSI, download cradles, AD recon, blue-team logging |
| [Go](go/lab.html) | custom Go interpreter | slices/maps/structs, goroutines → why C2s use Go, injection, races, supply chain |
| [Rust](rust/lab.html) | custom Rust interpreter | ownership & the borrow checker → memory safety without a GC, unsafe, supply chain |

---

## How each lab works

- **Lessons** — a sidebar of short, focused lessons grouped into parts and modules, from foundations through a dedicated security section.
- **Live runner** — a panel where you run the lesson's code and your own experiments. Runnable code executes for real; genuinely hard-to-interpret features (concurrency, ownership, raw memory internals) are clearly labelled **illustrative**.
- **Auto-graded exercises** — each teaching lesson ends with an exercise checked against expected output or the rendered result.
- **Quiz** — most labs end with a shuffled quiz across two sections (Foundations and Security), four difficulty tiers each (Easy / Medium / Hard / Impossible), and track your **first-try** score. The Kotlin and NoSQL labs have a shorter quiz.
- **Progress & theme** — completion is saved to `localStorage` per lab; a light/dark toggle is remembered. The hub aggregates progress across all labs.

Everything is a single self-contained HTML file per lab — they work with no network connection once loaded (Python's lab fetches the Pyodide runtime on first use, then works offline).

---

## Running it

- **Easiest:** open [`index.html`](index.html) directly in any modern browser.
- **For full combined progress** on the hub (shared browser storage across labs), serve the folder over a local server or GitHub Pages:
  ```
  python3 -m http.server 8080
  # then open http://localhost:8080
  ```

No build step, no dependencies.

---

## License

See [LICENSE](LICENSE).

---

*Built by **G.M.I*** — a hands-on way to learn a language and its security model at the same time.
