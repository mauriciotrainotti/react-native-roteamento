import { Stack } from "expo-router";


export default function UserLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Perfil do Usuário' }} />
            <Stack.Screen name="editar" options={{ title: 'Editar Perfil' }} />


            <Stack.Screen 
                name="apagar" 
                options={{ 
                    title: 'Apagar Conta', 
                    presentation: 'transparentModal', 
                    headerShown: false, // Esconde o cabeçalho para parecer mais um modal
                }} 
            />
        </Stack>
    )
}

