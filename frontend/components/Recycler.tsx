import React from 'react';
import { ScrollView, View, Text, StyleSheet, Image } from 'react-native';

const Recycler: React.FC = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🌿 Aimer Recycler 🌿</Text>

      <Text style={styles.paragraph}>
        Recycler, ce n’est pas seulement jeter dans le bon bac, c’est un art, un geste noble qui protège notre Terre mère.
        Laissez-moi vous guider à travers les secrets du tri et du réemploi.
      </Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Pourquoi recycler ?</Text>
        <Text style={styles.paragraph}>
          Chaque objet que nous recyclons évite qu’une montagne de déchets s’amoncelle, que des ressources rares s’épuisent, que l’air que nous respirons s’alourdisse.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Les 3 R fondamentaux :</Text>
        <View style={styles.listItem}><Text>♻️ Réduire : Moins consommer, c’est déjà préserver.</Text></View>
        <View style={styles.listItem}><Text>♻️ Réutiliser : Offrez une seconde vie aux objets.</Text></View>
        <View style={styles.listItem}><Text>♻️ Recycler : Transformer pour un futur plus propre.</Text></View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quels matériaux recycler ?</Text>
        <Text style={styles.paragraph}>
          Papier, carton, verre, plastique, métal... Chaque matière a son destin et son bac.
          Apprenez à les reconnaître, ils chantent l’harmonie du tri !
        </Text>
      </View>

      <Image 
        source={{uri: 'https://cdn-icons-png.flaticon.com/512/2913/2913469.png'}} 
        style={styles.image} 
        resizeMode="contain" 
      />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Conseils pratiques :</Text>
        <View style={styles.listItem}><Text>✅ Rincer les emballages pour éviter les mauvaises odeurs.</Text></View>
        <View style={styles.listItem}><Text>✅ Ne pas imbriquer les déchets (ex : pas de papier dans le plastique).</Text></View>
        <View style={styles.listItem}><Text>✅ Aplatir cartons et boîtes pour gagner de la place.</Text></View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Le saviez-vous ?</Text>
        <Text style={styles.paragraph}>
          Recycler une tonne de papier, c’est sauver 17 arbres et 26 000 litres d’eau. Un geste simple, un impact immense.
        </Text>
      </View>

      <Image 
        source={{uri: 'https://cdn-icons-png.flaticon.com/512/615/615075.png'}} 
        style={styles.image} 
        resizeMode="contain" 
      />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Pour aller plus loin :</Text>
        <Text style={styles.paragraph}>
          Participez aux ateliers locaux, rejoignez les groupes de collecte, et surtout, partagez votre passion pour un monde durable.
        </Text>
      </View>

      <Text style={styles.footer}>Merci d’avoir scrollé jusqu’au bout ! Votre Terre vous dit merci. 🌍💚</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f0f9f4',
    paddingBottom: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#2a5d34',
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'Georgia',
  },
  paragraph: {
    fontSize: 16,
    color: '#4a6540',
    lineHeight: 24,
    marginBottom: 15,
    fontFamily: 'Palatino',
  },
  section: {
    marginBottom: 30,
    backgroundColor: '#d9efdb',
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
    color: '#1f3d1a',
    fontFamily: 'Georgia',
  },
  listItem: {
    backgroundColor: '#b7d7a8',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  image: {
    width: '100%',
    height: 180,
    marginBottom: 25,
  },
  footer: {
    fontSize: 14,
    textAlign: 'center',
    color: '#557a3e',
    fontStyle: 'italic',
    marginTop: 40,
    fontFamily: 'Palatino',
  },
});

export default Recycler;
