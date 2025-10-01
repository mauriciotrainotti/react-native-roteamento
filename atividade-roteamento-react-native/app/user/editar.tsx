import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, TextInput, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function EditProfilePage() {
  const router = useRouter();
  // Pega o parâmetro "nomeAtual" que foi enviado da tela de perfil.
  const { nomeAtual } = useLocalSearchParams(); 

  // O estado inicial do input é o nome que recebemos.
  // Usamos `nomeAtual || ''` para garantir que seja uma string.
  const [novoNome, setNovoNome] = useState(nomeAtual || '');

  const handleSalvar = () => {
    if (!novoNome) {
        Alert.alert("Atenção", "O nome não pode ficar em branco.");
        return;
    }
    
    // Em vez de usar router.back(), usamos router.push() para a tela de perfil
    // enviando o `novoNome` como um parâmetro.
    // Isso atualiza o nome na tela de perfil.
    router.push({
        pathname: '/user',
        params: { nomeDoUsuario: novoNome }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Editar nome:</Text>
      <TextInput
        style={styles.input}
        value={novoNome as string} // O `as string` ajuda o TypeScript a entender o tipo
        onChangeText={setNovoNome}
        placeholder="Digite o novo nome"
      />
      <Button title="Salvar Alterações" onPress={handleSalvar} />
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

