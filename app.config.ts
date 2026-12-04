/**
 * app.config.ts — Configuración de Expo con comentarios.
 *
 * Por qué existe este archivo además de app.json:
 * app.json es JSON puro y NO admite comentarios. Expo permite agregar un
 * app.config.ts que recibe lo que hay en app.json (`config`) y lo puede
 * ajustar. Así dejamos la configuración documentada sin romper el JSON.
 *
 * Qué controla app.json (generado por create-expo-app):
 *  - name / slug ........ nombre visible de la app y su identificador en Expo.
 *  - version ............ versión de la app que verá el usuario.
 *  - orientation ........ "portrait": CorreTJ se diseñó solo en vertical.
 *  - icon / splash ...... imágenes de la carpeta `assets/` (ícono y pantalla de carga).
 *  - userInterfaceStyle . modo claro/oscuro del sistema.
 *  - ios / android / web  ajustes propios de cada plataforma.
 */
import { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  // Conservamos todo lo que trae app.json…
  ...config,
  // …y solo sobreescribimos el nombre con el que aparece la app en Expo Go y en el teléfono.
  name: 'CorreTJ',
  slug: 'corretj',
  // La app se diseñó para usarse en vertical (ver PDF de diseño de interfaces).
  orientation: 'portrait',
});
