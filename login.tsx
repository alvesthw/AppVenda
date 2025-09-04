// app/login.tsx
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { useContext, useState } from 'react';
import { AuthContext } from './context/AuthContext';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const { setUserLoggedIn } = useContext(AuthContext);
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Aqui você faria autenticação real (API, Firebase, etc.)
    // Por enquanto, vamos assumir que o login deu certo
    setUserLoggedIn(true);
    router.replace('/'); // Redireciona para as abas
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />
      <Button title="Entrar" onPress={handleLogin} />
      <Button title="Criar conta" onPress={() => router.push('/signup')} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  input: {
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 4,
  },
});
