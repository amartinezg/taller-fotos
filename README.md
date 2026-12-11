# Taller de fotos · práctica de conflicto

Datos ficticios. Este repositorio es para practicar en tu computador: lo clonas, integras dos ramas y resuelves el conflicto. No hace falta subir nada (y aquí no tienes permiso para subir cambios).

## Qué trae

Una página de inscripción a un taller (`index.html`, `styles.css`, `script.js`) y tres ramas:

| Rama | Quién | Qué cambió en el botón | Para qué |
|---|---|---|---|
| `main` | Profe | `Enviar` | Versión inicial |
| `clear-label` | Ana | `Inscribirme al taller` | Que el botón diga qué hace |
| `seats-hint` | Luis | `aria-describedby="seats"` | Que un lector de pantalla también lea cuántos cupos quedan |

Ana y Luis cambiaron **la misma línea**. Git no sabe cuál de las dos intenciones quieres conservar: por eso habrá un **conflicto**.

## Pasos

1. Abre una terminal en la carpeta donde quieras guardar la práctica (Windows: Git Bash o PowerShell · Mac: Terminal).
2. Clona el repositorio y entra a la carpeta:
   ```sh
   git clone https://github.com/amartinezg/taller-fotos.git
   cd taller-fotos
   ```
3. Mira la historia: `git log --oneline --all --graph`. Las ramas de Ana y Luis aparecen como `origin/clear-label` y `origin/seats-hint`: así se llaman las ramas tal como están en GitHub.
4. Integra la rama de Ana: `git merge origin/clear-label` (entra sin problema).
5. Integra la rama de Luis: `git merge origin/seats-hint` (aparece **CONFLICT** en `index.html`).
6. Abre `index.html` en VS Code. Vas a ver:
   ```
   <<<<<<< HEAD
       <button id="signup" type="button">Inscribirme al taller</button>
   =======
       <button id="signup" type="button" aria-describedby="seats">Enviar</button>
   >>>>>>> origin/seats-hint
   ```
7. **Lee las dos intenciones** y decide. Pista: ¿se pueden conservar las dos?
8. Deja una sola línea y **borra los marcadores** (`<<<<<<<`, `=======`, `>>>>>>>`).
9. Comprueba:
   - `git diff --check` no muestra nada. Si quedó un marcador, dice `leftover conflict marker`.
   - Abre `index.html` en el navegador: el botón sigue inscribiendo y baja el número de cupos.
10. Registra la decisión (no hace falta `git push`):
    ```sh
    git add index.html
    git commit -m "Integrar seats-hint: conservar el texto claro y el aviso de cupos"
    ```

## Volver a empezar

Borra la carpeta `taller-fotos` y clona otra vez, o clona en otra carpeta:
`git clone https://github.com/amartinezg/taller-fotos.git otro-intento`
