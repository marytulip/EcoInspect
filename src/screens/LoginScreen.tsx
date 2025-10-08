import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { theme } from '../styles/theme';
import { obterUsuario } from '../storage/userStorage';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  async function handleLogin() {
    const usuario = await obterUsuario();
    if (usuario && usuario.email === email && usuario.senha === senha) {
      navigation.replace('BoasVindas', { nome: usuario.nome });
    } else {
      Alert.alert('Erro', 'Usuário ou senha inválidos.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>EcoInspect</Text>
      <TextInput 
        placeholder="Email" 
        style={styles.input} 
        value={email} 
        onChangeText={setEmail} 
      />
      <TextInput 
        placeholder="Senha" 
        style={styles.input} 
        secureTextEntry 
        value={senha} 
        onChangeText={setSenha} 
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
        <Text style={styles.link}>Criar conta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: theme.colors.cinzaClaro },
  title: { fontSize: 28, fontWeight: 'bold', color: theme.colors.azul, textAlign: 'center', marginBottom: 40 },
  input: { backgroundColor: theme.colors.branco, borderRadius: 8, padding: 12, marginBottom: 12 },
  button: { backgroundColor: theme.colors.verde, padding: 14, borderRadius: 8 },
  buttonText: { color: theme.colors.branco, fontWeight: 'bold', textAlign: 'center' },
  link: { color: theme.colors.azul, textAlign: 'center', marginTop: 16 },
});
