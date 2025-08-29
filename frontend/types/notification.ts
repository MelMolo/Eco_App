export type Notification = {
  id: string;
  user: string;
  action: string;
  time: string;
  avatar?: string; // URL de l'avatar (optionnel)
  read: boolean;
};
