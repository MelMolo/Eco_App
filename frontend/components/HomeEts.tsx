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
import { AuthStackParamList } from '../navigation/AuthNavigator'; // Importer le type défini
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

// Type de navigation basé sur AuthStackParamList
type NavigationProp = NativeStackNavigationProp<AuthStackParamList>;

interface Transaction {
  id_transaction: number;
  id_gestionnaire_entreprise: string; // UUID
  id_entreprise_acheteuse: string; // UUID
  id_dechet: number;
  quantite: string; // DECIMAL converti en string pour affichage
  montant: string; // DECIMAL converti en string pour affichage
  createdAt?: string; // Timestamp de Sequelize
}

const HomeEtsScreen = () => {
    const navigation = useNavigation<NavigationProp>();
  
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/transactions/recent');
        const formattedTransactions = response.data.map((tx: any) => ({
          ...tx,
          quantite: tx.quantite.toString(),
          montant: tx.montant.toString(),
        }));
        setTransactions(formattedTransactions);
      } catch (error) {
        console.error('Erreur lors du chargement des transactions:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  const renderTransactionItem = ({ item }: { item: Transaction }) => (
    <View style={styles.transactionItem}>
      <View style={styles.iconContainer}>
        <Text style={styles.iconText}>🗑️</Text> {/* Icône personnalisable */}
      </View>
      <Text style={styles.transactionType}>Tx #{item.id_transaction}</Text>
      <Text style={styles.transactionQuantity}>Qté: {item.quantite} kg</Text>
      <Text style={styles.transactionMontant}>Montant: {item.montant} FCFA</Text>
      <Text style={styles.transactionTime}>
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
        <Text style={styles.overviewTitle}>Profile Overview</Text>
        <TouchableOpacity
          style={styles.consultButton}
          onPress={() => navigation.navigate('DeclarationsList')}
        >
          <Text style={styles.buttonText}>Consulter déclarations disponibles</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.sectionTitle}>Recent Transactions</Text>
      <FlatList
        data={transactions}
        renderItem={renderTransactionItem}
        keyExtractor={(item) => item.id_transaction.toString()}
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
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#E0E0E0',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  iconText: {
    fontSize: 20,
  },
  transactionType: {
    flex: 1,
    fontSize: 16,
    color: '#000000',
  },
  transactionQuantity: {
    fontSize: 14,
    color: '#666666',
  },
  transactionMontant: {
    fontSize: 14,
    color: '#666666',
    marginLeft: 10,
  },
  transactionTime: {
    fontSize: 14,
    color: '#666666',
    marginLeft: 10,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeEtsScreen;