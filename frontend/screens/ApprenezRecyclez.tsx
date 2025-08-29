import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { AuthStackParamList } from '../navigation/AuthNavigator'
import Recycler from '../components/Recycler';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>


const { width } = Dimensions.get('window');

const topics = [
  {
    title: 'Les différents types de déchets',
    content: `On distingue les biodéchets (épluchures, restes alimentaires), les plastiques, le verre, le papier/carton, les métaux et les déchets dangereux (piles, peintures, etc.). Chaque catégorie doit suivre un circuit bien défini pour être valorisée.`
  },
  {
    title: 'Ce que vous pouvez recycler ou non',
    content: `Oui au papier, carton propre, bouteilles plastiques, canettes, et bocaux en verre. Non aux sacs plastiques fins, emballages sales, pots de yaourt ou vaisselle cassée. Vérifiez toujours les pictogrammes avant de jeter.`
  },
  {
    title: 'Où jeter vos déchets en toute conscience',
    content: `Utilisez les points de collecte de votre quartier. Les bacs verts sont souvent pour le recyclage, les bacs gris pour les déchets ménagers, et des bornes spéciales existent pour les piles, appareils électroniques ou textiles.`
  }
];

const ApprenezRecycler = () => {
    const navigation = useNavigation<NavigationProp>()

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.title}>Apprenez à Recycler</Text>
      <Text style={styles.subtitle}>Faites un geste pour la planète 🌍</Text>

      <Carousel
        width={width - 40}
        height={250}
        autoPlay={false}
        data={topics}
        scrollAnimationDuration={600}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardText}>{item.content}</Text>
          </View>
        )}
        style={styles.carousel}
        mode="parallax"
        modeConfig={{ parallaxScrollingScale: 0.9, parallaxScrollingOffset: 50 }}
      />

      <Recycler/>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 30,
    paddingHorizontal: 20,
    backgroundColor: '#f5fff5',
    flexGrow: 1
  },
  backButton: {
    backgroundColor: '#18c23aff',
    padding: 10,
    borderRadius: 50,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E5128',
    textAlign: 'center'
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 16,
    color: '#444',
    marginBottom: 20
  },
  carousel: {
    alignSelf: 'center'
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E5128',
    marginBottom: 10
  },
  cardText: {
    fontSize: 15,
    color: '#444'
  },
  homeButton: {
    backgroundColor: '#1E5128',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 30
  },
  homeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  }
});

export default ApprenezRecycler;
