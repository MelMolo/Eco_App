import React, { useRef, useState, useEffect } from 'react'
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image
} from 'react-native'
import CarouselSlide from '../components/CarouselSlide'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { AuthStackParamList } from '../navigation/AuthNavigator'

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>

const SLIDES = [
  {
    key: '1',
    images: ['slide1.jpeg'],
    subtitle: 'Gardez votre ville propre,\ndepuis votre domicile !'
  },
  {
    key: '2',
    images: ['reuse.jpeg'],
    subtitle: 'Nettoyer n’a jamais été aussi simple !'
  },
  {
    key: '3',
    images: ['ewaste.jpeg'],
    subtitle: 'Recyclez pour mieux vivre !'
  }
]

const { width } = Dimensions.get('window')

export default function OnboardingScreen () {
  const navigation = useNavigation<NavigationProp>()
  const [currentIndex, setCurrentIndex] = useState(0)
  const flatListRef = useRef<FlatList>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      const next = (currentIndex + 1) % SLIDES.length
      flatListRef.current?.scrollToIndex({ index: next })
      setCurrentIndex(next)
    }, 4000)
    return () => clearInterval(interval)
  }, [currentIndex])

  return (
    <View style={styles.container}>
      {/* Logo + Nom de l’app */}
      <View style={styles.header}>
        <Text>
          <Text style={styles.appName}>EcoApp</Text>
          <Image
            source={require('../assets/images/logo.png')}
            style={styles.logo}
          />
          {'\n'}
          <Text style={styles.slogan}>
            Tous unis pour un{'\n'}
            <Text style={styles.yaounde}>Yaoundé</Text> plus propre !{'\n'}
          </Text>
        </Text>
      </View>

      {/* Carrousel */}
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        keyExtractor={item => item.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <CarouselSlide images={item.images} subtitle={item.subtitle} />
        )}
        onMomentumScrollEnd={e => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width)
          setCurrentIndex(index)
        }}
      />

      {/* Pagination */}
      <View style={styles.dots}>
        {SLIDES.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, currentIndex === i && styles.activeDot]}
          />
        ))}
      </View>

      {/* CTA Inscription */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Register')}
      >
        <Text style={styles.buttonText}>Inscrivez-vous gratuitement !</Text>
      </TouchableOpacity>

      {/* Lien Connexion */}
      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.loginText}>
          Ou vous avez déjà un compte ?{' '}
          <Text style={{ fontWeight: 'bold' }}>Connectez-vous</Text>
        </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 0
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 80,
    marginBottom: 0,
    gap: 12
  },
  appName: {
    fontSize: 64,
    color: '#079c25ff',
    fontFamily: 'Julee-Regular'
  },
  slogan: {
    fontSize: 14,
    textAlign: 'center',
    color: '#000'
  },
  yaounde: {
    fontSize: 20,
    color: '#079c25ff',
    fontFamily: 'Julee-Regular'
  },
  logo: {
    width: 70,
    height: 70,
    resizeMode: 'contain'
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 20
  },
  dot: {
    width: 10,
    height: 10,
    backgroundColor: '#ddd',
    borderRadius: 5,
    margin: 4
  },
  activeDot: {
    backgroundColor: '#159d30ff'
  },
  button: {
    backgroundColor: '#1EAE4B',
    marginHorizontal: 40,
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 10
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600'
  },
  loginText: {
    textAlign: 'center',
    marginBottom: 120,
    color: '#111'
  }
})
