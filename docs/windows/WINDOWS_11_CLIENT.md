# CVPass 0.2.0 on a Windows 11 client

## Environment

- Windows 11 Home 25H2 x64, build 26200.9974. Intel Core i5-13420H, 12 logical
  processors, 16 GiB RAM and a display active at 1920×1080.
- Standard, non-elevated session. Preflight found no CVPass or CVForge roaming
  library, CVPass install registration or default installation directory.
- Source branch `windows-support-v0.2.0`, baseline
  `170c985036ea59706bc1bf637bc40114f0ff6933`. Candidate source
  `05d64d3efddc5e0a59c36f52a70aa8c93a48adfd`. Client session started
  2026-11-19.
- Node 26.12.1 and npm 12.2.1 installed locally for the run. Electron 44.7.2 and
  electron-builder 26.15.3 from the existing lockfile. Visual Studio Build Tools
  and Windows SDK 10.0.26100.0 were present. The SQLite addon used its prebuild.

## Automated results

| Check | Result |
|---|---|
| `npm ci` and `setup:electron` | PASS. npm blocked the optional electron-winstaller install script under the existing policy. NSIS packaging succeeded. |
| `typecheck` and `build` | PASS. Vite reported a Tiptap directive warning. |
| `npm test` | 192 PASS, 0 FAIL, 2 SKIP. The account received EPERM creating file symlinks. The Windows directory junction and repository boundary checks executed. |
| `test:portable` | 84 PASS. This is the portable source suite. |
| `validate:native` | PASS. Electron runtime Node 24.21.0, N-API 10, SQLite 3.53.4. AMD64 binding opened, wrote and reopened SQLite, with Unicode data and integrity check. |
| `package:windows` | PASS. ASAR allowlist, manifest font lengths and hashes, two PE AMD64 add-ons, no Linux native add-ons. |
| `test:windows:smoke` | PASS against `win-unpacked`, Chromium sandbox active and temporary library. Zero renderer HTTP requests observed. |
| `test:f9:ui` | 10 PASS against `win-unpacked`, including Master Profile, all eight areas, draft recovery, revisions, manual document language, keyboard, 100-CV library and export error recovery. |

The packaged smoke verified real SQLite worker writes, Confirm/Cancel, reopening,
Simple and Lateral preview/export byte equality, 48 paragraphs in both multipage
outputs, ES/EN/RO glyphs, links, own PDF/project imports and workspace restore.
It tested window bounds at 1366×768 and 1920×1080 with software scale factors
100%, 125% and 150%. Native Windows dialogs, monitor scaling and offline remain
manual checks.

Local evidence is under `out/windows-local/`, including the final
`smoke-candidate/smoke-proof.json`, synthetic preview and scale captures, and
`gui-candidate/report.json`.

## Candidate files

| File | Bytes | SHA-256 | Signature |
|---|---:|---|---|
| CVPass-0.2.0-win-x64-Setup.exe | 138479822 | `c52562ed480576f1bee7f8a3b0323170b5026f02aa49bedb88375a223543b476` | NotSigned |
| CVPass-0.2.0-win-x64-Portable.exe | 138163319 | `c21047d8c5a3ad73efee781ef657c8a8cdf559b2f1fdc61a8ff32ec0ae0b30c1` | NotSigned |

Independent PowerShell hashes match the generated `SHA256SUMS`. The setup
contains the NSIS header and an x86 bootstrap. The application payload is PE
AMD64. The setup and application PE each contain all seven approved icon images,
with bytes matching the source ICO.

## Findings and corrections

- A clone originally on main retained CRLF in an unchanged hashed `OFL.txt` when
  switching branches. The exact Git blob was restored after verifying that line
  endings were the sole difference. The subsequent font and PDF tests passed.
- The initial Windows installer included checkout files, including local build
  caches and logs. It was rejected and set aside. The explicit runtime allowlist
  and Windows afterPack inspection now protect the packaging boundary.
- The general suite used literal POSIX temp paths and attempted to remove some
  fixtures before closing open SQLite handles. The harness now selects the OS
  temp directory and closes handles before cleanup. Live process-crash and
  rollback assertions still run. Windows' process exit status is checked
  alongside evidence that the child reached the intended transaction stage.
- The client smoke now isolates all databases and runs without firewall changes.
  The CI smoke retains its roaming-data and egress checks.
- The initial client GUI run passed 8/10 tests. Two write-error tests used POSIX
  permissions, which did not block Windows writes. Their Windows fixtures now
  exercise genuine `ENOENT` failures. The PDF test then reproduced a stale
  failure alert appearing alongside a successful retry. Starting a new export
  clears the previous alert. The regression checks the failure, retry, SHA-256
  and durable export receipt.
