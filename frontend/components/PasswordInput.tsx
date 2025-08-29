import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity
} from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

interface PasswordInputProps {
  control: any;
  name: string;
  error?: string;
}

// Schéma de validation avec Yup
const schema = yup.object().shape({
  password: yup
    .string()
    .min(6, 'Minimum 6 caractères')
    .required('Mot de passe requis')
})
const PasswordInput: React.FC<PasswordInputProps> = ({ control, name }) => {
  const [isPasswordVisible, setPasswordVisible] = useState(false)

  const togglePasswordVisibility = () => {
    setPasswordVisible(!isPasswordVisible)
  }

  const {
  } = useForm({
    resolver: yupResolver(schema)
  })

  return (
    <View style={styles.inputContainer}>
      <MaterialIcons
        name='lock'
        size={24}
        color='#1E5128'
        style={styles.icon}
      />
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder='Mot de passe'
            placeholderTextColor='#999'
            onChangeText={onChange}
            value={value}
            style={styles.input}
            secureTextEntry={!isPasswordVisible}
            autoCapitalize='none'
          />
        )}
      />
      <TouchableOpacity onPress={togglePasswordVisibility}>
        <MaterialIcons
          name={isPasswordVisible ? 'visibility' : 'visibility-off'}
          size={24}
          color='#1E5128'
        />
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginVertical: 8,

    // Ombre pour iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,

    // Ombre pour Android
    elevation: 4
  },
  icon: {
    marginRight: 10
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    marginLeft: 10
  },
  error: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 10
  }
})

export default PasswordInput
