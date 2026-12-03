# Animación de Morlio Tattoo

Video de 10 segundos (30 fps, con música y efectos) hecho con [Remotion](https://www.remotion.dev/), con el logo de Morlio y cinco placas: apertura, estilos, diseño, precio y cierre.

## Composiciones

| Id | Formato | Uso |
| --- | --- | --- |
| `MorlioHistoriaReel` | 1080 × 1920 (9:16) | Historia y Reel de Instagram |
| `MorlioFeed` | 1080 × 1350 (4:5) | Publicación del feed |
| `MorlioTattoo` | 1920 × 1080 (16:9) | Versión horizontal |
| `Placa1` … `Placa5` | 1920 × 1080 | Cada placa por separado |

## Uso

```console
npm ci                    # instalar dependencias
npm run dev               # abrir Remotion Studio para ver y editar
npm run render:instagram  # genera historia/reel y feed en Renders/instagram/
npm run render:horizontal # genera la versión 16:9 en Renders/
```

Los videos `.mp4` generados no se suben al repositorio (están en `.gitignore`); se vuelven a crear con los comandos de arriba.

## Estructura

- `src/Root.tsx`: registra las composiciones.
- `src/MorlioVideo.tsx`: une las cinco placas y el audio.
- `src/scenes/`: una escena por placa.
- `src/brand.ts`: colores y tipografías de la marca.
- `public/`: logo, fotos de tatuajes, fuentes y audio.
- `scripts/generar-audio.mjs`: genera la música y los efectos de `public/audio/`.
- `Renders/placas/`: capturas fijas de cada placa.

Algunas empresas necesitan licencia de Remotion; ver [los términos](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