- The lockfile audit reported eight dependency advisories. The high-severity
  Electron advisory concerns intercepted TLS connections. CVPass's offline
  flows use local resources and the smoke observed zero renderer HTTP requests.
  Electron remains pinned to the validated version for this candidate.
  [Electron advisory](https://github.com/advisories/GHSA-jr5w-w6x2-84p9)

## Installed-application follow-up

The user reviewed the screenshots and confirmed the NSIS wizard opened, the
per-user installation completed in `%LOCALAPPDATA%\Programs\CVPass`, the Start
menu icon was correct, and CVPass opened with the library visible. Strictly
non-elevated installation remains unchecked and is non-blocking for this phase.

- **AUTO PASS, installed smoke.** The installed executable, ASAR and SQLite
  addon matched the unpacked candidate by SHA-256. The installed executable
  passed the smoke with Chromium sandbox active and temporary profiles. This
  verified SQLite persistence, GUI create/Confirm/Cancel, both PDF templates,
  and own PDF/project/workspace restore and reopen. The existing ten F9 GUI
  results cover section editing, selective profile copy, independence, draft
  recovery, revision restore and language workflows on the matching build.
- **AUTO PASS, independent PDF reader.** Windows.Data.Pdf rendered all pages
  of the installed smoke's Simple (2 pages) and Lateral (1 page) sample exports.
  PDF.js separately found an image and two link annotations in each sample.
  The smoke tested both templates with a separate 48-paragraph multipage CV.
  A second fixture verified both list items and PDF structure tags for lists
  in the two templates.
- **AUTO PASS, renderer offline.** With Playwright reporting
  `navigator.onLine === false`, the installed renderer imported a synthetic
  project, generated a preview and exported project and PDF files at temporary
  paths with spaces, Spanish and Romanian characters. The files had a single
  extension, and PDF bytes matched the preview SHA-256. This test supplied
  file paths programmatically. The English interface also loaded while the CV
  retained Spanish. Physical disconnection remains unchecked.
- **Visual review.** Synthetic captures showed the library, editor, language
  selector, master profile and both previews. The installed smoke repeated
  sizing checks at 1366×768 and 1920×1080 with 100%, 125% and 150% software
  scaling. Physical Windows display scaling remains unchecked.
- **Native dialogs, partial.** Windows UI Automation cancelled a real Save As
  dialog. The automation could not reliably control native file selection and
  save confirmation. The isolated test instance was stopped after the dialog
  persisted. Native selection of project and photo files and native confirmation
  of names and extensions remain unchecked.
- **Uninstall target identified.** The current user's registration points to
  `%LOCALAPPDATA%\Programs\CVPass\Uninstall CVPass.exe`, and the default
  `%APPDATA%\CVPass\library\library.sqlite3` exists. NSIS shares its install
  identity within the same user account. A second directory alone would still
  target the current installation. Local uninstall/reinstall requires a
  separate Windows user or VM, or explicit approval for the active installation.

Synthetic evidence is local under `out/windows-local/smoke-installed/` and
`out/windows-local/renderer-offline/`.

## W-01–W-20 on this Windows 11 client

See [VALIDATION.md](VALIDATION.md) for prior CI evidence. The manual column
requires direct observation on this client.

| ID | Criterion | AUTO on Windows 11 | MANUAL on Windows 11 |
|---|---|---|---|
| W-01 | Start | PASS, installed application with isolated data | PASS, application opened and library visible |
| W-02 | SQLite | PASS, direct probe and packaged worker | NO VALIDADO |
| W-03 | Create CV | PASS, synthetic GUI | NO VALIDADO |
| W-04 | Confirm/Cancel | PASS, exact saved state | NO VALIDADO |
| W-05 | Close/reopen | PASS, new process | NO VALIDADO |
| W-06 | Master Profile | PASS, all areas, selective copy, independent edits and reopen | NO VALIDADO |
| W-07 | Simple | PASS, preview/export and multipage | NO VALIDADO |
| W-08 | Lateral | PASS, preview/export and multipage | NO VALIDADO |
| W-09 | PDF export | PASS, byte equality, glyphs, links | NO VALIDADO |
| W-10 | Own PDF | PASS, import and reopen | NO VALIDADO |
| W-11 | Project | PASS, export/import and reopen | NO VALIDADO |
| W-12 | Library backup | PASS, empty workspace restore and reopen | NO VALIDADO |
| W-13 | Photo/assets | PASS, synthetic packaged photo and backup | NO VALIDADO |
| W-14 | Languages | PASS, UI and document languages, sensitive decisions and persistence | NO VALIDADO |
| W-15 | Installer | PASS, structure, integrity, signature and icon checks | PASS, wizard, per-user install and Start menu icon. Strict non-elevation unchecked |
| W-16 | Uninstaller | NO VALIDADO | NO VALIDADO |
| W-17 | Portable | PASS, build, checksum and signature checks | NO VALIDADO |
| W-18 | Offline | PASS, renderer offline emulation and zero HTTP in installed smoke. OS disconnection NO VALIDADO | NO VALIDADO |
| W-19 | Linux ↔ Windows | Prior CI PASS. Updated source NO VALIDADO | NO VALIDADO |
| W-20 | GUI/scaling | PASS, software factors and bounds | NO VALIDADO |

Windows 10 x64 client acceptance is pending. The Windows workflow now includes
Linux type checking, the full source suite and packaged F9 GUI before
interoperability. The current revision has no Linux CI result. Windows 11
offline at OS level, physical scaling, native file selection and uninstall
retention remain open.

**WINDOWS 0.2.0 NOT READY**
