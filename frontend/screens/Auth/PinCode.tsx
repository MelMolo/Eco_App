import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AuthStackParamList } from '../../navigation/AuthNavigator';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import NetInfo from '@react-native-community/netinfo';
import VerificationCodeInput from '../../components/VerificationCodeInput';
import { verifyLoginCode, VerifyLoginCode } from '../../api/axios';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>;
type PinCodeRouteProp = RouteProp<AuthStackParamList, 'PinCode'>;

const schema = yup.object().shape({
  code: yup
    .string()
    .matches(/^\d{6}$/, 'Le code doit être à 6 chiffres')
    .required('Code requis'),
});

export default function PinCodeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<PinCodeRouteProp>();
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  // Vérifier la présence de l'email dans les paramètres
  useEffect(() => {
    if (!route.params?.email) {
      Alert.alert('Erreur', 'Aucun email fourni. Veuillez réessayer.');
      navigation.navigate('Login');
    }
  }, [route.params, navigation]);

  // Vérifier la connexion réseau
  useEffect(() => {
    NetInfo.fetch().then((state: { isConnected: any; }) => {
      if (!state.isConnected) {
        Alert.alert('Erreur', 'Vérifiez votre connexion Internet.');
      }
    });
  }, []);

  const handleCodeSubmit = async (data: { code: string }) => {
    if (!route.params?.email) {
      Alert.alert('Erreur', 'Email manquant. Veuillez réessayer.');
      navigation.navigate('Login');
      return;
    }

    setLoading(true);
    try {
      const verifyData: VerifyLoginCode = { email: route.params.email, code: data.code };
      const response = await verifyLoginCode(verifyData);
      const { userType } = response.user;

      Alert.alert('Succès', 'Connexion réussie ✅');
      setTimeout(() => {
        switch (userType) {
          case 'citoyen':
            navigation.navigate('Home');
            break;
          case 'collecteur':
            navigation.navigate('HomeColl');
            break;
          case 'entreprise':
            navigation.navigate('HomeEts');
            break;
          default:
            console.warn('Type utilisateur inconnu');
            navigation.navigate('Login');
            break;
        }
      }, 1000);
    } catch (error: any) {
      Alert.alert(
        'Erreur',
        error.response?.data?.message || 'Code invalide ou expiré ❌'
      );
    } finally {
      setLoading(false);
    }
  };

  // Fonction intermédiaire pour gérer la soumission du code
  const onSubmitCode = (code: string) => {
    setValue('code', code); // Mettre à jour le champ code dans react-hook-form
    handleSubmit(handleCodeSubmit)(); // Déclencher la soumission
  };

  if (!route.params?.email) {
    return null; // Ne rien rendre si l'email est absent (redirection gérée dans useEffect)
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

      <View style={{ flex: 1, justifyContent: 'center' }}>
        <Controller
          control={control}
          name="code"
          render={({ field: { onChange, value } }) => (
            <VerificationCodeInput
              value={value || ''}
              onChange={onChange}
              onSubmitCode={onSubmitCode} // Utiliser onSubmitCode
            />
          )}
        />
        {errors.code && <Text style={styles.error}>{errors.code.message}</Text>}
      </View>

      <TouchableOpacity
        onPress={handleSubmit(handleCodeSubmit)}
        style={[styles.button, loading && { opacity: 0.6 }]}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Vérification...' : 'Vérifier le code'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.footer}>
          Pas de compte ? <Text style={styles.linkBold}>Inscrivez-vous</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  group: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
    marginBottom: 0,
    gap: 0,
  },
  appname: {
    fontSize: 36,
    color: '#079c25ff',
    fontFamily: 'Julee-Regular',
  },
  logo: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
  },
  inputWrapper: {
    backgroundColor: '#fff',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginVertical: 8,
  },
  input: {
    padding: 12,
    fontSize: 16,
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
    marginTop: 50,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footer: {
    textAlign: 'center',
    marginTop: 250,
    marginBottom: 100,
  },
  linkBold: {
    fontWeight: 'bold',
    textDecorationLine: 'none',
  },
  error: {
    color: 'red',
    marginBottom: 5,
    marginLeft: 5,
  },
  icon: {
    marginRight: 10,
  },
});