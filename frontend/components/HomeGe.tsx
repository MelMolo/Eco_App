import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native'
import { AuthStackParamList } from '../navigation/AuthNavigator';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>

// Types basés sur les modèles Sequelize
interface Inventaire {
  id_inventaire: number;
  id_gestionnaire_entreprise: string; // UUID
  id_dechet: number;
  quantite: string; // DECIMAL converti en string pour affichage
  date_derniere_maj: string; // DATE
  createdAt?: string; // Timestamp de Sequelize
  updatedAt?: string; // Timestamp de Sequelize
}

interface PointDepot {
  id_point_depot: number;
  nom: string;
  adresse: string;
  capacite_max: number;
  latitude: string; // DECIMAL converti en string pour affichage
  longitude: string; // DECIMAL converti en string pour affichage
  createdAt?: string; // Timestamp de Sequelize
  updatedAt?: string; // Timestamp de Sequelize
}

// Combinaison des deux types pour la liste
type Item = Inventaire | PointDepot;

const InventoryDepotManagementScreen = () => {
  const navigation = useNavigation<NavigationProp>()
    
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Remplacez par vos URL backend
        const [inventairesResponse, pointsDepotResponse] = await Promise.all([
          axios.get('http://localhost:3000/api/inventaires'),
          axios.get('http://localhost:3000/api/points-depot'),
        ]);
        const formattedInventaires = inventairesResponse.data.map((inv: any) => ({
          ...inv,
          quantite: inv.quantite.toString(),
        }));
        const formattedPointsDepot = pointsDepotResponse.data.map((pd: any) => ({
          ...pd,
          latitude: pd.latitude.toString(),
          longitude: pd.longitude.toString(),
        }));
        setItems([...formattedInventaires, ...formattedPointsDepot]);
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const renderItem = ({ item }: { item: Item }) => {
    if ('id_inventaire' in item) {
      const inventaire = item as Inventaire;
      return (
        <View style={styles.item}>
          <Text style={styles.itemTitle}>Inventaire #{inventaire.id_inventaire}</Text>
          <Text style={styles.itemDetail}>Déchet: {inventaire.id_dechet}</Text>
          <Text style={styles.itemDetail}>Quantité: {inventaire.quantite} kg</Text>
          <Text style={styles.itemTime}>
            Dernière MAJ: {new Date(inventaire.date_derniere_maj).toLocaleDateString()}
          </Text>
        </View>
      );
    } else {
      const pointDepot = item as PointDepot;
      return (
        <View style={styles.item}>
          <Text style={styles.itemTitle}>Point #{pointDepot.id_point_depot}: {pointDepot.nom}</Text>
          <Text style={styles.itemDetail}>Adresse: {pointDepot.adresse}</Text>
          <Text style={styles.itemDetail}>Capacité: {pointDepot.capacite_max} kg</Text>
          <Text style={styles.itemDetail}>
            Coord: {pointDepot.latitude}, {pointDepot.longitude}
          </Text>
        </View>
      );
    }
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#000000" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      
      {/* Rectangle noir avec 2 colonnes */}
      <View style={styles.profileContainer}>
        {/* Colonne gauche */}
        <View style={styles.leftBox}>
          <Text style={styles.profileTitle}>Profile Overview</Text>
          <TouchableOpacity
            style={styles.collectButton}
            onPress={() => navigation.navigate('Demandes')} // redirection
          >
            <Text style={styles.collectButtonText}>Demandes de collecte</Text>
          </TouchableOpacity>
        </View>

        {/* Colonne droite */}
        <View style={styles.rightBox}>
          <TouchableOpacity style={styles.borderButton}>
            <Text style={styles.borderButtonText}>Dresser bordereau de collecte</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Liste des Inventaires et Points de Dépôt</Text>
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => ('id_inventaire' in item ? item.id_inventaire : item.id_point_depot).toString()}
        style={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  // Nouveau bloc style pour le rectangle noir
  profileContainer: {
    flexDirection: "row",
    backgroundColor: "#000000",
    borderRadius: 12,
    marginBottom: 20,
    padding: 15,
    justifyContent: "space-between",
  },
  leftBox: {
    flex: 1,
    marginRight: 10,
    justifyContent: "center",
  },
  rightBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  profileTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  collectButton: {
    backgroundColor: "#FFD700",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: "center",
  },
  collectButtonText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 14,
  },
  borderButton: {
    backgroundColor: "#222",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: "center",
  },
  borderButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000000',
  },
  list: {
    flex: 1,
  },
  item: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
  },
  itemDetail: {
    fontSize: 14,
    color: '#666666',
  },
  itemTime: {
    fontSize: 12,
    color: '#666666',
    marginTop: 5,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default InventoryDepotManagementScreen;
