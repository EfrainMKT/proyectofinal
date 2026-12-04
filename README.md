# CorreTJ

Calendario de carreras y grupos de running de Tijuana. Es una app móvil hecha con **React Native + Expo + TypeScript**.

> Repositorio privado del curso de Desarrollo de Aplicaciones Móviles. Autor: Efraín Reyna Ávila.
> Este repositorio se actualiza conforme avanzan las sesiones de clase.

## Cómo correr el proyecto

```bash
npm install          # instala dependencias (node_modules no se sube a GitHub)
cp .env.example .env # crea tu archivo de variables locales (en Windows: copy .env.example .env)
npx expo start       # abre Expo; escanea el QR con Expo Go en el teléfono
```

## Estructura de carpetas

```
.
├── App.tsx              # Punto de entrada: solo monta la pantalla principal
├── index.ts             # Registra App como componente raíz (generado por Expo)
├── app.json             # Configuración de Expo (nombre, íconos, splash…)
├── app.config.ts        # Ajustes de app.json con comentarios (JSON no admite comentarios)
├── assets/              # Ícono, splash e imágenes estáticas
├── .env.example         # Variables de entorno necesarias (el .env real no se sube)
└── src/
    ├── components/      # Piezas visuales reutilizables (encabezados, tarjetas, chips)
    ├── screens/         # Una pantalla completa por archivo (según el diseño de interfaces)
    ├── navigation/      # Cómo se pasa de una pantalla a otra (pestañas y pila)
    ├── services/        # Llamadas al backend centralizadas
    ├── theme/           # Colores, tipografía y espacios del diseño
    └── types/           # Tipos de TypeScript que reflejan la base de datos
```

### Por qué esta organización

- **Todo el código propio vive en `src/`.** Así la raíz solo tiene la configuración de Expo y se distingue qué escribimos nosotros y qué generó la herramienta.
- **`screens` y `components` van separados.** Una pantalla decide qué datos mostrar; un componente solo sabe dibujarse. Así se reutiliza la misma tarjeta en varias pantallas.
- **`services` aísla la API.** Si cambia la URL del servidor o el manejo de errores, se edita un solo archivo.
- **`theme` guarda la guía de estilo.** Todas las pantallas usan la misma paleta del diseño (naranja para carreras, verde para grupos).
- **`types` refleja el modelo entidad-relación.** TypeScript avisa si una pantalla usa un campo que no existe en la base de datos.

## Qué no se sube al repositorio (`.gitignore`)

- `node_modules/`: se reinstala con `npm install`.
- `.expo/`: caché local de Expo.
- `.env`: variables locales que pueden ser privadas.
- Builds y archivos del sistema operativo.

## Convención de commits

Se usa [Conventional Commits](https://www.conventionalcommits.org/es/):

- `feat:` agrega una funcionalidad.
- `fix:` corrige un error.
- `chore:` mantenimiento o configuración.
- `docs:` cambios en la documentación.
