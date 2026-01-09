import { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { initDB, loginUser } from '../database/database';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    await initDB();
    const user = await loginUser(email, password);

    if (user) {
      Alert.alert('Succès', 'Connexion réussie');
      navigation.navigate('Planning', { userName: user.name });
    } else {
      Alert.alert('Erreur', 'Email ou mot de passe incorrect');
    }
  };

  return (
    <View>
      <Text>Connexion</Text>
      
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      
      <TextInput
        placeholder="Mot de passe"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      
      <Button title="Se connecter" onPress={handleLogin} />
      <Button title="Pas de compte ? S'inscrire" onPress={() => navigation.navigate('Register')} />
    </View>
  );
}