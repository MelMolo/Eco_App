import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import MapView, { Marker } from 'react-native-maps';
import axios from 'axios';
import { AuthStackParamList } from '../navigation/AuthNavigator';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>;

type PointDepot = {
  id_point_depot: number;
  nom: string;
  adresse: string;
  capacite_max: number;
  latitude?: number;   // si tu ajoutes les coords en DB
  longitude?: number;
};

const HomeMiddleSection = () => {
  const navigation = useNavigation<NavigationProp>();
  const [pointsDepot, setPointsDepot] = useState<PointDepot[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://10.0.2.2:3000/api/points-depot") // 🔥 URL backend
      .then(res => {
        setPointsDepot(res.data);
      })
      .catch(err => {
        console.error("Erreur API points de dépôt:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  const renderPointCard = (item: PointDepot) => (
    <View key={item.id_point_depot} style={styles.card}>
      {item.latitude && item.longitude ? (
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: item.latitude,
            longitude: item.longitude,
            latitudeDelta: 0.005,
            longitudeDelta: 0.005
          }}
          scrollEnabled={false}
          zoomEnabled={false}
        >
          <Marker coordinate={{ latitude: item.latitude, longitude: item.longitude }} />
        </MapView>
      ) : (
        <View style={[styles.map, { justifyContent: "center", alignItems: "center" }]}>
          <Text style={{ color: "#666" }}>📍 Pas de localisation</Text>
        </View>
      )}
      <View style={styles.cardContent}>
        <Text style={styles.pointName}>{item.nom}</Text>
        <Text style={styles.pointDetails}>Capacité max : {item.capacite_max}</Text>
        <Text style={styles.pointDistance}>{item.adresse}</Text>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      {/* Profile + Wallet */}
      <View style={styles.profileWalletContainer}>
        <View style={styles.profileBox}>
          <Text style={styles.profileTitle}>Profile Overview</Text>
          <TouchableOpacity onPress={() => navigation.navigate('ApprenezRecyclez')}>
            <Text style={styles.learnLink}>Apprenez à recycler</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.declareButton}
          onPress={() => navigation.navigate('Dechets')} >
            <Text style={styles.declareButtonText}>Déposer Déchets</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.walletBox}>
          <Text style={styles.walletValue}>Wallet{"\n"}<Text style={styles.walletAmount}>45 FCFA</Text></Text>
          <Text style={styles.points}>Points{"\n"}<Text style={styles.pointsAmount}>250</Text></Text>
        </View>
      </View>

      {/* Section collecte */}
      <View style={styles.collectPointsHeader}>
        <Text style={styles.collectPointsTitle}>Points de Collecte</Text>
        <TouchableOpacity><Text style={styles.showAll}>Tout voir</Text></TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#00c443" style={{ marginTop: 20 }} />
      ) : (
        pointsDepot.map((item) => renderPointCard(item))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 15 },
  scrollContent: { paddingBottom: 40 },
  profileWalletContainer: {
    flexDirection: 'row',
    backgroundColor: '#000',
    borderRadius: 15,
    overflow: 'hidden',
    marginTop: 20,
    marginBottom: 20,
    elevation: 4
  },
  profileBox: { flex: 1, padding: 15, justifyContent: 'center' },
  profileTitle: { color: '#fff', fontWeight: 'bold', fontSize: 16, marginBottom: 5 },
  learnLink: { color: '#4da6ff', textDecorationLine: 'underline', marginBottom: 10, fontSize: 13 },
  declareButton: { backgroundColor: '#f3c93e', paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  declareButtonText: { fontWeight: 'bold', color: '#000' },
  walletBox: { backgroundColor: '#1a1a1a', padding: 15, justifyContent: 'center', alignItems: 'center', minWidth: 100 },
  walletValue: { color: '#fff', fontWeight: '600', marginBottom: 10, textAlign: 'center' },
  walletAmount: { fontSize: 14, color: '#f3c93e' },
  points: { color: '#fff', fontWeight: '600', textAlign: 'center' },
  pointsAmount: { fontSize: 14, color: '#4da6ff' },
  collectPointsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  collectPointsTitle: { fontWeight: 'bold', fontSize: 16 },
  showAll: { color: '#00c443', fontWeight: '600' },
  card: { backgroundColor: '#eaf5ea', borderRadius: 15, overflow: 'hidden', marginVertical: 8, elevation: 2 },
  map: { height: 120, width: '100%' },
  cardContent: { padding: 12 },
  pointName: { fontWeight: 'bold', fontSize: 16, marginBottom: 4 },
  pointDetails: { color: 'green', marginBottom: 6, fontSize: 13 },
  pointDistance: { color: '#666', fontSize: 12 }
});

export default HomeMiddleSection;
