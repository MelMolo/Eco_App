import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert
} from 'react-native'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { AuthStackParamList } from '../../navigation/AuthNavigator'
import { Ionicons, FontAwesome, MaterialIcons } from '@expo/vector-icons'
import PasswordInput from '../../components/PasswordInput'
import { registerUser, RegisterData } from '../../api/axios' // Importez la fonction API

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>

const schema = yup.object().shape({
  nom: yup.string().required('Nom & Prénom requis'),
  email: yup.string().email('Email invalide').required('Email requis'),
  password: yup
    .string()
    .min(6, 'Minimum 6 caractères')
    .required('Mot de passe requis'),
  phone: yup.string().required('Téléphone requis'),
  adresse: yup.string().optional()
})

export default function RegisterScreen () {
  const navigation = useNavigation<NavigationProp>()
  const [loading, setLoading] = useState(false) // État pour gérer le chargement

  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema)
  })

  const onSubmit = async (data: RegisterData) => {
    setLoading(true)
    try {
      // Envoyer les données au backend
      await registerUser(data)
      console.log('Inscription réussie ✅', data)

      navigation.replace('Dashboard')

    } catch (error: any) {
      // Gestion des erreurs
      Alert.alert(
        'Erreur',
        error.response?.data?.message ||
          'Une erreur est survenue lors de l’inscription.'
      )
      console.error('Erreur lors de l’inscription:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.group}>
        <Image
          source={require('../../assets/images/logo.png')}
          style={styles.logo}
        />
        <Text style={styles.appname}>EcoApp</Text>
      </View>

      <View style={styles.inputWrapper}>
        <FontAwesome
          name='user'
          size={24}
          color='#1E5128'
          style={styles.icon}
        />
        <Controller
          control={control}
          name='nom'
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder='Nom Entreprise'
              placeholderTextColor='#999'
              style={styles.input}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
      </View>
      {errors.nom && (
        <Text style={styles.error}>{errors.nom.message}</Text>
      )}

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
              keyboardType='email-address'
              style={styles.input}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
      </View>
      {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}

      <PasswordInput control={control} name='password' />
      {errors.password && (
        <Text style={styles.error}>{errors.password.message}</Text>
      )}

      <View style={styles.inputWrapper}>
        <MaterialIcons
          name='phone'
          size={24}
          color='#1E5128'
          style={styles.icon}
        />
        <Controller
          control={control}
          name='phone'
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder='Téléphone'
              placeholderTextColor='#999'
              keyboardType='phone-pad'
              style={styles.input}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
      </View>
      {errors.phone && <Text style={styles.error}>{errors.phone.message}</Text>}

      <View style={styles.inputWrapper}>
        <Ionicons
          name='location-outline'
          size={24}
          color='#1E5128'
          style={styles.icon}
        />
        <Controller
          control={control}
          name='adresse'
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder='Adresse (Optionnel)'
              placeholderTextColor='#999'
              style={styles.input}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
      </View>

      <TouchableOpacity
        onPress={handleSubmit(onSubmit)}
        style={[styles.button, loading && { opacity: 0.6 }]}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Inscription...' : 'Inscription'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.footer}>
          Vous avez déjà un compte ?{' '}
          <Text style={styles.linkBold}>Connectez-vous</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  )
}

// Les styles restent inchangés
const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    flexGrow: 1,
    justifyContent: 'center'
  },
  logo: {
    width: 70,
    height: 70,
    resizeMode: 'contain'
  },
  appname: { fontSize: 36, color: '#079c25ff', fontFamily: 'Julee-Regular' },
  group: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 40,
    gap: 0
  },
  inputWrapping: {
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#fff',
    marginBottom: -20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginVertical: 8,
    elevation: 4
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4
  },
  icon: {
    marginRight: 10
  },
  input: {
    padding: 12,
    fontSize: 16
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
    marginVertical: 10,
    marginTop: 50
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16
  },
  footer: {
    textAlign: 'center',
    marginTop: 0,
    marginBottom: 50
  },
  linkBold: {
    fontWeight: 'bold',
    textDecorationLine: 'none'
  },
  error: {
    color: 'red',
    marginBottom: 5,
    marginLeft: 5
  },
  pickerContainer: {
    borderWidth: 0,
    borderColor: '#ccc',
    borderRadius: 20,
    marginBottom: 10,
    paddingHorizontal: 8,
    height: 35,
    marginLeft: 22
  },
  picker: {
    paddingVertical: 0,
    paddingHorizontal: 10,
    color: '#000',
    alignItems: 'center'
  }
})
