import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { Link } from 'expo-router';



export default function HomePage() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo!</Text>


      <Link href="/cadastro" asChild>
        <Button title="Ir para Cadastro" />
      </Link>

      <View style={styles.separator} />

      <Link href="/user" asChild>
        <Button title="Ver Perfil Fixo" />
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: 'gray',
    marginBottom: 30,
  },
  separator: {
      marginVertical: 10,
  }
});

