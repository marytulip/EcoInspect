import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { theme } from '../styles/theme';
import { salvarUsuario } from '../storage/userStorage';

export default function CadastroScreen({ navigation }: any) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  async function handleCadastro() {
    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos.');
      return;
    }
    await salvarUsuario({ nome, email, senha });
    Alert.alert('Sucesso', 'Cadastro realizado!');
    navigation.replace('Login');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Criar Conta</Text>
      <TextInput placeholder="Nome" style={styles.input} value={nome} onChangeText={setNome} />
      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} />
      <TextInput placeholder="Senha" style={styles.input} secureTextEntry value={senha} onChangeText={setSenha} />
      <TouchableOpacity style={styles.button} onPress={handleCadastro}>
        <Text style={styles.buttonText}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: theme.colors.cinzaClaro },
  title: { fontSize: 26, fontWeight: 'bold', color: theme.colors.azul, textAlign: 'center', marginBottom: 30 },
  input: { backgroundColor: theme.colors.branco, borderRadius: 8, padding: 12, marginBottom: 12 },
  button: { backgroundColor: theme.colors.verde, padding: 14, borderRadius: 8 },
  buttonText: { color: theme.colors.branco, fontWeight: 'bold', textAlign: 'center' },
});
