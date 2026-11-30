<p align="center">
  <img src="icon.png" alt="Underground 2 Revived" width="120" height="120">
</p>

<h1 align="center">NFSU2 Desktop</h1>

<p align="center">
  Cliente de escritorio <b>no oficial</b> para <a href="https://nfsu2.xyz/">Underground 2 Revived</a> (Need for Speed: Underground 2).<br>
  <a href="README.md">English</a> · <b>Español</b>
</p>

<p align="center">
  <a href="https://github.com/DJTOMATO/nfsu2desktop/releases"><b>Descargar Instalador (Releases)</b></a> ·
  <a href="https://nfsu2.xyz/">Sitio Web</a> ·
  <a href="https://github.com/DJTOMATO/nfsu2desktop/issues">Reportar un Problema</a> ·
  <a href="https://ko-fi.com/lenabot"><b>Donar en Ko-fi</b></a>
</p>

> [!IMPORTANT]
> **Cliente no oficial:** Este proyecto es una iniciativa comunitaria independiente y **no está afiliado, respaldado, mantenido ni asociado** con los creadores u operadores de [nfsu2.xyz](https://nfsu2.xyz/) ni con Electronic Arts.

---

## ¿Por qué usar un cliente de escritorio?

[Underground 2 Revived](https://nfsu2.xyz/) es una adaptación web del legendario juego de carreras de 2004 *Need for Speed: Underground 2*, ejecutándose directamente en navegadores modernos mediante recompilación estática (`NFSU2Recomp`), WebAssembly y WebGPU. Aunque funciona en navegadores web tradicionales, jugar desde una pestaña común genera varias limitaciones molestas durante las partidas y el modo online:

- **Throttling en segundo plano al hacer Alt+Tab:** Los navegadores limitan drásticamente el uso de CPU y timers en pestañas inactivas o minimizadas. Si salís un momento a Discord, a cambiar de música o consultar un mapa, podés desincronizarte o caerte de la sesión online (Free Roam o carreras).
- **GPU integrada en lugar de dedicada:** En muchas notebooks el navegador predetermina los gráficos integrados de bajo consumo en lugar de tu placa dedicada NVIDIA o AMD.
- **Suspensión de pantalla al jugar con mando o volante:** Al conducir con un joystick o volante sin tocar teclado ni mouse, Windows puede suspender la pantalla en plena carrera.
- **Conflictos con la captura de pantalla (F12):** Los navegadores abren las herramientas de desarrollador al presionar `F12`, interfiriendo con la función de captura nativa del juego.

Este cliente de escritorio empaqueta `nfsu2.xyz` en un entorno Electron limpio y de alto rendimiento con aceleración forzada en placa dedicada, sin throttling en segundo plano y con prevención de suspensión automática.

## Descarga e instalación

Podés bajar el último instalador `Underground 2 Revived Setup.exe` directamente desde la [**página de Releases**](https://github.com/DJTOMATO/nfsu2desktop/releases). Cuando una publicación incluya un paquete `.flatpak`, también se podrá instalar en Linux siguiendo las instrucciones de abajo. Por ahora el proyecto no se distribuye por Flathub.

## Qué trae configurado por dentro

- **Uso forzado de GPU dedicada:** Inicia con `force_high_performance_gpu`, `ignore-gpu-blocklist`, `enable-unsafe-webgpu`, `enable-gpu-rasterization`, `enable-zero-copy` y `enable-oop-rasterization` para que Dawn/WebGPU utilice tu placa de video dedicada con presentación zero-copy.
- **Sin límite en segundo plano:** Desactiva por completo el throttling de rendimiento (`disable-renderer-backgrounding`, `disable-background-timer-throttling`, `disable-backgrounding-occluded-windows`, `backgroundThrottling: false`), permitiendo hacer Alt+Tab libremente sin perder la conexión en salas multijugador o Free Roam.
- **Rendimiento completo de WebAssembly:** Soporte nativo para WebAssembly JSPI (`WebAssembly.Suspending`), manejo de excepciones (`try_table`), tail calls y SIMD.
- **Caché local de 3 GB en disco:** Amplia memoria caché en disco para mantener los ~1.8 GB de archivos y texturas del juego descargados localmente, garantizando arranques rápidos sin descargas repetidas.
- **Discord Rich Presence (RPC):** Muestra lo que estás haciendo en vivo en tu perfil de Discord (paseando por Bayview con otros pilotos, puntuación de derrapes, carreras multijugador, tuneando en el taller o en modo foto).
- **Actualizaciones Automáticas Instantáneas (`nfsu2mod.js`):** Sincroniza las últimas funciones de Discord y mejoras del juego automáticamente al abrir la app, disfrutando de novedades al instante sin tener que descargar o reinstalar el cliente.
- **Perfiles persistentes y guardado en la nube:** Tus perfiles guardados, configuraciones y credenciales del baúl en la nube quedan seguros en tu almacenamiento local.
- **Bloqueo de suspensión de pantalla:** Evita que Windows apague la pantalla mientras el cliente está abierto, asegurando una experiencia fluida con mandos y volantes.
- **Atajos optimizados:** Preserva la tecla `F12` para las capturas de pantalla integradas en el juego y asigna las herramientas de desarrollador a `Ctrl + Shift + I`.

## Requisitos del sistema / Especificaciones

| Componente | Mínimo | Recomendado (60 - 120 FPS Widescreen) |
| :--- | :--- | :--- |
| **Sistema Operativo** | Windows 10 (64 bits, 1909+) o Linux con Flatpak | Windows 10 / 11 (64 bits); Bazzite, SteamOS, Fedora Silverblue/Kinoite |
| **Procesador (CPU)** | 4 núcleos x86_64 | 6+ núcleos modernos (Ryzen 5 / Core i5 o superior) |
| **Placa de video (GPU)** | Compatible con DirectX 12 / Vulkan y WebGPU | Placa dedicada NVIDIA (GTX 1060 / serie RTX) o AMD (RX 580 / RX 6000+) |
| **Memoria RAM** | 4 GB | 8 GB o más |
| **Almacenamiento** | ~300 MB para el cliente + hasta 3 GB de caché | SSD con 3.5 GB libres |
| **Conexión** | Banda ancha (descarga assets bajo demanda) | Conexión estable para Free Roam y carreras online |

## Atajos de teclado

| Tecla | Acción |
| :--- | :--- |
| `F11` / `Alt + Enter` | Pantalla completa nativa de la ventana |
| `F5` / `Ctrl + R` | Recargar página |
| `Ctrl + Shift + I` | Abrir/cerrar herramientas de desarrollo (DevTools) |
| `F9` | Menú de radio personalizada (elegir carpeta de música local) |
| `F12` | Captura de pantalla dentro del juego |
| `Enter` | Jugar / Iniciar (en la pantalla inicial) |
| `Esc` / `Start` | Pausa / Menú del garaje (dentro del juego) |

## Compilar desde el código fuente

Necesitás tener instalado [Node.js](https://nodejs.org/) 22 y npm.

```bash
git clone https://github.com/DJTOMATO/nfsu2desktop.git
cd nfsu2desktop
npm ci
```

Para abrir el cliente en modo desarrollo:

```bash
npm start
```

Para compilar los instaladores de tu plataforma (se guardan en `dist/`):

```bash
# Windows x64 (Instalador NSIS + ZIP portable)
npm run build:win

# Windows ARM64
npm run build:win:arm64

# Linux (AppImage + .deb)
npm run build:linux

# macOS (.dmg + .zip)
npm run build:mac
```

## Flatpak para Linux

El objetivo Flatpak es opcional; las compilaciones AppImage y DEB existentes no cambian. Es adecuado para distribuciones inmutables como Bazzite, SteamOS, Fedora Silverblue y Fedora Kinoite. El paquete es para x86_64 y usa Freedesktop Platform/SDK 25.08 y Electron2 BaseApp 25.08. Se requiere Flatpak 1.16 o posterior para el permiso de dispositivos de entrada; para compilar también se necesita Node.js 22, npm, flatpak-builder 1.4 o posterior, AppStream CLI y conexión a internet para instalar el runtime, SDK y base app.

```bash
flatpak remote-add --user --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo
flatpak install --user -y flathub org.freedesktop.Platform//25.08 org.freedesktop.Sdk//25.08 org.electronjs.Electron2.BaseApp//25.08
npm ci
npm run test:flatpak
npm run build:flatpak
flatpak install --user ./dist/*.flatpak
flatpak run com.glas.nfsu2desktop
```

### Solución de compilación en Fedora Distrobox sin privilegios

En un Fedora Distrobox sin privilegios, `flatpak-builder` puede fallar con `fusermount3: failed to access mountpoint: Permission denied` o `Failure spawning rofiles-fuse`. Es una limitación de FUSE del contenedor de compilación. Electron Builder 26.15.3 no expone una opción `additionalArgs` para Flatpak Builder; se puede usar un wrapper temporal en el `PATH` para desactivar únicamente la optimización rofiles-fuse durante la compilación:

```bash
wrapper_dir="$(mktemp -d)"
export FLATPAK_BUILDER_REAL="$(command -v flatpak-builder)"
cleanup() {
  rm -f -- "$wrapper_dir/flatpak-builder"
  rmdir -- "$wrapper_dir"
}
trap cleanup EXIT
cat > "$wrapper_dir/flatpak-builder" <<'SH'
#!/usr/bin/env sh
exec "$FLATPAK_BUILDER_REAL" --disable-rofiles-fuse "$@"
SH
chmod +x "$wrapper_dir/flatpak-builder"
PATH="$wrapper_dir:$PATH" npm run build:flatpak
```

Esta alternativa sin privilegios puede requerir más tiempo y espacio de compilación. No modifica el sandbox de Zypak ni los permisos Flatpak de la aplicación. No desactives SELinux ni uses un contenedor privilegiado.

El archivo `.flatpak` es un paquete individual, no incluye el runtime: durante la instalación Flatpak descarga desde Flathub el runtime 25.08 y la base app si todavía no están instalados. Después de instalarlo, se puede abrir desde el menú de aplicaciones o con `flatpak run com.glas.nfsu2desktop`. La configuración, partidas y caché se guardan en `~/.var/app/com.glas.nfsu2desktop/` y solo se eliminan si se solicita explícitamente borrar los datos.

### Permisos del sandbox y compatibilidad

La compatibilidad con mandos está habilitada de forma predeterminada; se requiere Flatpak 1.16 o posterior para `--device=input`. El acceso de solo lectura a `/run/udev` permite descubrir metadatos de los dispositivos sin otorgar permisos de escritura a udev ni acceso general a los archivos del host. La implementación actual también requiere acceso a los dispositivos de entrada sin procesar, por lo que la aplicación puede leer los eventos de entrada disponibles para el usuario. No deberían ser necesarios permisos manuales de Flatpak. La compatibilidad con volantes y Steam Input puede variar según el sistema y aún debe probarse.

El paquete usa X11/XWayland, IPC compartido, gráficos DRI, acceso a dispositivos de entrada, metadatos de `/run/udev` en solo lectura, PulseAudio y red. El acceso a dispositivos de entrada expone sus eventos; el acceso a udev es de solo lectura y se limita a metadatos de dispositivos. Ninguno concede escritura en `/run/udev`, acceso irrestricto al sistema de archivos del host o del usuario, ni acceso directo a D-Bus. PulseAudio es necesario para el sonido y también puede exponer la captura del micrófono; Flatpak no ofrece un permiso de PulseAudio limitado solo a salida.

La selección de archivos/carpetas para la radio personalizada debería usar el portal de documentos del escritorio, sin conceder acceso general a la carpeta Música. Depende del backend del portal y de que admita seleccionar carpetas. Si el portal no permite elegir una carpeta para la radio, se puede conceder acceso opcional de solo lectura a Música:

```bash
flatpak override --user --filesystem=xdg-music:ro com.glas.nfsu2desktop
```

Discord Rich Presence usa el socket IPC local de Discord. El sandbox predeterminado no permite acceder al socket de otra aplicación ni concede acceso general a D-Bus, por lo que Rich Presence podría no estar disponible en Flatpak. Esta limitación es intencional y evita ampliar permisos del host.

### Solución de problemas y limitaciones

- **Problemas de inicio o pantalla:** el lanzador Flatpak selecciona X11/XWayland automáticamente. Verificá que XWayland esté habilitado en el escritorio. No agregues `--no-sandbox`.
- **No se detecta el mando o volante:** el paquete ya permite acceso a dispositivos de entrada y a los metadatos de udev en solo lectura; reiniciá la aplicación y confirmá que el sistema detecte el dispositivo. La compatibilidad con volantes y Steam Input todavía requiere pruebas.
- **Aceleración gráfica:** el paquete solicita el dispositivo DRI genérico y no fija un fabricante de GPU. Los sistemas NVIDIA necesitan una extensión de controladores Flatpak compatible; los avisos de Mesa/Vulkan no necesariamente indican un fallo si el renderizado funciona.
- **Estabilidad de WebGPU en NVIDIA:** se investiga una pérdida intermitente del dispositivo GPU; también se informó que el juego funcionó de forma estable después de reinstalar. Se sigue una [posible incidencia de la pila gráfica Linux/Chromium](https://forums.developer.nvidia.com/t/595-91-07-vkcreatesemaphore-vkgetsemaphorefdkhr-fail-with-vk-error-initialization-failed-in-chromes-sandboxed-gpu-process-webgpu/385466), pero no es un defecto confirmado de Flatpak. Continúan las pruebas prolongadas; no se recomienda aplicar soluciones gráficas especulativas.
- **Radio personalizada:** el comportamiento del portal depende del escritorio. El permiso de solo lectura a Música indicado arriba es una alternativa más limitada que permitir acceso a todo el directorio personal.
- **Discord Rich Presence:** puede no conectarse porque el socket IPC de Discord queda fuera del sandbox.
- **Juego:** los controles de teclado, mando y volante, audio, pantalla completa, multijugador, persistencia de partidas y caché deben probarse en el sistema de destino. Los avisos no fatales de D-Bus, GTK, Mesa GBM o Vulkan no demuestran por sí solos un problema funcional.
- **Distribución:** la compilación solo es para x86_64 y genera un paquete local. No se afirma disponibilidad en Flathub.

Para desinstalar la aplicación y conservar los datos:

```bash
flatpak uninstall --user com.glas.nfsu2desktop
```

Para desinstalarla y borrar también partidas y caché:

```bash
flatpak uninstall --user --delete-data com.glas.nfsu2desktop
```

## Apoyo y donaciones

Si el cliente te resulta útil y querés colaborar con el desarrollo y mantenimiento del proyecto, podés invitar un café. ¡Cualquier ayuda es más que bienvenida!

<p align="center">
  <a href="https://ko-fi.com/lenabot">
    <img src="https://img.shields.io/badge/Ko--fi-Apoyar%20en%20Ko--fi-F16061?style=for-the-badge&logo=ko-fi&logoColor=white" alt="Apoyar en Ko-fi">
  </a>
</p>

Podés donar directamente en [**ko-fi.com/lenabot**](https://ko-fi.com/lenabot). Mirá [SPONSORS.md](SPONSORS.md) para más información y formas de colaborar.

## Aviso legal

Este proyecto es un **cliente de escritorio no oficial** desarrollado por la comunidad para [nfsu2.xyz](https://nfsu2.xyz/). Es un proyecto independiente y **no está afiliado, mantenido, autorizado ni respaldado** por los creadores u operadores de [nfsu2.xyz](https://nfsu2.xyz/) ni por Electronic Arts. *Need for Speed* y *Need for Speed: Underground 2* son marcas registradas de Electronic Arts Inc. Este repositorio no aloja ni distribuye archivos protegidos por derechos de autor o copias del juego original.

