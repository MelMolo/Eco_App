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
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { AuthStackParamList } from '../../navigation/AuthNavigator'
import { MaterialIcons } from '@expo/vector-icons'
import { requestLoginCode, LoginCodeRequest } from '../../api/axios'

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>

// Validation avec Yup
const schema = yup.object().shape({
  email: yup.string().email('Email invalide').required('Email requis')
})

export default function ForgotPasswordScreen () {
  const navigation = useNavigation<NavigationProp>()
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema)
  })

  const onSubmit = async (data: LoginCodeRequest) => {
    setLoading(true);
    try {
      await requestLoginCode(data);
      Alert.alert('Succès', 'Un code de connexion a été envoyé à votre email.');
      navigation.navigate('PinCode', { email: data.email });
    } catch (error: any) {
      Alert.alert(
        'Erreur',
        error.response?.data?.message || 'Une erreur est survenue lors de la demande.'
      );
    } finally {
      setLoading(false);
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
              keyboardType='email-address'
              style={styles.input}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
      </View>
      {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}

      <TouchableOpacity
        onPress={handleSubmit(onSubmit)}
        style={[styles.button, loading && { opacity: 0.6 }]}
        disabled={loading}
      >
        <Text style={styles.buttonText}> {loading ? 'Envoi...' : 'Envoyer le code'}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.footer}>
          Pas de compte ? <Text style={styles.linkBold}>Inscrivez-vous</Text>
        </Text>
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
    backgroundColor: '#fff',
    borderRadius: 20,

    // Ombre pour iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,

    // Ombre pour Android
    elevation: 4,

    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginVertical: 8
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

    // Ombre iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 5,

    // Ombre Android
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
    marginTop: 0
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
  icon: {
    marginRight: 10
  }
})
