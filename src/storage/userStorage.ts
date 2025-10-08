import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_KEY = '@ecoinspect_user';

export async function salvarUsuario(usuario: any) {
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(usuario));
}

export async function obterUsuario() {
  const data = await AsyncStorage.getItem(USER_KEY);
  return data ? JSON.parse(data) : null;
}

export async function limparUsuario() {
  await AsyncStorage.removeItem(USER_KEY);
}
