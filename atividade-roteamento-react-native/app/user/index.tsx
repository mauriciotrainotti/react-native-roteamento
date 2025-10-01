import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { Link, useLocalSearchParams } from 'expo-router';

export default function UserProfilePage() {
  const params = useLocalSearchParams();
  // ATUALIZAÇÃO AQUI: Agora ele pega o nome do parâmetro, seja vindo
  // do cadastro ou da tela de edição.
  const nome = params.nomeDoUsuario || 'Visitante';

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>Olá, {nome}!</Text>

      {/* ATUALIZAÇÃO AQUI: Estamos passando o nome ATUAL para a tela de edição */}
      {/* para que ela saiba o que editar. */}
      <Link 
        href={{
          pathname: "/user/editar",
          params: { nomeAtual: nome }
        }} 
        asChild
      >
        <Button title="Editar Perfil" />
      </Link>
      
      <View style={styles.separator} />

      <Link href="/user/apagar" asChild>
        <Button title="Apagar Conta" color="red" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  separator: {
    marginVertical: 10,
  }
});

