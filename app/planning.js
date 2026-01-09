import React, { useState } from 'react';
import { View, Text, Button, Alert, TextInput, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function PlanningScreen() {
  const params = useLocalSearchParams();
  const [sport, setSport] = useState('football');
  const [date, setDate] = useState('');
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherAdvice, setWeatherAdvice] = useState('');

  const checkWeather = async () => {
    if (!date) {
      Alert.alert('Erreur', 'Veuillez entrer une date (ex: 2024-12-25)');
      return;
    }

    setWeatherLoading(true);
    setWeatherAdvice('');

    // Casablanca coordinates
    const latitude = 33.5731;
    const longitude = -7.5898;

    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=precipitation_sum&timezone=auto&start_date=${date}&end_date=${date}`
      );
      
      const data = await response.json();
      
      if (data.daily && data.daily.precipitation_sum) {
        const precipitation = data.daily.precipitation_sum[0];
        
        if (precipitation > 0) {
          setWeatherAdvice('Il est conseillé de jouer au Basket (sport en salle) car il pleut.');
        } else {
          setWeatherAdvice('Vous pouvez planifier un match de Football (temps sec).');
        }
      } else {
        setWeatherAdvice('Données météo non disponibles.');
      }
    } catch (error) {
      Alert.alert('Erreur', 'Problème de connexion à l\'API météo');
    } finally {
      setWeatherLoading(false);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Bonjour {params.userName || 'Utilisateur'}!</Text>
      
      <Text>Choisissez votre sport :</Text>
      <Button title="Football" onPress={() => setSport('football')} />
      <Button title="Basketball" onPress={() => setSport('basketball')} />
      <Text>Sport choisi : {sport}</Text>
      
      <Text>Date de l'activité (YYYY-MM-DD) :</Text>
      <TextInput
        placeholder="2024-12-25"
        value={date}
        onChangeText={setDate}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      
      <Button title="Vérifier la météo" onPress={checkWeather} />
      
      {weatherLoading && <ActivityIndicator />}
      
      {weatherAdvice ? (
        <View>
          <Text>Conseil météo :</Text>
          <Text>{weatherAdvice}</Text>
        </View>
      ) : null}
    </View>
  );
}