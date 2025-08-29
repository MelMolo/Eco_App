import React from 'react'
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import {
  Ionicons,
  Feather,
  FontAwesome,
} from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { AuthStackParamList } from '../../navigation/AuthNavigator'
import HomeMiddleSection from '../../components/HomeMiddleSection'

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>

const HomeScreen = () => {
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

      <HomeMiddleSection />

      {/* Navigation bas */}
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

export default HomeScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 0
  },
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
    margin: 20,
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
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    justifyContent: 'center'
  },
  tag: {
    backgroundColor: '#29D44A',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 6,
    margin: 5
  },
  tagText: {
    color: '#fff',
    fontWeight: 'bold'
  },
  imageScroll: {
    marginVertical: 10,
    paddingHorizontal: 10
  },
  imageBox: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginRight: 10
  },
  planBox: {
    backgroundColor: '#f2f2f2',
    borderRadius: 12,
    margin: 15,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center'
  },
  planText: {
    fontWeight: 'bold',
    fontSize: 16
  },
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
