import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert
} from 'react-native'
import { useForm, Controller } from 'react-hook-form'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { AuthStackParamList } from '../../navigation/AuthNavigator'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { MaterialIcons } from '@expo/vector-icons'
import PasswordInput from '../../components/PasswordInput'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { loginUser, LoginData } from '../../api/axios'

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>

const schema = yup.object().shape({
  email: yup.string().email('Email invalide').required('Email requis'),
  password: yup.string().min(6, 'Minimum 6 caractères').required('Mot de passe requis')
})

export default function ConnexionScreen() {
  const navigation = useNavigation<NavigationProp>()
  const [loading, setLoading] = useState(false)

  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema)
  })

  const onSubmit = async (data: LoginData) => {
    setLoading(true)
    try {
      // Appel API connexion
      const response = await loginUser(data)
      console.log('Connexion réussie ✅', response)

      // Stocker dans AsyncStorage si besoin
      await AsyncStorage.setItem('userType', response.userType)
      await AsyncStorage.setItem('userId', response.userId.toString())

      // Redirection selon userType
      switch (response.userType) {
        case 'Responsable':
          navigation.navigate('Home')
          break
        case 'Collecteur':
          navigation.navigate('HomeColl')
          break
          case 'Recycleur':
          navigation.navigate('HomeRecyc')
          break
        case 'Entreprise':
          navigation.navigate('HomeEts')
          break
          case 'Gestionnaire':
          navigation.navigate('HomeGest')
          break
        default:
          console.warn('Type utilisateur inconnu')
          break
      }
    } catch (error: any) {
      Alert.alert(
        'Erreur',
        error.response?.data?.message || 'Une erreur est survenue lors de la connexion.'
      )
      console.error('Erreur lors de la connexion:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.group}>
        <Image
          source={require('../../assets/images/logo.png')}
          style={styles.logo}
        />
        <Text style={styles.appname}>EcoApp</Text>
      </View>
      <TouchableOpacity
        onPress={() => navigation.navigate('Login2')}
        style={styles.buttontwo}
      >
        <Text style={styles.buttonChange}>
          Se connecter avec un numéro de téléphone
        </Text>
      </TouchableOpacity>

      <View style={styles.inputWrapper}>
        <MaterialIcons
          name='email'
          size={24}
          color='#1E5128'
          style={styles.icon}
        />
        <Controller
          control={control}
          name='email'
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder='Adresse Email'
              placeholderTextColor='#999'
              style={styles.input}
              onChangeText={onChange}
              value={value}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          )}
        />
      </View>
      {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}

      <PasswordInput control={control} name='password' />
      {errors.password && (
        <Text style={styles.error}>{errors.password.message}</Text>
      )}

      <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
        <Text style={styles.link}>Mot de passe oublié ?</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleSubmit(onSubmit)} style={styles.button} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Connexion...' : 'Connexion'}</Text>
      </TouchableOpacity>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff'
  },
  group: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 0,
    marginBottom: 80,
    gap: 0
  },
  appname: { fontSize: 36, color: '#079c25ff', fontFamily: 'Julee-Regular' },
  logo: { width: 70, height: 70, resizeMode: 'contain' },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginVertical: 8,

    // Ombre iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,

    // Ombre Android
    elevation: 4
  },
  input: {
    padding: 12,
    fontSize: 16,
    flex: 1
  },
  button: {
    backgroundColor: '#1EAE4B',
    paddingVertical: 14,
    paddingHorizontal: 0,
    borderRadius: 20,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 5,

    elevation: 8,

    alignItems: 'center',
    marginVertical: 10
  },
  buttontwo: {
    backgroundColor: '#1EAE4B',
    paddingVertical: 16,
    paddingHorizontal: 0,
    borderRadius: 10,
    marginBottom: 50,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 5,

    elevation: 8,

    alignItems: 'center',
    marginVertical: 10
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16
  },
  buttonChange: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '300',
    fontSize: 14
  },
  icon: {
    marginRight: 10
  },
  error: {
    color: 'red',
    marginBottom: 5,
    marginLeft: 5
  },
  link: { color: '#00f', textAlign: 'center', marginTop: 0, marginBottom: 50 },
  linkBold: { fontWeight: 'bold', textDecorationLine: 'none' },
  footer: { textAlign: 'center', marginTop: 0 }
})
