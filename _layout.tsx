import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { View } from 'react-native';
import 'react-native-reanimated';

import { AuthProvider, AuthContext } from './context/AuthContext';
import { useContext } from 'react';

function InnerLayout() {
  const { userLoggedIn, loading } = useContext(AuthContext);

  if (loading) {
    return null; // ou uma splash screen simples
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {userLoggedIn ? (
        <>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="telas/criarTrufa" options={{ title: "Criar Trufa" }} />
        </>
      ) : (
        <Stack.Screen name="login" />
      )}
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <AuthProvider>
      <ThemeProvider value={DefaultTheme}>
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
          <InnerLayout />
        </View>
      </ThemeProvider>
    </AuthProvider>
  );
}
