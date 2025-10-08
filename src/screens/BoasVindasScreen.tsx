import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../styles/theme';
import { limparUsuario } from '../storage/userStorage';

export default function BoasVindasScreen({ route, navigation }: any) {
  const { nome } = route.params;

  async function handleLogout() {
    await limparUsuario();
    navigation.replace('Login');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo(a), {nome}!</Text>
      <Text style={styles.subtitle}>Você está logado na EcoInspect 🌿</Text>
      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.cinzaClaro, padding: 20 },
  title: { fontSize: 26, color: theme.colors.azul, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, color: theme.colors.texto, marginBottom: 30 },
  button: { backgroundColor: theme.colors.verde, padding: 14, borderRadius: 8, width: '60%' },
  buttonText: { color: theme.colors.branco, textAlign: 'center', fontWeight: 'bold' },
});
