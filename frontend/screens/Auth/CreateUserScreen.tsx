import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import RNPickerSelect from 'react-native-picker-select';
import { FontAwesome, MaterialIcons, Ionicons } from '@expo/vector-icons';
import PasswordInput from '../../components/PasswordInput';
import { createUser, CreateUserData, User } from '../../api/axios';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthNavigator';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>;

type Props = {
  navigation: NavigationProp;
  route: {
    params?: {
      onUserCreated?: (user: User) => void;
    };
  };
};

const schema = yup.object().shape({
  fullName: yup.string().required('Nom & Prénom requis'),
  email: yup.string().email('Email invalide').required('Email requis'),
  password: yup.string().min(6, 'Minimum 6 caractères').required('Mot de passe requis'),
  phone: yup.string().required('Téléphone requis'),
  address: yup.string().optional(),
  userType: yup.string().required('Type utilisateur requis')
});

export default function CreateUserScreen({ navigation, route }: Props) {
  const [loading, setLoading] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: CreateUserData) => {
    setLoading(true);
    try {
      const newUser: User = await createUser(data); // Retourne l'utilisateur créé
      Alert.alert('Succès', 'Utilisateur créé !');

      // Ajouter directement le nouvel utilisateur à la liste du Dashboard
      route.params?.onUserCreated?.(newUser);

      // Revenir à l'écran précédent (Dashboard)
      navigation.goBack();
    } catch (error: any) {
      Alert.alert(
        'Erreur',
        error.response?.data?.message || 'Une erreur est survenue lors de la création.'
      );
      console.error('Erreur lors de l’inscription:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.group}>
        <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
        <Text style={styles.appname}>EcoApp</Text>
      </View>

      <View style={styles.inputWrapper}>
        <FontAwesome name='user' size={24} color='#1E5128' style={styles.icon} />
        <Controller
          control={control}
          name='fullName'
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder='Nom & Prénom'
              placeholderTextColor='#999'
              style={styles.input}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
      </View>
      {errors.fullName && <Text style={styles.error}>{errors.fullName.message}</Text>}

      <View style={styles.inputWrapper}>
        <MaterialIcons name='email' size={24} color='#1E5128' style={styles.icon} />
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
      {errors.password && <Text style={styles.error}>{errors.password.message}</Text>}

      <View style={styles.inputWrapper}>
        <MaterialIcons name='phone' size={24} color='#1E5128' style={styles.icon} />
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
        <Ionicons name='location-outline' size={24} color='#1E5128' style={styles.icon} />
        <Controller
          control={control}
          name='address'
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

      <View style={styles.inputWrapping}>
        <Ionicons name='people-outline' size={24} color='#1E5128' style={styles.icon} />
        <Controller
          control={control}
          name='userType'
          render={({ field: { onChange, value } }) => (
            <RNPickerSelect
              onValueChange={onChange}
              value={value}
              placeholder={{ label: 'Sélectionnez un type', value: '' }}
              items={[
                { label: 'Responsable', value: 'responsable' },
                { label: 'Collecteur', value: 'collecteur' },
                { label: 'Recycleur', value: 'recycleur' },
                { label: 'Entreprise', value: 'entreprise' },
                { label: 'Gestionnaire', value: 'gestionnaire' }
              ]}
              style={{
                inputIOS: styles.picker,
                inputAndroid: styles.picker
              }}
            />
          )}
        />
      </View>
      {errors.userType && <Text style={styles.error}>{errors.userType.message}</Text>}

      <TouchableOpacity
        onPress={handleSubmit(onSubmit)}
        style={[styles.button, loading && { opacity: 0.6 }]}
        disabled={loading}
      >
        <Text style={styles.buttonText}>{loading ? 'Création...' : 'Créer compte'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#fff', flexGrow: 1, justifyContent: 'center' },
  logo: { width: 70, height: 70, resizeMode: 'contain' },
  appname: { fontSize: 36, color: '#079c25ff', fontFamily: 'Julee-Regular' },
  group: { flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: 20, marginBottom: 40 },
  inputWrapping: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, backgroundColor: '#fff', marginBottom: -20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, marginVertical: 8, elevation: 4 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, marginVertical: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 4 },
  icon: { marginRight: 10 },
  input: { padding: 12, fontSize: 16 },
  button: { backgroundColor: '#1EAE4B', paddingVertical: 14, borderRadius: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 5, elevation: 8, alignItems: 'center', marginVertical: 10, marginTop: 50 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
  error: { color: 'red', marginBottom: 5, marginLeft: 5 },
  picker: { paddingVertical: 0, paddingHorizontal: 10, color: '#000', alignItems: 'center' }
});
