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
menu icon was correct, and CVPass opened with the library visible. The later
standard-account check is recorded below.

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
  retained Spanish. The physical disconnection check is recorded below.
- **Visual review.** Synthetic captures showed the library, editor, language
  selector, master profile and both previews. The installed smoke repeated
  sizing checks at 1366×768 and 1920×1080 with 100%, 125% and 150% software
  scaling. The physical Windows scaling checks are recorded below.
- **Native dialogs, partial.** Windows UI Automation cancelled a real Save As
  dialog. The automation could not reliably control native file selection and
  save confirmation. The isolated test instance was stopped after the dialog
  persisted. Native selection of project and photo files and native confirmation
  of names and extensions were pending at that stage.
- **Uninstall target identified.** The current user's registration points to
  `%LOCALAPPDATA%\Programs\CVPass\Uninstall CVPass.exe`, and the default
  `%APPDATA%\CVPass\library\library.sqlite3` exists. NSIS shares its install
  identity within the same user account. A second directory alone would still
  target the current installation. Local uninstall/reinstall requires a
  separate Windows user or VM, or explicit approval for the active installation.

Synthetic evidence is local under `out/windows-local/smoke-installed/` and
`out/windows-local/renderer-offline/`.

## Final Windows 11 desktop controls

The installed executable, ASAR and SQLite binding matched the previously
validated candidate. The installer SHA-256 is unchanged.

- **Native dialogs PASS.** Windows UI Automation cancelled the native Open
  dialog, selected a synthetic project from a path with spaces and Unicode,
  and selected a synthetic PNG. CVPass confirmed the import and persisted the
  replacement photo. Real Save As dialogs accepted prefilled Unicode paths
  for PDF and project. The project decoded successfully, the PDF hash matched
  the preview, and no extension was duplicated. Each check used an isolated
  profile.
- **Physical scaling PASS.** At 1920×1080, Electron reported actual Windows
  scale factors 100%, 125% and 150% without forcing a device scale factor.
  The personal-data modal could scroll and its confirmation button was
  visible. The PDF preview was ready and the export button visible. Windows
  was restored to the starting 125% scale.
- **Isolated standard-account lifecycle PASS.** The candidate installed per
  user from a clean account running without administrator privileges.
  Uninstall removed the executable and both shortcuts while preserving the
  synthetic database SHA-256. Reinstall preserved the hash and opened the
  synthetic CV, which remained editable. The Portable executable then
  opened the edited CV through the same roaming database. The trial used only
  the isolated installation. The test account was disabled afterward.
- **Physical offline PASS.** Wi-Fi was disconnected before launching the
  installed application. Windows reported no Internet connectivity and no
  active physical network adapters at both the start and the end. CVPass
  imported a synthetic project, persisted an edit, exported a PDF matching
  the preview SHA-256, and reopened the edited CV. Renderer network emulation
  was disabled and the run used an isolated profile. The local receipt is
  `out/windows-local/physical-offline-check.json`.

## W-01–W-20 on this Windows 11 client

The matrix carries forward verified evidence for the unchanged Windows artifact.

| ID | Criterion | Status | Evidence or remaining control |
|---|---|---|---|
| W-01 | Start | PASS | Installed smoke and user-observed launch |
| W-02 | SQLite | PASS | Electron probe and installed worker |
| W-03 | Create CV | PASS | Installed synthetic GUI |
| W-04 | Confirm/Cancel | PASS | Exact state after GUI edits |
| W-05 | Close/reopen | PASS | New process read persisted data |
| W-06 | Master Profile | PASS | Packaged GUI all areas, selective copy and independence |
| W-07 | Simple | PASS | Preview/export parity and multipage output |
| W-08 | Lateral | PASS | Preview/export parity and multipage output |
| W-09 | PDF export | PASS | Hashes, independent rendering, glyphs, image, links and list tags |
| W-10 | Own PDF import | PASS | Installed smoke import and reopen |
| W-11 | Project | PASS | Export/import and reopen, including automated Unicode paths |
| W-12 | Library backup | PASS | Restore into empty workspace and reopen |
| W-13 | Photo/assets | PASS | Packaged photo and backup checks |
| W-14 | Languages | PASS | UI and document locales and persisted decisions |
| W-15 | Installer | PASS | User observed wizard, Start menu icon and launch. Isolated standard-account installation also passed |
| W-16 | Uninstall/reinstall | PASS | Isolated account verified removal, database hash retention, reopen and edit |
| W-17 | Portable | PASS | An isolated standard account reopened the edited CV from the roaming database |
| W-18 | Offline | PASS | Physical disconnection during import, confirm, PDF export and reopen |
| W-19 | Linux and Windows interoperability | PASS (CI) | Export and import in both directions on [run 44629022556](https://github.com/alexandruraboaca00/cvpass/actions/runs/44629022556) |
| W-20 | GUI/scaling and native controls | PASS | Native Open and Save As; real 100%, 125% and 150% at 1920×1080 |

Windows support for 0.2.0 is scoped to **Windows 11 x64**. Windows 10 remains
**NO VALIDADO**, without a compatibility guarantee, and is **N/A** as a release
gate. Native FUSE is **N/A** on a runner without device
access. AppImage build, checksum and extract-and-run remain required.

All 20 acceptance criteria now have passing evidence for the Windows 11 x64
scope. The current candidate passed Linux and two-way interoperability in
[GitHub Actions](VALIDATION.md#linux-regression).

**WINDOWS 0.2.0 READY FOR RELEASE PREPARATION**
