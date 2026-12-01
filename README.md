# Hatsune Miku Skin para Claude

Tema para la app de escritorio de Claude (pestaña Code) y la app móvil.

- **Colores:** turquesa, gris carbón y rosa magenta.
- **Globos de chat estilo menú de juego:** caja gris carbón, placa turquesa inclinada detrás que asoma en esquinas opuestas, flecha rosa en punta y un triangulito en las respuestas de Claude.
- **Fondo animado:** luces turquesa, rosa y blanca, con cintas, vetas y burbujas nítidas en los bordes que se vuelven borrosas en una franja detrás de la columna del chat.

En la terminal y en los editores no se ve: ahí Claude no dibuja temas.

## Instalar

En Claude Code escribe:

```
/plugin install lente-turquesa --marketplace lpogon/skin-claude
```

El tema se aplica al abrir una sesión nueva.

## Comandos

| Comando | Qué hace |
|---|---|
| `/vitrina` | Quita el velo de los paneles para ver el fondo completo. Úsalo otra vez para volver. |
| `/personaje` | Carga un personaje propio en el fondo (ver abajo). |

## Personaje propio (opcional)

Pon un archivo `character.svg` en la carpeta del plugin y escribe `/personaje`. Aparece abajo a la derecha, flotando.

- Tiene que ser **solo vectores**: la app rechaza fotos e imágenes incrustadas.
- Tiene que pesar menos de unos **120.000 caracteres** (el fondo completo no puede pasar de 131.072).
- Usa un dibujo tuyo o uno que tengas derecho a usar. El repositorio no trae ninguno.

## Créditos

La idea de un fondo animado con un personaje en SVG viene del mod *deep-water* de Kueori. El código de este tema es propio.
