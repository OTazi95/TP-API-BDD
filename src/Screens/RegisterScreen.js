import { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { initDB, registerUser } from '../database/database';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    await initDB();
    const result = await registerUser(name, email, password);

    if (result.success) {
      Alert.alert('Succès', 'Compte créé avec succès');
      navigation.navigate('Login');
    } else {
      Alert.alert('Erreur', result.error || 'Erreur lors de l\'inscription');
    }
  };

  return (
    <View>
      <Text>Inscription</Text>
      
      <TextInput
        placeholder="Nom"
        value={name}
        onChangeText={setName}
      />
      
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
      
      <Button title="S'inscrire" onPress={handleRegister} />
      <Button title="Déjà un compte ? Se connecter" onPress={() => navigation.navigate('Login')} />
    </View>
  );
}
