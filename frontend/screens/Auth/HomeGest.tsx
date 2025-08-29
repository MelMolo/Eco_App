import React from 'react'
import {
  View,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native'
import { Ionicons, Feather, FontAwesome } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { AuthStackParamList } from '../../navigation/AuthNavigator'
import HomeGe from '../../components/HomeGe'


type NavigationProp = NativeStackNavigationProp<AuthStackParamList>

const HomeGest = () => {
  const navigation = useNavigation<NavigationProp>()

  return (
    <View style={styles.container}>
      {/* Barre supérieure */}
      <View style={styles.header}>
        <View style={styles.searchBar}>
          <TextInput placeholder='Recherchez' style={styles.searchInput} />
          <Feather name='search' size={20} color='#000' />
        </View>
        <View style={styles.icons}>
          <TouchableOpacity onPress={() => navigation.navigate('Notification')}>
            <Ionicons name='notifications-outline' size={24} color='#fff' />
          </TouchableOpacity>
          <TouchableOpacity>
            <FontAwesome
              name='gift'
              size={24}
              color='#fff'
              style={{ marginHorizontal: 10 }}
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name='person' size={24} color='#fff' />
          </TouchableOpacity>
        </View>
      </View>

<HomeGe />

      {/* Navigation en bas */}
      <View style={styles.bottomNav}>
              <TouchableOpacity>
                <Ionicons name='home' size={26} color='#fff' />
              </TouchableOpacity>
              <TouchableOpacity>
                <Feather name='list' size={26} color='#fff' />
              </TouchableOpacity>
      
              <TouchableOpacity onPress={() => navigation.navigate('Setting')}>
                <Feather name='settings' size={26} color='#fff' />
              </TouchableOpacity>
              <TouchableOpacity>
                <Ionicons name='share-social' size={26} color='#fff' />
              </TouchableOpacity>
            </View>
    </View>
  )
}

export default HomeGest

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    backgroundColor: '#29D44A',
    padding: 20,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    // Ombre iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,

    // Ombre Android
    elevation: 20,

    // Optionnel : pour que l’ombre ressorte bien
    zIndex: 10,
    position: 'relative',
    paddingHorizontal: 16,
    paddingVertical: 15,

    margin: 0
  },
  searchBar: {
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 0,
    margin: 20
  },
  searchInput: {
    flex: 1,
    marginRight: 10
  },
  icons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 15,
    height: 40
  },

  scrollContainer: { flex: 1, backgroundColor: '#fff' },

  overview: {
    flexDirection: 'row',
    margin: 15,
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 2
  },
  yellowBtn: {
    flex: 1,
    backgroundColor: '#FFD700',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15
  },
  yellowText: { fontWeight: 'bold', textAlign: 'center' },
  blackBtn: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15
  },
  blackText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },

  section: { marginHorizontal: 15, marginTop: 10 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between' },
  sectionTitle: { fontWeight: 'bold', fontSize: 16 },
  link: { color: 'gray', fontSize: 13 },

  inventoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10
  },
  name: { fontWeight: 'bold', fontSize: 14 },
  time: { fontSize: 12, color: '#777' },

  collecteCard: {
    flexDirection: 'row',
    backgroundColor: '#E8FDE8',
    borderRadius: 10,
    padding: 10,
    marginVertical: 6,
    alignItems: 'center'
  },
  mapPreview: {
    width: 80,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#ccc'
  },
  collecteInfo: { marginLeft: 10, flex: 1 },

  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: '#29D44A',
    position: 'absolute',
    bottom: 0,
    width: '100%',
    elevation: 20,
    height: 80
  }
})
