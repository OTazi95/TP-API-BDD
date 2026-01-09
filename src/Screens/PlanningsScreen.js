import React, { useState } from 'react';
import { View, Text, Button, Alert, Picker, ActivityIndicator } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function PlanningScreen({ route }) {
  const [sport, setSport] = useState('football');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherAdvice, setWeatherAdvice] = useState('');

  const checkWeather = async () => {
    if (!date) {
      Alert.alert('Erreur', 'Veuillez sélectionner une date');
      return;
    }

    setWeatherLoading(true);
    setWeatherAdvice('');

    const formattedDate = date.toISOString().split('T')[0];
    const latitude = 33.5731;
    const longitude = -7.5898;

    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=precipitation_sum&timezone=auto&start_date=${formattedDate}&end_date=${formattedDate}`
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
        setWeatherAdvice('Impossible de récupérer les données météo.');
      }
    } catch (error) {
      Alert.alert('Erreur', 'Problème de connexion à l\'API météo');
    } finally {
      setWeatherLoading(false);
    }
  };

  return (
    <View>
      <Text>Bonjour {route.params?.userName || 'Utilisateur'}!</Text>
      
      <Text>Choisissez votre sport :</Text>
      <Picker
        selectedValue={sport}
        onValueChange={(itemValue) => setSport(itemValue)}
      >
        <Picker.Item label="Football" value="football" />
        <Picker.Item label="Basketball" value="basketball" />
      </Picker>
      
      <Text>Date de l'activité :</Text>
      <Button
        title={`Choisir une date: ${date.toLocaleDateString()}`}
        onPress={() => setShowDatePicker(true)}
      />
      
      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setDate(selectedDate);
          }}
        />
      )}
      
      <Button title="Vérifier la météo" onPress={checkWeather} />
      
      {weatherLoading && <ActivityIndicator />}
      
      {weatherAdvice ? (
        <View>
          <Text>Conseil météo :</Text>
          <Text>{weatherAdvice}</Text>
          <Text>Sport choisi : {sport === 'football' ? 'Football' : 'Basketball'}</Text>
        </View>
      ) : null}
    </View>
  );
}