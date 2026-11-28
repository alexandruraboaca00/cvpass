# Preparación de CVPass 0.2.0

**Archivos preparados en local.** La candidata superó la aceptación de
Windows 11 x64 y la regresión de Linux x86_64. Windows 10 queda fuera del
alcance. [Informe de Windows](../windows/WINDOWS_11_CLIENT.md) ·
[Regresión e interoperabilidad](../windows/VALIDATION.md)

Los tres jobs del [run de preparación 46189150074](https://github.com/alexandruraboaca00/cvpass/actions/runs/46189150074)
pasaron sobre `35215c59e996ce7465a3f7673c809f4430ec66d5`: Linux, Windows
e importación de retorno en Linux. El AppImage descargado coincide con el
que pasó la regresión anterior.

## Archivos seleccionados

| Archivo | Bytes | SHA-256 | Evidencia |
|---|---:|---|---|
| `CVPass-0.2.0-win-x64-Setup.exe` | 138479822 | `c52562ed480576f1bee7f8a3b0323170b5026f02aa49bedb88375a223543b476` | NSIS validado en el equipo Windows 11 |
| `CVPass-0.2.0-win-x64-Portable.exe` | 138163319 | `c21047d8c5a3ad73efee781ef657c8a8cdf559b2f1fdc61a8ff32ec0ae0b30c1` | Portable validado en la cuenta estándar aislada |
| `CVPass-0.2.0-x86_64.AppImage` | 162157885 | `072e2036208330a8c1e4519c057a614236ea1fd73570c9993ff3726296dfe51b` | Descargado de Actions y verificado contra el hash de la regresión anterior |

Los ejecutables de Windows carecen de firma. Los identificadores SHA-256
anteriores corresponden a los binarios probados en el cliente. Los artefactos
Windows generados independientemente por CI tienen su propio registro.

## Dónde están

- **Carpeta local** — `out/release-0.2.0/` contiene los tres binarios y
  `SHA256SUMS` con sus tres entradas verificadas. El fichero de sumas de la
  raíz sigue correspondiendo a 0.1.0.
- **AppImage de CI** — se verificaron el ZIP de Actions, la lista de dos
  archivos del ZIP, el tamaño del AppImage y su SHA-256. El resultado
  coincide con el binario que pasó FUSE y extracción en el run anterior.
  [Artefacto Linux del run 46189150074](https://github.com/alexandruraboaca00/cvpass/actions/runs/46189150074/artifacts/15280094322)
- **Notas** — [instalación y cambios, en español e inglés](v0.2.0.md).

La publicación autorizada incluye los tres binarios de la tabla y el
`SHA256SUMS` conjunto. Consulta el estado y las descargas en
[GitHub Releases](https://github.com/alexandruraboaca00/cvpass/releases/tag/v0.2.0).
