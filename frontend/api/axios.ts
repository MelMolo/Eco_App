import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const api = axios.create({
  baseURL: 'http://10.248.153.147:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface RegisterData {
  nom: string;
  email: string;
  password: string;
  phone: string;
  adresse?: string;
}

export interface CreateUserData {
  fullName: string;
  email: string;
  password: string;
  phone: string;
  address?: string;
  userType: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface LoginDataEntreprise {
  email: string;
  password: string;
}

export interface LoginDataDeus {
  phone: string;
  password: string;

}

export interface LoginCodeRequest {
  email: string;
}

export interface VerifyLoginCode {
  email: string;
  code: string;
}

// Interface pour les données de notification
export interface Notification {
  id: number;
  userId: string;
  user: string; // Nom de l'utilisateur
  action: string; // Action de la notification
  time: string; // Timestamp formaté
  read: boolean; // Statut de lecture
  avatar?: string; // URL de l'avatar (optionnel)
}

// Interface pour la requête de création de notification
export interface CreateNotification {
  userId: string;
  message: string;
}

// Interface pour les données de profil
export interface ProfileData {
  userId: string;
  fullName: string;
  phone: string;
  email: string;
  avatar?: string;
  address: string;
  language: string;
  notificationsEnabled: boolean;
}

// Interface pour la mise à jour du mot de passe
export interface ChangePasswordData {
  oldPassword: string;
  newPassword: string;
}

export interface Collecte {
  id_collecte: number;
  id_declaration: number;
  id_gestionnaire_entreprise: string;
  id_collecteur: string;
  date_collecte: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Dechet {
  id_dechet: number;
  nom: string;
  type: string;
  recyclable: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface User {
  id_utilisateur: number;         // UUID
  fullName: string;
  email: string;
  phone: string;
  password?: string;              // facultatif lors de l'update
  userType: 'gestionnaire' | 'collecteur' | 'entreprise' | 'responsable' | 'recycleur';
  address?: string;               // optionnel
  createdAt?: string;
  updatedAt?: string;
}

// Pour la requête de mise à jour, tous les champs sauf l'ID peuvent être optionnels
export interface UpdateUserData {
  fullName?: string;
  email?: string;
  phone?: string;
  password?: string;
  userType?: 'gestionnaire' | 'collecteur' | 'entreprise' | 'responsable' | 'recycleur';
  address?: string;
}

// ✅ Définir un nouveau mot de passe
export const setPassword = async (token: string, email: string, password: string) => {
  return axios.post(`/utilisateurs/set-password`, {
    token,
    email,
    password,
  });
};

// Mettre à jour un utilisateur (update)
export const updateUser = async (userId: string, data: UpdateUserData) => {
  try {
    const response = await api.put(`/utilisateurs/${userId}`, data); // Endpoint update
    return response.data;
  } catch (error) {
    console.error("Erreur lors de la mise à jour de l'utilisateur :", error);
    throw error;
  }
};


export const registerUser = async (data: RegisterData): Promise<any> => {
  const response = await api.post('/entreprises/signup', data); // Endpoint d'inscription
  return response.data;
};

export const createUser = async (data: CreateUserData): Promise<any> => {
  const response = await api.post('/utilisateurs', data); // Endpoint d'inscription
  return response.data;
};

// Collectes
export const getCollectesEffectuees = async (): Promise<number> => {
  const res = await api.get<{ count: number }>("/collectes/effectuees");
  return res.data.count;
};

export const getCollectesEnAttente = async (): Promise<number> => {
  const res = await api.get<{ count: number }>("/collectes/attente");
  return res.data.count;
};

// Déchets
export const getDechetsRecus = async (): Promise<number> => {
  const res = await api.get<{ count: number }>("/dechets/recus");
  return res.data.count;
};

export const getDechetsNonRecycles = async (): Promise<number> => {
  const res = await api.get<{ count: number }>("/dechets/non-recycles");
  return res.data.count;
};

// Utilisateurs
export const getUsers = async (): Promise<User[]> => {
  const res = await api.get<User[]>("/utilisateurs");
  return res.data;
};

// Exemple pour récupérer les collectes complètes
export const getAllCollectes = async (): Promise<Collecte[]> => {
  const res = await api.get<Collecte[]>("/collectes");
  return res.data;
};

// Exemple pour récupérer tous les déchets
export const getAllDechets = async (): Promise<Dechet[]> => {
  const res = await api.get<Dechet[]>("/dechets");
  return res.data;
};

export const loginUser = async (data: LoginData): Promise<any> => {
  const response = await api.post('/utilisateurs/login', data); // Endpoint de connexion via email
  return response.data;
};

export const loginEntreprise = async (data: LoginDataEntreprise): Promise<any> => {
  const response = await api.post('/entreprises/login', data); // Endpoint de connexion via email
  return response.data;
};

export const loginUserDeus = async (data: LoginDataDeus): Promise<any> => {
  const response = await api.post('/users/loginDeus', data); // Endpoint de connexion via numéro de téléphone
  return response.data;
};

export const requestLoginCode = async (data: LoginCodeRequest): Promise<any> => {
  const response = await api.post('/login/code/request', data);
  return response.data;
};

export const verifyLoginCode = async (data: VerifyLoginCode): Promise<any> => {
  const response = await api.post('/login/code/verify', data);
  return response.data;
};

// Envoyer une notification
export const createNotification = async (data: CreateNotification) => {
  const response = await api.post('/notifications', data);
  return response.data;
};

// Récupérer les notifications d'un utilisateur
export const getNotifications = async (userId: string) => {
  const response = await api.get(`/notifications/${userId}`);
  return response.data;
};

// Marquer toutes les notifications comme lues
export const markAllNotificationsAsRead = async (userId: string) => {
  const response = await api.put(`/notifications/${userId}/mark-read`);
  return response.data;
};

// Récupérer le profil
export const getProfile = async (userId: string) => {
  const response = await api.get(`/users/${userId}`);
  return response.data;
};

// Mettre à jour le profil
export const updateProfile = async (userId: string, data: FormData) => {
  const response = await api.put(`/users/${userId}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

// Changer le mot de passe
export const changePassword = async (userId: string, data: ChangePasswordData) => {
  try {
    const response = await api.put(`/users/${userId}/password`, data);
    return response.data;
  } catch (error) {
    console.error("Erreur changement mot de passe :", error);
    throw error;
  }
};

export default api;