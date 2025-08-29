import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import io from 'socket.io-client';
import { AuthStackParamList } from '../../navigation/AuthNavigator';
import { Notification, getNotifications, markAllNotificationsAsRead } from '../../api/axios';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>;

const NotificationScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [userId, setUserId] = useState<string | null>(null);

  // Charger l'userId et les notifications initiales
  useEffect(() => {
    const initialize = async () => {
      try {
        // Récupérer l'userId depuis AsyncStorage
        const storedUserId = await AsyncStorage.getItem('userId');
        if (!storedUserId) {
          Alert.alert('Erreur', 'Utilisateur non connecté.');
          navigation.navigate('Login');
          return;
        }
        setUserId(storedUserId);

        // Charger les notifications initiales
        const initialNotifications = await getNotifications(storedUserId);
        setNotifications(initialNotifications);

        // Configurer Socket.IO
        const socket = io('http://10.0.2.2:3000', {
          transports: ['websocket'],
        });

        // Écouter les nouvelles notifications
        socket.on(`notification:${storedUserId}`, (notification: Notification) => {
          setNotifications((prev) => [notification, ...prev]);
          Alert.alert('Nouvelle notification', `${notification.user} ${notification.action}`);
        });

        // Gérer les erreurs de connexion
        socket.on('connect_error', (error) => {
          console.error('Socket.IO connection error:', error);
          Alert.alert('Erreur', 'Impossible de se connecter au serveur de notifications.');
        });

        // Nettoyer la connexion lors du démontage
        return () => {
          socket.disconnect();
        };
      } catch (error) {
        console.error('Error initializing notifications:', error);
        Alert.alert('Erreur', 'Impossible de charger les notifications.');
      }
    };

    initialize();
  }, [navigation]);

  const clearNotifications = () => {
    setNotifications([]);
  };

  const markAllAsSeen = async () => {
    if (!userId) {
      Alert.alert('Erreur', 'Utilisateur non connecté.');
      return;
    }
    try {
      await markAllNotificationsAsRead(userId);
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch (error) {
      console.error('Error marking notifications as read:', error);
      Alert.alert('Erreur', 'Impossible de marquer les notifications comme lues.');
    }
  };

  const renderNotification = ({ item }: { item: Notification }) => (
    <View
      style={[
        styles.notificationCard,
        { backgroundColor: item.read ? '#fff' : '#eaffea' },
      ]}
    >
      {/* Simuler un avatar statique si nécessaire */}
      <FastImage source={
          item.avatar
            ? { uri: item.avatar }
            : require('../../assets/images/user.jpg')
        } style={styles.avatar} />
      <View style={{ flex: 1 }}>
        <Text>
          <Text style={styles.user}>{item.user} </Text>
          <Text>{item.action}</Text>
        </Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
      {!item.read && <View style={styles.dot} />}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      {notifications.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="notifications-outline" size={70} color="gray" />
          <Text style={styles.emptyTitle}>Vous êtes à jour !</Text>
          <Text style={styles.emptySubtitle}>
            Vos notifications apparaîtront ici.
          </Text>
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <View style={styles.tabBar}>
            <TouchableOpacity>
              <Text style={styles.tabSelected}>Today ({notifications.length})</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={styles.tab}>This week</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={styles.tab}>Earlier</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.actionsRow}>
            <TouchableOpacity onPress={clearNotifications}>
              <Text style={styles.clear}>✗ clear</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={markAllAsSeen}>
              <Text style={styles.marked}>✔ marked as seen</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={notifications}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderNotification}
            contentContainerStyle={{ paddingHorizontal: 15 }}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#00c443',
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    backgroundColor: '#eee',
  },
  tab: {
    color: '#444',
  },
  tabSelected: {
    fontWeight: 'bold',
    color: '#00c443',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  clear: {
    color: 'red',
  },
  marked: {
    color: 'green',
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 15,
    marginVertical: 5,
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    marginRight: 10,
  },
  user: {
    fontWeight: 'bold',
  },
  time: {
    fontSize: 12,
    color: '#888',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#00f',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginTop: 10,
  },
  emptySubtitle: {
    color: 'gray',
    marginTop: 4,
  },
});

export default NotificationScreen;