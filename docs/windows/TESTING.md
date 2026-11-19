# Windows x64 client acceptance

Validate Windows 11 x64 on a real client. Windows 10 is NO VALIDADO with no
compatibility guarantee. Windows 10-specific manual and automated tests are
outside the 0.2.0 release criteria.
Record edition/build, CPU/RAM, display resolution and scale, artifact SHA-256,
branch/run/commit. CI's Windows Server runner is not a substitute for these clients.

1. Use the installer recorded for that session. For a local build, use
   `out/windows/CVPass-0.2.0-win-x64-Setup.exe`; for CI, extract the candidate
   archive from its approved run. Check SHA-256 against the matching
   `SHA256SUMS` with `Get-FileHash .\CVPass-0.2.0-win-x64-Setup.exe -Algorithm SHA256`.
2. Record signature/SmartScreen/Unknown Publisher behavior. The candidate is
   unsigned. Do not disable protections or use bypass scripts. If policy blocks
   execution, report that blocker rather than claiming installation passed.
3. Install per-user without admin, choose directory, check Start Menu/desktop
   icons, launch CVPass 0.2.0. No Linux-emulated folders or blank-library surprise.
4. Create a synthetic CV, add email a@example.test, confirm. Edit b@example.test,
   Cancel; a remains. Edit b again, Confirm, close/reopen; b remains.
5. Open Master Profile, populate synthetic entries, create independent CVs.
6. Photo select/preview/replace/cancel; education/work dates, skills/groups,
   languages including one single CEFR score, certifications/projects/customs.
7. Simple and Lateral preview/export: multi-page/48 paragraphs, lists, long URL,
   ES/EN/RO glyphs and photo; compare preview/export hashes, open in a separate
   Windows PDF reader. Test native Open/Save pickers and cancel, including paths
   with spaces/diacritics and a name already ending .pdf or .cvproj (no duplicates).
8. Linux .cvproj and own PDF -> Windows review/import/reopen; Windows exports ->
   Linux import/reopen. Workspace backup -> empty test library restore. Never
   replace a real library silently; retain a private backup first.
9. Disconnect network (airplane mode/unplug) and repeat create/edit/confirm,
   preview/export/import and reopen. Test at 100%,125%,150% and 1366x768/1920x1080;
   inspect modals, labels, scroll, focus/keyboard and taskbar icons.
10. Close and uninstall; verify app/shortcuts removed and `%APPDATA%\CVPass`
    library retained. Reinstall and confirm old synthetic data. Run Portable
    without installation/admin: same roaming-data policy, no library beside exe.

Record W-01…W-20 PASS/FAIL with evidence and errors. No real CV/DB/photo in public
issues/artifacts. Only sanitized reports/synthetic screenshots. Mark missing
client tests **not validated**, not PASS; do not announce official Windows support
until the user approves completed manual results. No tag/release/merge here.

## Native automation on a Windows client

Use Node 26.12.1 and npm 12.2.1 to match CI. In PowerShell, `npm.cmd` works when
the shell's execution policy blocks `npm.ps1`. Run these from the Windows branch.

```powershell
npm.cmd ci
npm.cmd run setup:electron
npm.cmd run typecheck
npm.cmd run build
npm.cmd test
npm.cmd run test:portable
npm.cmd run validate:native
npm.cmd run package:windows
npm.cmd run test:windows:smoke
npm.cmd run test:f9:ui
```

The local smoke starts the unpacked Windows build with Chromium's sandbox and
fresh temporary user-data directories. Set `CVPASS_EXECUTABLE` to test the
installed executable with the same isolation. The client test records renderer
HTTP requests. OS-level egress blocking and the default roaming library remain
part of the Windows CI run. Disconnect manually for the client offline test.
Playwright selects paths programmatically in the standard smoke. Use synthetic
data and a fresh profile for a native picker check. A second directory on the
same user account shares the NSIS install identity. Use a separate account or
VM to test uninstall and reinstall while a regular installation is in use.

The Linux leg of the Windows candidate workflow runs typecheck, the full
source suite and the packaged F9 GUI with Chromium sandboxing before producing
Linux-to-Windows interoperability fixtures. Record its result for the exact
revision under review.

If an existing checkout switched from `main` and gets
`RENDER_RESOURCE_INTEGRITY`, compare `git ls-files --eol resources/fonts/OFL.txt`
and the hash in `resources/fonts/manifest.json`. If the only difference is
CRLF, recover the exact Windows-branch Git blob after protecting local edits.
A fresh Windows-branch checkout applies the byte-preserving attribute.

## Controles restantes en Windows 11

Usa una biblioteca sintética aislada. Conserva el resultado de cada control
junto con la versión de Windows y el SHA-256 del instalador.

1. **Diálogos nativos.** Abre y cancela el selector de importación. Importa un
   `.cvproj` sintético y elige un PNG sintético para el CV. Guarda un PDF y
   un proyecto con nombres como `CV de prueba ñ ș.pdf` y
   `CV de prueba ñ ș.cvproj`. Comprueba en el Explorador la extensión única,
   abre el PDF y reimporta el proyecto.
2. **Offline físico.** Desconecta la red desde Windows. Arranca CVPass, confirma
   una edición sintética, exporta un PDF e importa un proyecto. Cierra y reabre,
   comprueba los datos y restaura la conexión.
3. **Escalado real.** En Configuración de pantalla, comprueba 100 %, 125 % y
   150 % cuando estén disponibles. Abre un formulario y la vista previa en cada
   escala. Registra resolución, escala y si se ven los botones y se puede
   desplazar el contenido. Registra como no comprobadas las opciones ausentes
   y restaura la configuración original.

### Instalación y desinstalación aisladas

1. Usa una VM Windows 11 o inicia sesión en una cuenta local estándar
   dedicada, distinta de la habitual. En esa sesión verifica que
   `%LOCALAPPDATA%\Programs\CVPass` y `%APPDATA%\CVPass` no existen y que
   no hay una instalación para todos los usuarios. Copia solo el NSIS
   verificado y el Portable de la misma candidata a una carpeta de la cuenta
   de prueba.
2. Instala para el usuario actual. Antes de continuar, comprueba que el
   ejecutable, acceso directo y desinstalador apuntan al perfil de prueba.
   Abre desde Inicio, crea y confirma un CV sintético. Cierra CVPass y registra
   el SHA-256 de `%APPDATA%\CVPass\library\library.sqlite3` con
   `Get-FileHash`.
3. Ejecuta el desinstalador de esa cuenta. Verifica que se retiraron los
   ejecutables y accesos, y que la base conserva su hash. Reinstala y comprueba
   que el CV sintético sigue presente y se puede editar.
4. Cierra el instalado y abre Portable desde la carpeta de prueba. Comprueba
   que muestra la misma biblioteca sintética y que la base sigue en
   `%APPDATA%\CVPass\library` sin crear una junto al Portable.

Detén la prueba si un destino apunta al perfil habitual o se solicita iniciar
la instalación con credenciales de otra cuenta. Mantén las protecciones de
Windows activas y registra cualquier aviso o bloqueo.
