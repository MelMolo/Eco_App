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
import { useNavigation } from '@react-navigation/native';
import { AuthStackParamList } from '../navigation/AuthNavigator';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>;


// Type basé sur le modèle Sequelize
interface DeclarationDechetNonTransforme {
  id_dechet_non_transforme: number;
  id_utilisateur: string; // UUID
  id_dechet: number;
  quantite: string; // DECIMAL converti en string pour affichage
  date_signalement: string; // DATE
  createdAt?: string; // Timestamp de Sequelize
  updatedAt?: string; // Timestamp de Sequelize
}

const WasteDeclarationListScreen = () => {
      const navigation = useNavigation<NavigationProp>();
    
  const [declarations, setDeclarations] = useState<DeclarationDechetNonTransforme[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeclarations = async () => {
      try {
        // Remplacez par votre URL backend
        const response = await axios.get('http://localhost:3000/api/dechets-non-transformes');
        const formattedDeclarations = response.data.map((dec: any) => ({
          ...dec,
          quantite: dec.quantite.toString(),
        }));
        setDeclarations(formattedDeclarations);
      } catch (error) {
        console.error('Erreur lors du chargement des déclarations:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDeclarations();
  }, []);

  const renderDeclarationItem = ({ item }: { item: DeclarationDechetNonTransforme }) => (
    <View style={styles.declarationItem}>
      <Text style={styles.declarationTitle}>Déclaration #{item.id_dechet_non_transforme}</Text>
      <Text style={styles.declarationDetail}>Déchet: {item.id_dechet}</Text>
      <Text style={styles.declarationDetail}>Quantité: {item.quantite} kg</Text>
      <Text style={styles.declarationTime}>
        Signalé: {new Date(item.date_signalement).toLocaleDateString()}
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
        <Text style={styles.overviewTitle}>Waste Declaration Overview</Text>
        <TouchableOpacity
          style={styles.consultButton}
          onPress={() => navigation.navigate('WasteDeclarationList')} // Exemple de navigation
        >
          <Text style={styles.buttonText}>Nouvelle Déclaration</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.sectionTitle}>Liste des Déclarations</Text>
      <FlatList
        data={declarations}
        renderItem={renderDeclarationItem}
        keyExtractor={(item) => item.id_dechet_non_transforme.toString()}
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
  declarationItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  declarationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
  },
  declarationDetail: {
    fontSize: 14,
    color: '#666666',
  },
  declarationTime: {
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

export default WasteDeclarationListScreen;