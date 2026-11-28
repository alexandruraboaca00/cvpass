# Preparación de CVPass 0.2.0

La candidata superó la aceptación de Windows 11 x64 y la regresión de Linux
x86_64. El [informe de Windows](../windows/WINDOWS_11_CLIENT.md) y el
[run de CI 44629022556](https://github.com/alexandruraboaca00/cvpass/actions/runs/44629022556)
recogen los resultados. Windows 10 queda fuera del alcance.

## Archivos seleccionados

| Archivo | Bytes | SHA-256 | Evidencia |
|---|---:|---|---|
| `CVPass-0.2.0-win-x64-Setup.exe` | 138479822 | `c52562ed480576f1bee7f8a3b0323170b5026f02aa49bedb88375a223543b476` | NSIS validado en el equipo Windows 11 |
| `CVPass-0.2.0-win-x64-Portable.exe` | 138163319 | `c21047d8c5a3ad73efee781ef657c8a8cdf559b2f1fdc61a8ff32ec0ae0b30c1` | Portable validado en la cuenta estándar aislada |
| `CVPass-0.2.0-x86_64.AppImage` | 162157885 | `072e2036208330a8c1e4519c057a614236ea1fd73570c9993ff3726296dfe51b` | Hash verificado y repetido en CI; binario pendiente de recuperar |

Los ejecutables de Windows carecen de firma. Los identificadores SHA-256
anteriores corresponden a los binarios probados en el cliente. Los artefactos
Windows generados independientemente por CI tienen su propio registro.

## Entrega pendiente

1. Con autorización de push, subir la rama de validación y esperar a que
   Actions termine. El job Linux conserva solo el AppImage y sus sumas en
   `cvpass-linux-x64-candidate` después de pasar inventario y arranque. Los
   instaladores de CI y los resultados de interoperabilidad conservan sus
   artefactos existentes.
2. Descargar el AppImage de ese run. Comparar tamaño y SHA-256 con la tabla
   y confirmar que las tres tareas de CI pasaron en el SHA del candidato.
   Si cambia el hash, investigar la diferencia y registrar qué binario se
   va a entregar con su evidencia.
3. Preparar el `SHA256SUMS` de la futura release a partir de los tres
   binarios verificados. El fichero de sumas versionado en la raíz corresponde
   a 0.1.0. La carpeta local de preparación es `out/release-0.2.0/`, ignorada
   por Git.
4. Revisar el [borrador bilingüe](v0.2.0.md), los archivos y los hashes. La
   fusión, el tag y la publicación de la release requieren autorización.
