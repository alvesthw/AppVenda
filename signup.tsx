// app/signup.tsx
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { useState, useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import { useRouter } from 'expo-router';

export default function SignUpScreen() {
  const { setUserLoggedIn } = useContext(AuthContext);
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = () => {
    // Aqui você faria a lógica real de cadastro (API, Firebase, etc.)
    // Por enquanto, vamos assumir que o cadastro deu certo
    setUserLoggedIn(true);
    router.replace('/'); // Redireciona para as abas
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nome"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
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
      <Button title="Cadastrar" onPress={handleSignUp} />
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
