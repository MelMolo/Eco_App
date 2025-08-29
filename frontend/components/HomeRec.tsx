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
import { AuthStackParamList } from '../navigation/AuthNavigator';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

// Type de navigation basé sur AuthStackParamList
type NavigationProp = NativeStackNavigationProp<AuthStackParamList>;


// Interface Dechet basée sur le modèle Sequelize
interface Dechet {
  id_dechet: number;
  nom: string;
  type: string;
  recyclable: boolean;
  createdAt?: string; // Timestamp de Sequelize
  updatedAt?: string; // Timestamp de Sequelize
}

const HomeRec = () => {
        const navigation = useNavigation<NavigationProp>();
    
  const [dechets, setDechets] = useState<Dechet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDechets = async () => {
      try {
        // Remplacez par votre URL backend
        const response = await axios.get('http://localhost:3000/api/dechets');
        setDechets(response.data); // Assumez que le backend renvoie un tableau de déchets
      } catch (error) {
        console.error('Erreur lors du chargement des déchets:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDechets();
  }, []);

  const renderDechetItem = ({ item }: { item: Dechet }) => (
    <View style={styles.dechetItem}>
      <Text style={styles.dechetNom}>{item.nom}</Text>
      <Text style={styles.dechetType}>Type: {item.type}</Text>
      <Text style={styles.dechetRecyclable}>
        Recyclable: {item.recyclable ? 'Oui' : 'Non'}
      </Text>
      <Text style={styles.dechetTime}>
        {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'N/A'}
      </Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#000000" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.profileOverview}>
        <Text style={styles.overviewTitle}>Waste Management Overview</Text>
        <TouchableOpacity
          style={styles.consultButton}
          onPress={() => navigation.navigate('WasteDeclarationList')} // Exemple de navigation
        >
          <Text style={styles.buttonText}>Déclarer un déchet</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.sectionTitle}>Liste des Déchets</Text>
      <FlatList
        data={dechets}
        renderItem={renderDechetItem}
        keyExtractor={(item) => item.id_dechet.toString()}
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
  profileOverview: {
    backgroundColor: '#000000',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  overviewTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  consultButton: {
    backgroundColor: '#FFD700',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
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
  dechetItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  dechetNom: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
  },
  dechetType: {
    fontSize: 14,
    color: '#666666',
  },
  dechetRecyclable: {
    fontSize: 14,
    color: '#666666',
  },
  dechetTime: {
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

export default HomeRec;