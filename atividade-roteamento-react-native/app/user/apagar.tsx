import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function DeleteAccountPage() {
  const router = useRouter();

  const handleApagar = () => {
    router.replace('/');
  };

  return (
    // ATUALIZAÇÃO AQUI: Este container externo cria o fundo escuro e transparente.
    <View style={styles.overlay}>
      {/* Este container interno é a caixa branca do modal no centro. */}
      <View style={styles.modalContainer}>
        <Text style={styles.title}>Tem certeza?</Text>
        <Text style={styles.message}>Esta ação não pode ser desfeita.</Text>
        <View style={styles.buttonContainer}>
          {/* Usamos `onPress={() => router.back()}` para fechar o modal */}
          <Button title="Cancelar" onPress={() => router.back()} />
          <View style={{width: 20}} />
          <Button title="Sim, apagar" color="red" onPress={handleApagar} />
        </View>
      </View>
    </View>
  );
}

// ATUALIZAÇÃO AQUI: Novos estilos para criar a aparência de modal.
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Fundo preto com 50% de opacidade
  },
  modalContainer: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    // Sombras para dar um efeito de elevação
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: 'gray',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  }
});

