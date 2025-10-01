import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button, Alert } from 'react-native';
import { useRouter } from 'expo-router';


export default function CadastroPage() {

  const router = useRouter();
  const [nome, setNome] = useState('');

  const handleCadastrar = () => {
    if (!nome) {
      Alert.alert('Atenção', 'Por favor, digite um nome.');
      return;
    }


    router.push({
      pathname: '/user',
      params: { nomeDoUsuario: nome },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Digite seu nome:</Text>
      <TextInput
        style={styles.input}
        placeholder="Seu nome aqui"
        value={nome}
        onChangeText={setNome}
      />
      <Button title="Cadastrar e Ir para Perfil" onPress={handleCadastrar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
});

