// src/screens/AdminDashboard.tsx
import React, { useEffect, useState, useCallback } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import api, {
  User,
  getCollectesEffectuees,
  getCollectesEnAttente,
  getDechetsRecus,
  getDechetsNonRecycles,
  getUsers,
} from "../../api/axios";
import { AuthStackParamList } from '../../navigation/AuthNavigator';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>;

const AdminDashboard = () => {
  const navigation = useNavigation<NavigationProp>();
  const isFocused = useIsFocused();

  const [stats, setStats] = useState({
    collectesEffectuees: 0,
    collectesEnAttente: 0,
    dechetsRecus: 0,
    dechetsNonRecycles: 0,
  });

  const [users, setUsers] = useState<User[]>([]);

  // Fonction pour récupérer toutes les données
  const fetchData = useCallback(async () => {
    try {
      const [
        effectuees,
        attente,
        recus,
        nonRecycles,
        utilisateurs
      ] = await Promise.all([
        getCollectesEffectuees().catch(() => 0),
        getCollectesEnAttente().catch(() => 0),
        getDechetsRecus().catch(() => 0),
        getDechetsNonRecycles().catch(() => 0),
        getUsers().catch(() => []),
      ]);

      setStats({
        collectesEffectuees: effectuees,
        collectesEnAttente: attente,
        dechetsRecus: recus,
        dechetsNonRecycles: nonRecycles,
      });

      setUsers(utilisateurs);

    } catch (error) {
      console.error("Erreur chargement données :", error);
    }
  }, []);

  // Récupération à l'ouverture de l'écran et à chaque focus
  useEffect(() => {
    if (isFocused) {
      fetchData();
    }
  }, [isFocused, fetchData]);

  const handleDeleteUser = (userId: number) => {
    Alert.alert(
      "Confirmation",
      "Voulez-vous vraiment supprimer cet utilisateur ?",
      [
        { text: "Annuler", style: "cancel" },
        { text: "Supprimer", style: "destructive", onPress: async () => {
          try {
            await api.delete(`/utilisateurs/${userId}`);
            setUsers(prev => prev.filter(u => u.id_utilisateur !== userId));
          } catch (error) {
            console.error("Erreur suppression :", error);
            Alert.alert("Erreur", "Impossible de supprimer cet utilisateur.");
          }
        }}
      ]
    );
  };

  const handleEditUser = (user: User) => {
    navigation.navigate('UpdateUser', { user });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Dashboard</Text>
        <View style={styles.profileIcon}>
          <Icon name="account" size={24} color="black" />
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.card}>
          <Text style={styles.statNumber}>{stats.collectesEffectuees}</Text>
          <Text style={styles.statLabel}>Collectes effectuées</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.statNumber}>{stats.collectesEnAttente}</Text>
          <Text style={styles.statLabel}>Collectes en attente</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.statNumber}>{stats.dechetsRecus}</Text>
          <Text style={styles.statLabel}>Déchets reçus</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.statNumber}>{stats.dechetsNonRecycles}</Text>
          <Text style={styles.statLabel}>Déchets non-recyclés</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.createButton}
        onPress={() => navigation.navigate('CreateUser')}
      >
        <Icon name="account-plus" size={20} color="white" />
        <Text style={styles.createButtonText}>Créer un utilisateur</Text>
      </TouchableOpacity>

      <Text style={styles.subtitle}>Users List</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id_utilisateur.toString()}
        renderItem={({ item }) => (
          <View style={styles.userRow}>
            <View style={styles.userIcon}>
              <Icon name="account" size={30} color="black" />
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{item.fullName}</Text>
              <Text style={styles.userDate}>
                Créé le {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "N/A"}
              </Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => handleEditUser(item)}>
                <Icon name="account-edit" size={24} color="blue" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDeleteUser(item.id_utilisateur)}>
                <Icon name="account-remove" size={24} color="red" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default AdminDashboard;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "white" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", margin: 10 },
  title: { fontSize: 18, fontWeight: "bold" },
  profileIcon: { backgroundColor: "#E5E5E5", borderRadius: 20, padding: 8 },
  statsContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginVertical: 20 },
  card: { width: "48%", backgroundColor: "green", borderRadius: 10, padding: 20, marginBottom: 15, alignItems: "center" },
  statNumber: { fontSize: 22, fontWeight: "bold", color: "white" },
  statLabel: { fontSize: 14, color: "white", textAlign: "center" },
  subtitle: { fontSize: 16, fontWeight: "bold", marginBottom: 10 },
  userRow: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
  userIcon: { backgroundColor: "#E5E5E5", borderRadius: 20, padding: 10 },
  userInfo: { flex: 1, marginLeft: 10 },
  userName: { fontSize: 16, fontWeight: "bold" },
  userDate: { fontSize: 12, color: "gray" },
  actions: { flexDirection: "row", gap: 10 },
  createButton: { flexDirection: "row", alignItems: "center", backgroundColor: "#007BFF", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10, alignSelf: "flex-start", marginBottom: 15, shadowColor: "#000", shadowOpacity: 0.2, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 3 },
  createButtonText: { color: "white", fontSize: 16, fontWeight: "600", marginLeft: 8 },
});
