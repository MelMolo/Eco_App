export interface ProfileData {
  userId: string;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  avatar?: string; // URL de la photo de profil
  language: string;
  notificationsEnabled: boolean;
}