import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Alert,
  Image,
  ActivityIndicator
} from 'react-native'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import * as ImagePicker from 'expo-image-picker'
import { ProfileData } from '../types/profile'
import { updateProfile } from '../api/axios' // on importe la fonction ici

interface ProfileEditScreenProps {
  initialProfile: ProfileData
  onClose: (updatedProfile?: ProfileData) => void
  visible: boolean
}

const ProfileEditScreen: React.FC<ProfileEditScreenProps> = ({
  initialProfile,
  onClose,
  visible
}) => {
  const [editedProfile, setEditedProfile] = useState<ProfileData>({
    ...initialProfile,
    userId: initialProfile.userId || ''
  })
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    setEditedProfile(initialProfile)
  }, [initialProfile])

  const handleChange = (field: keyof ProfileData, value: string) => {
    setEditedProfile(prev => ({ ...prev, [field]: value }))
  }

  const requestPermissions = async () => {
    const { status: cameraStatus } =
      await ImagePicker.requestCameraPermissionsAsync()
    const { status: libraryStatus } =
      await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (cameraStatus !== 'granted' || libraryStatus !== 'granted') {
      Alert.alert(
        'Permissions requises',
        'Veuillez autoriser l’accès à la caméra et à la galerie pour modifier la photo de profil.'
      )
      return false
    }
    return true
  }

  const pickImage = async () => {
    const hasPermission = await requestPermissions()
    if (!hasPermission) return

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1
    })

    if (!result.canceled && result.assets[0].uri) {
      setEditedProfile(prev => ({ ...prev, avatar: result.assets[0].uri }))
    }
  }

  const takePhoto = async () => {
    const hasPermission = await requestPermissions()
    if (!hasPermission) return

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1
    })

    if (!result.canceled && result.assets[0].uri) {
      setEditedProfile(prev => ({ ...prev, avatar: result.assets[0].uri }))
    }
  }

  const handleSave = async () => {
    setIsSaving(true)

    try {
      const formData = new FormData()

      formData.append('fullName', editedProfile.fullName)
      formData.append('phone', editedProfile.phone)
      formData.append('email', editedProfile.email)
      if (editedProfile.address)
        formData.append('address', editedProfile.address)

      if (!editedProfile.userId) {
        Alert.alert(
          'Erreur',
          'ID utilisateur manquant, impossible de mettre à jour.'
        )
        setIsSaving(false)
        return
      }

      // Si avatar local (file://), on prépare le fichier pour multer
      if (editedProfile.avatar && editedProfile.avatar.startsWith('file://')) {
        const uriParts = editedProfile.avatar.split('.')
        const fileType = uriParts[uriParts.length - 1].toLowerCase()

        formData.append('avatar', {
          uri: editedProfile.avatar,
          name: `avatar.${fileType}`,
          type: `image/${fileType === 'jpg' ? 'jpeg' : fileType}`
        } as any)
      }

      // Utilise la fonction updateProfile que tu as dans axios.ts
      const response = await updateProfile(editedProfile.userId, formData)

      Alert.alert('Succès', 'Profil mis à jour')
      onClose(response.user) // Le user mis à jour
    } catch (error: any) {
      console.error('Erreur update profil:', error)
      Alert.alert('Erreur', 'Impossible de mettre à jour le profil')
    } finally {
      setIsSaving(false)
    }
  }

  const handleCancel = () => {
    onClose()
  }

  return (
    <Modal
      animationType='slide'
      transparent={true}
      visible={visible}
      onRequestClose={handleCancel}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <TouchableOpacity onPress={handleCancel} style={styles.closeIcon}>
              <Icon name='close' size={20} color='#000' />
            </TouchableOpacity>
          </View>
          <Text style={styles.modalTitle}>Modifier le profil</Text>
          <View style={styles.avatarContainer}>
            <Image
              source={
                editedProfile.avatar
                  ? { uri: editedProfile.avatar }
                  : require('../assets/images/user.jpg')
              }
              style={styles.avatar}
            />
            <View style={styles.avatarButtons}>
              <TouchableOpacity onPress={pickImage} style={styles.avatarButton}>
                <Text style={styles.avatarButtonText}>Choisir une photo</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={takePhoto} style={styles.avatarButton}>
                <Text style={styles.avatarButtonText}>Prendre une photo</Text>
              </TouchableOpacity>
            </View>
          </View>
          <TextInput
            style={styles.input}
            value={editedProfile.fullName}
            onChangeText={text => handleChange('fullName', text)}
            placeholder='Nom'
          />
          <TextInput
            style={styles.input}
            value={editedProfile.phone}
            onChangeText={text => handleChange('phone', text)}
            placeholder='Téléphone'
            keyboardType='phone-pad'
          />
          <TextInput
            style={styles.input}
            value={editedProfile.email}
            onChangeText={text => handleChange('email', text)}
            placeholder='Email'
            keyboardType='email-address'
            autoCapitalize='none'
          />
          {/* Adresse si tu veux */}
          {isSaving ? (
            <ActivityIndicator size='large' color='#007AFF' />
          ) : (
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Enregistrer</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)'
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '80%'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 10
  },
  closeIcon: {
    padding: 5
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 15
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10
  },
  avatarButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%'
  },
  avatarButton: {
    backgroundColor: '#1EAE4B',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5
  },
  avatarButtonText: {
    color: '#fff',
    fontSize: 12
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10
  },
  saveButton: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold'
  }
})

export default ProfileEditScreen
