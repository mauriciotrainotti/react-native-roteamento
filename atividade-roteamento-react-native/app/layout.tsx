import { Stack } from 'expo-router';


export default function RootLayout() {
  return (

    <Stack>


      <Stack.Screen name="index" options={{ title: 'Página Inicial' }} />

      <Stack.Screen name="cadastro" options={{ title: 'Faça seu Cadastro' }} />


      <Stack.Screen name="(user)" options={{ headerShown: false }} />
    </Stack>
  );
}

