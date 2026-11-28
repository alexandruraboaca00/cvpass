# Windows 0.2.0 candidate validation

This report distinguishes real CI evidence from unperformed manual acceptance.
Windows 11 x64 is the Windows support scope for 0.2.0, pending final
acceptance. Windows 10 is untested and carries no compatibility guarantee.
No 0.2.0 tag/Release/merge.

The separate [Windows 11 client report](WINDOWS_11_CLIENT.md) records the local
build, automated client results and manual acceptance against that installer.

## Linux regression

**Current candidate: PASS on Linux and for CI interoperability.** The
[Windows 11 x64 client matrix](WINDOWS_11_CLIENT.md)
also passed, including the physical offline check. The candidate is ready
for release preparation.

The [release preparation run 46189150074](https://github.com/alexandruraboaca00/cvpass/actions/runs/46189150074)
passed all three jobs on `35215c59e996ce7465a3f7673c809f4430ec66d5`. Its
downloaded AppImage matched the earlier validated binary. The staged files
and checksums are listed in [0.2.0 release preparation](../release/PREPARATION_0.2.0.md).

The candidate workflow runs TypeScript,
the full source suite and build, F7/F8 PDF rendering and inspection, packaged
F9 GUI, AppImage build and checksum, extract-and-run, and interoperability.
It also attempts native FUSE launch when the runner exposes an accessible
device. The receipt below is historical.

Run [44626515763](https://github.com/alexandruraboaca00/cvpass/actions/runs/44626515763)
at `e43970926637f332caac0e2149bcf28eb91bac10` passed TypeScript, build and
194 Linux tests (zero failures or skips). F7 Chromium rendering passed.
Independent inspection stopped at `spawnSync pdfinfo ENOENT`. The Linux
workflow now installs `poppler-utils` before running the same F7/F8 checks.
Packaged GUI, AppImage and cross-platform jobs were skipped in that run and
require a new result.

Run [44627398868](https://github.com/alexandruraboaca00/cvpass/actions/runs/44627398868)
at `9d4beba5b8fc516b22feedd36fe558ac26e03feb` passed TypeScript, build,
194 source tests (zero failures or skips), 33 PDFs (7 F7 and 26 F8),
10 packaged GUI tests, and AppImage build and checksum. The AppImage was
162157885 bytes, SHA-256
`072e2036208330a8c1e4519c057a614236ea1fd73570c9993ff3726296dfe51b`.
The separate AppImage launch found Chromium running with `--no-sandbox`
and failed. The locked electron-builder launcher adds that flag when its
`unshare -Ur true` probe fails. AppArmor's user namespace restriction is
the suspected runner cause. Native FUSE and both interoperability jobs
were skipped.

The local workflow correction attaches a user namespace profile to the CI
AppImage when the runner enables the AppArmor restriction. The launch
assertions remain mandatory. The workflow also runs the AppImage inventory
checks for bundled files and resource parity independently of the GUI suite.
PDF privacy assertions passed for the synthetic corpus.

Run [44629022556](https://github.com/alexandruraboaca00/cvpass/actions/runs/44629022556)
at `7e3616ea040e3d6a492fb40ce785fb0baefc982c` passed the Linux job:
TypeScript/build, 194 tests with zero failures or skips, 33 PDF checks,
10 packaged GUI tests, AppImage build and checksum, package inventory,
and synthetic Linux interoperability export. Inventory verified the
bundled resources against source and excluded private data files and
development materials. The AppImage was 162157885 bytes and matched the
SHA-256 reported for run 44627398868. Both extract-and-run and native FUSE
reopened a synthetic CV from outside the checkout. Both asserted that
Chromium had no `--no-sandbox` switch and the process had no effective
capabilities. The AppArmor profile applies only to the test AppImage on
the hosted runner. No global AppArmor setting changes.

The run concluded **success** on its first attempt. Windows verified the
packaging allowlist, native SQLite, installation, installed workflows,
firewall-isolated egress, uninstall retention and Portable roaming data.
Windows imported and reopened the Linux-generated PDF, project and workspace
fixtures. A fresh Linux job then imported and reopened the fixtures exported
by Windows. The [interoperability proof artifact](https://github.com/alexandruraboaca00/cvpass/actions/runs/44629022556/artifacts/14582031049)
contains the result. These Windows Server checks complement the Windows 11
client evidence.

Local Linux 0.2.0 AppImage built: 162162672 bytes; SHA-256
`a910874057526fbe9d87de80ef13177f4b97faf1d7067b06272f50ca0a4087dc`.
F1–F9 offline regression: **228 tests PASS** (3 F1 + 192 domain/application/
SQLite + 23 UI/layout + 10 packaged GUI), **33 PDF PASS**, TypeScript/build PASS,
private local acceptance 2/2 PASS. No private fixtures/data added to Git.
AppImage 0.1.0 remains 162162621 bytes with approved SHA-256
`33754ed7bc85eff63c36c1a47164a47df0d4f9babf2b1eabfa6e52db2270070b`;
main/v0.1.0 remain b99efc5. New-version build no longer overwrites root 0.1.0
SHA256SUMS. No benchmark or NF-05 change.

## Windows acceptance matrix

All PASS below mean the stated **automated** evidence, not completed manual
client testing. CI is native windows-latest (Server runner), not
Wine/cross compilation and not manual Windows 10/11 client certification.

| ID | Criterion | CI status | Required evidence |
|---|---|---|---|
| W-01 | Application starts | PASS (CI) | Installed/portable real GUI, sandbox enabled |
| W-02 | SQLite create/open | PASS (CI) | PE AMD64 + Electron N-API 10 + dedicated worker |
| W-03 | Create CV | PASS (CI) | GUI creates synthetic CV |
| W-04 | Confirm/Cancel | PASS (CI) | Cancel preserves exact CV; Confirm persists |
| W-05 | Close/reopen | PASS (CI) | New process compares confirmed data |
| W-06 | Master Profile | PASS (CI) | Existing AC-06 GUI all areas/materialization/independence |
| W-07 | Simple | PASS (CI) | Preview/export + long PDF/48 paragraphs |
| W-08 | Lateral | PASS (CI) | Preview/export + multipage/48 paragraphs |
| W-09 | PDF export | PASS (CI) | Actual files/hash/payload, links, ES/EN/RO, photo |
| W-10 | Own PDF import | PASS (CI) | Empty-library confirmation and reopen |
| W-11 | .cvproj | PASS (CI) | Export/import/reopen with actual Windows files |
| W-12 | Workspace backup | PASS (CI) | Profile/multiple CV/assets/revisions restore |
| W-13 | Photo/assets | PASS (CI) | GUI AC-06 upload; backup/photo references retained |
| W-14 | Languages | PASS (CI) | Portable suite + AC-05 GUI sensitive/manual workflows |
| W-15 | Installer | PASS (CI) | Actual NSIS /S per-user installation, unsigned check |
| W-16 | Uninstaller | PASS (CI) | Actual uninstall; library checksum retained |
| W-17 | Portable | PASS (CI) | Actual portable EXE, ordinary roaming library |
| W-18 | Offline | PASS (CI) | OS per-exe egress rule, TCP blocked, zero HTTP |
| W-19 | Linux ↔ Windows | PASS (CI) | Native Linux corpus -> Windows -> fresh Linux comparison |
| W-20 | GUI/scale | PASS (CI) | 1366x768/1920x1080 at 1/1.25/1.5; bounds/screenshots |

## Actual findings / retained attempts

- Initial native run 40481853856: 16 resource-integrity test failures because
  Windows checkout changed hashed OFL.txt to CRLF. Fixed by .gitattributes;
  hash/resource versions were not weakened or replaced.
- Run 40482435882: the actual native Electron/SQLite probe passed (Electron
  44.7.2, runtime Node 24.21.0, N-API 10, SQLite 3.53.4), then harness cleanup
  failed deleting Electron's live session directory. Probe temp is now left to
  runner teardown after process exit; no application behavior changed.
- Run 40483458057: native build produced NSIS/portable; Linux->Windows project,
  workspace and PDF imports passed; per-user install passed. Firewall setup then
  rejected a mixed-separator path. Normalized the test path, retained real egress
  blocking; this was not an app networking failure.
- Run 40484367864 superseded/cancelled by a newer fixture correction. A local
  diagnostic caught that the synthetic project had no existing link; the URL test
  now explicitly creates a new link. No product data or acceptance criteria changed.
- Local full packaged smoke (Linux diagnosis only): Confirm/Cancel, both PDF
  templates, all 48 paragraphs, long URL/margins/glyphs/links, empty-library PDF/
  project/workspace restore and reopen PASS. This is not Windows evidence.

## Historical client acceptance requirements

Follow [TESTING.md](TESTING.md) on the real Windows client in scope with a standard
non-admin user. Installer/SmartScreen/native dialogs, independent PDF reader,
actual monitor scaling/taskbar/shortcuts, airplane mode, uninstall/reinstall and
portable need a recorded user decision before official support. No WCAG/PDF-UA,
universal Windows hardware compatibility or production code signing is claimed.

## Historical conclusion before client validation

**WINDOWS PORT READY FOR MANUAL VALIDATION**.

Native run [40488843555](https://github.com/alexandruraboaca00/cvpass/actions/runs/40488843555)
is fully green: Linux export, Windows, Linux reimport. Code commit
`053fe81faa99f8068a9a566459b8a3f0baff0570`; any following commit in this task changes
documentation/evidence only. Windows Server 2025 (`windows-latest`) is explicitly
not a Windows 10/11 client. 84 portable tests and 4 GUI tests PASS, no GUI skips,
flaky cases or errors. Smoke verifies 2 preview/export pairs and 2 long PDFs,
48 paragraphs, bounds, long URL, ES/EN/RO, links and photo. Software scales
100/125/150% and both requested sizes pass bounds and visual capture checks.

## Candidate artifacts (unsigned; Actions only)

| File | Bytes | SHA-256 |
|---|---:|---|
| CVPass-0.2.0-win-x64-Setup.exe | 141506322 | `972b547a0a776e2676035677c6e8299bfb613b9ed4cbf5d349600e7553b70b45` |
| CVPass-0.2.0-win-x64-Portable.exe | 141189862 | `7e5ea986ea634aee5607a1432a4245305ef8f39098e8264d6d520a6ce3358c73` |

Download **cvpass-windows-x64-candidate** from the green run above, not failed or
intermediate runs. SHA-256 values were computed on Windows after packaging.
Raw smoke/native/interop proofs, GUI report and synthetic screenshots are in the
Actions artifact (14-day retention). Selected sanitized evidence is in
[evidence](evidence/windows-smoke-summary.json): [native](evidence/native.json),
[artifacts](evidence/artifacts.json), [portable](evidence/portable.json),
[Linux→Windows](evidence/linux-to-windows.json),
[Windows→Linux](evidence/windows-to-linux.json).

Actual native SQLite: PE AMD64, Electron 44.7.2/runtime Node 24.21.0/N-API 10,
SQLite 3.53.4; packaged native directory contains only win32-x64.node. Both
installer artifacts are verified NotSigned. Uninstaller retained the exact DB
hash; Portable reopened that same ordinary roaming library without data beside exe.

## Portable IPC defect fixed

Runs 40486403291 / 40487494302 reached Portable, which opened its window but
returned IPC_SENDER_REJECTED. The actual temporary file URL used a Windows 8.3
alias and differed from Node's spelling. Main now captures Chromium's URL **once
after its explicit loadFile completes**. IPC still requires exact captured URL,
exact webContents and main frame; navigation/popups remain blocked. It does not
accept arbitrary file origins or weaken isolation. Unit tests reject uninitialized,
remote and different-file origins; installed and Portable workflows pass. Linux
regression was rerun in full after this runtime correction.

The Firewall harness also needed a valid non-loopback unicast scope; failed setup
attempts are retained in CI history. No networking check or product protection
was removed to obtain the green run. SmartScreen/native interactive file pickers,
physical taskbar/monitor appearance and real-client offline testing remain manual.

No main merge, 0.2.0 tag/Release, 0.1.0 mutation or F10. Windows 11 x64
support is subject to client acceptance and current Linux CI results.
Windows 10 remains NO VALIDADO and is outside the release criteria.


## Regression evidence / delivery

[Final Linux receipt](evidence/linux-regression.json): 228 tests + 33 PDF after the
Portable IPC correction; both private local acceptance files remain outside Git.
The earlier pre-correction Linux run was 226 tests, 33 PDF, AppImage 162158403
bytes / `52ee90e643d39b625f086e24bdf4cc655c56cc2ee527193f80af80745ddf2ad1`.
That earlier hash is not the final development AppImage. Published 0.1.0 is unchanged.
[Privacy scan](evidence/privacy.json): personal Gmail remains zero; no new secrets
or private binaries tracked. The two approved historical PDF digest strings stay
historical fingerprints only, never original PDF content.

The historical CI candidates and their checksums, proofs and screenshots are
pinned to the green run's Actions artifacts. The Windows 11 client session uses
the locally built installer with the packaging correction. Its checksum and
results are recorded in [WINDOWS_11_CLIENT.md](WINDOWS_11_CLIENT.md).
