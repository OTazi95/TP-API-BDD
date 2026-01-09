// src/database/database.js
import AsyncStorage from '@react-native-async-storage/async-storage';

// Clé pour stocker les utilisateurs
const USERS_KEY = 'users';

// Initialiser la base de données
export const initDB = async () => {
  try {
    const users = await AsyncStorage.getItem(USERS_KEY);
    if (users === null) {
      // Si aucun utilisateur n'existe, initialiser avec un tableau vide
      await AsyncStorage.setItem(USERS_KEY, JSON.stringify([]));
    }
  } catch (error) {
    console.error('Erreur initialisation DB:', error);
  }
};

// Enregistrer un nouvel utilisateur
export const registerUser = async (name, email, password) => {
  try {
    // Récupérer les utilisateurs existants
    const usersString = await AsyncStorage.getItem(USERS_KEY);
    const users = usersString ? JSON.parse(usersString) : [];
    
    // Vérifier si l'email existe déjà
    const emailExists = users.some(user => user.email === email);
    if (emailExists) {
      return { 
        success: false, 
        error: 'Un compte avec cet email existe déjà' 
      };
    }
    
    // Créer un nouvel utilisateur
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // ⚠️ En production, hash le mot de passe !
      createdAt: new Date().toISOString()
    };
    
    // Ajouter l'utilisateur
    users.push(newUser);
    
    // Sauvegarder
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    return { success: true, user: newUser };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Connecter un utilisateur
export const loginUser = async (email, password) => {
  try {
    const usersString = await AsyncStorage.getItem(USERS_KEY);
    const users = usersString ? JSON.parse(usersString) : [];
    
    // Trouver l'utilisateur
    const user = users.find(user => 
      user.email === email && user.password === password
    );
    
    return user || null;
  } catch (error) {
    console.error('Erreur login:', error);
    return null;
  }
};

// Récupérer tous les utilisateurs (pour debug)
export const getAllUsers = async () => {
  try {
    const usersString = await AsyncStorage.getItem(USERS_KEY);
    return usersString ? JSON.parse(usersString) : [];
  } catch (error) {
    console.error('Erreur get users:', error);
    return [];
  }
};

// Supprimer tous les utilisateurs (pour tests)
export const clearUsers = async () => {
  try {
    await AsyncStorage.removeItem(USERS_KEY);
    return true;
  } catch (error) {
    console.error('Erreur clear users:', error);
    return false;
  }
};