/**
 * App.tsx — Punto de entrada visual de CorreTJ.
 *
 * Por qué este archivo es tan corto:
 * App.tsx solo "monta" la aplicación. Toda la lógica vive dentro de `src/`
 * (pantallas, componentes, navegación), así este archivo no crece cada vez que
 * agregamos una pantalla nueva y es fácil ver cómo arranca la app.
 *
 * Qué hace:
 *  1. Carga las fuentes Inter (assets/fonts) antes de dibujar cualquier texto.
 *     Mientras cargan, la pantalla de inicio (splash) sigue visible.
 *  2. Envuelve la app en SafeAreaProvider para respetar el notch y la barra inferior.
 *  3. Muestra el navegador (src/navigation/AppNavigator), que empieza en la
 *     pantalla de Carga (revisa si hay sesión guardada).
 *  4. Configura el sistema de notificaciones (src/notificaciones) una sola vez.
 */
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppNavigator from './src/navigation/AppNavigator';
import { configurarNotificaciones } from './src/notificaciones';
import { fonts } from './src/theme';

// Evita que el splash se oculte solo antes de que terminen de cargar las fuentes.
SplashScreen.preventAutoHideAsync();

// Se configura fuera del componente para que se haga una sola vez al abrir la app:
// mostrar notificaciones con la app abierta y crear los canales de Android.
configurarNotificaciones();

export default function App() {
  // El nombre de la izquierda es el que después se usa en `fontFamily`.
  const [fuentesCargadas, error] = useFonts({
    [fonts.regular]: require('./assets/fonts/Inter-Regular.otf'),
    [fonts.bold]: require('./assets/fonts/Inter-Bold.otf'),
  });

  useEffect(() => {
    if (fuentesCargadas || error) {
      SplashScreen.hideAsync();
    }
  }, [fuentesCargadas, error]);

  // Mientras cargan, no se dibuja nada (el splash sigue en pantalla).
  if (!fuentesCargadas && !error) {
    return null;
  }

  return (
    <SafeAreaProvider>
      {/* Barra de estado oscura porque el fondo de la app es claro (color "arena" del diseño). */}
      <StatusBar style="dark" />
      <AppNavigator />
    </SafeAreaProvider>
  );
}
