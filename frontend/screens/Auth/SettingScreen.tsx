import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  Switch,
  Image,
  Modal,
  TextInput,
  TouchableOpacity,
  Alert
} from 'react-native'
import { IconButton } from 'react-native-paper'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import { useNavigation } from '@react-navigation/native'
import ModalSelector from 'react-native-modal-selector'
import AsyncStorage from '@react-native-async-storage/async-storage'
import ProfileEditScreen from '../../components/ProfileEditScreen'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { AuthStackParamList } from '../../navigation/AuthNavigator'
import { ProfileData } from '../../types/profile'
import { getProfile, updateProfile, changePassword } from '../../api/axios'

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>

type Field = 'address' | 'language' | 'password'

type ItemProps = {
  icon: string
  label: string
  value: string
  editable?: boolean
  rightComponent?: React.ReactNode
  onEdit?: () => void
}

const SettingScreen = () => {
  const [modalVisible, setModalVisible] = useState(false)
  const [profileModalVisible, setProfileModalVisible] = useState(false)
  const [fieldToEdit, setFieldToEdit] = useState<Field | null>(null)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [formValues, setFormValues] = useState({
    address: 'Fougerol',
    language: 'English',
    password: ''
  })
  const [inputValue, setInputValue] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [profileData, setProfileData] = useState<ProfileData>({
    userId: '',
    fullName: 'Mélissa Molo',
    phone: '698 100 723',
    email: 'melissandjodo@gmail.com',
    avatar: undefined,
    address: 'Fougerol',
    language: 'English',
    notificationsEnabled: true
  })
  const [userId, setUserId] = useState<string | null>(null)

  const navigation = useNavigation<NavigationProp>()

  // Charger le profil au montage
  useEffect(() => {
    const initialize = async () => {
      try {
        const storedUserId = await AsyncStorage.getItem('userId')
        if (!storedUserId) {
          Alert.alert('Erreur', 'Utilisateur non connecté.')
          navigation.navigate('Login')
          return
        }
        setUserId(storedUserId)
        const profile = await getProfile(storedUserId)
        setProfileData({ ...profile, userId: storedUserId })
        setProfileData(profile)
        setFormValues({
          address: profile.address,
          language: profile.language,
          password: ''
        })
        setNotificationsEnabled(profile.notificationsEnabled)
      } catch (error) {
        console.error('Error loading profile:', error)
        Alert.alert('Erreur', 'Impossible de charger le profil.')
      }
    }
    initialize()
  }, [navigation])

  const toggleNotifications = async () => {
    if (!userId) return
    try {
      const newValue = !notificationsEnabled
      setNotificationsEnabled(newValue)
      const formData = new FormData()
      formData.append('notificationsEnabled', newValue.toString())
      const updatedProfile = await updateProfile(userId, formData)
      setProfileData(updatedProfile)
    } catch (error) {
      console.error('Error updating notifications:', error)
      Alert.alert('Erreur', 'Impossible de mettre à jour les notifications.')
      setNotificationsEnabled(!notificationsEnabled) // Revert
    }
  }

  const openModal = (field: Field) => {
    setFieldToEdit(field)
    if (field === 'password') {
      setInputValue('')
      setNewPassword('')
      setConfirmPassword('')
    } else {
      setInputValue(formValues[field])
    }
    setModalVisible(true)
  }

  const closeModal = () => {
    setModalVisible(false)
    setFieldToEdit(null)
  }

  const handleSave = async () => {
    if (!userId) return
    try {
      if (fieldToEdit === 'password') {
        if (newPassword !== confirmPassword) {
          Alert.alert('Erreur', 'Les mots de passe ne correspondent pas.')
          return
        }
        await changePassword(userId, {
          oldPassword: inputValue,
          newPassword
        })
        setFormValues(prev => ({ ...prev, password: newPassword }))
      } else if (fieldToEdit) {
        const formData = new FormData()
        formData.append(fieldToEdit, inputValue)
        const updatedProfile = await updateProfile(userId, formData)
        setProfileData(updatedProfile)
        setFormValues(prev => ({ ...prev, [fieldToEdit]: inputValue }))
      }
      closeModal()
    } catch (error) {
      console.error('Error saving changes:', error)
      Alert.alert('Erreur', 'Impossible d’enregistrer les modifications.')
    }
  }

  const handleProfileUpdate = (updatedProfile?: ProfileData) => {
    if (updatedProfile) {
      setProfileData(updatedProfile)
    }
    setProfileModalVisible(false)
  }

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('userId')
      await AsyncStorage.removeItem('token')
      navigation.navigate('Onboarding')
    } catch (error) {
      console.error('Error during logout:', error)
      Alert.alert('Erreur', 'Impossible de se déconnecter.')
    }
  }

  const languageOptions = [
    { key: 'fr', label: 'Français' },
    { key: 'en', label: 'English' }
  ]

  const Item = ({
    icon,
    label,
    value,
    editable,
    rightComponent,
    onEdit
  }: ItemProps) => (
    <View style={styles.item}>
      <Icon name={icon} size={24} style={styles.itemIcon} />
      <View style={styles.itemText}>
        <Text style={styles.itemLabel}>{label}</Text>
        <Text style={styles.itemValue}>{value}</Text>
      </View>
      {editable && (
        <Icon
          name='pencil'
          size={18}
          style={styles.editSmall}
          onPress={onEdit}
        />
      )}
      {rightComponent}
    </View>
  )

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <IconButton
          icon='arrow-left'
          onPress={() => navigation.navigate('Home')}
        />
        <View style={styles.avatarContainer}>
          <Image
            source={
              profileData.avatar
                ? { uri: profileData.avatar }
                : require('../../assets/images/user.jpg')
            }
            style={styles.avatar}
          />
          <TouchableOpacity onPress={() => setProfileModalVisible(true)}>
            <Icon name='pencil' size={16} style={styles.editIcon} />
          </TouchableOpacity>
        </View>
        <Text style={styles.fullName}>{profileData.fullName}</Text>
        <Text style={styles.phone}>{profileData.phone}</Text>
        <Text style={styles.email}>{profileData.email}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Compte</Text>
        <Item
          icon='account-box'
          label='Adresse'
          value={formValues.address}
          editable
          onEdit={() => openModal('address')}
        />
        <Item
          icon='lock'
          label='Mot de passe'
          value='**********'
          editable
          onEdit={() => openModal('password')}
        />
        <View style={{ marginTop: 10 }}>
          <ModalSelector
            data={languageOptions}
            initValue={formValues.language}
            onChange={async option => {
              if (!userId) return
              try {
                const formData = new FormData()
                formData.append('language', option.label)
                const updatedProfile = await updateProfile(userId, formData)
                setProfileData(updatedProfile)
                setFormValues(prev => ({ ...prev, language: option.label }))
              } catch (error) {
                console.error('Error updating language:', error)
                Alert.alert('Erreur', 'Impossible de mettre à jour la langue.')
              }
            }}
            accessible={true}
            cancelText='Annuler'
          >
            <Item
              icon='web'
              label='Langue'
              value={formValues.language}
              editable={false}
            />
          </ModalSelector>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Confidentialité & Sécurité</Text>
        <Item
          icon='shield-account'
          label='Confidentialité'
          value='Partage & visibilité'
        />
        <Item
          icon='bell'
          label='Notifications'
          value='Activer/Désactiver les notifications'
          rightComponent={
            <Switch
              value={notificationsEnabled}
              onValueChange={toggleNotifications}
            />
          }
        />
        <TouchableOpacity onPress={handleLogout} style={styles.logout}>
          <Icon name='logout' size={24} color='#000000ff' />
          <Text style={styles.textstyle}>Se déconnecter</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={modalVisible} transparent animationType='slide'>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Modifier {fieldToEdit}</Text>
            {fieldToEdit === 'password' ? (
              <>
                <TextInput
                  value={inputValue}
                  onChangeText={setInputValue}
                  placeholder='Ancien mot de passe'
                  style={styles.input}
                  secureTextEntry
                />
                <TextInput
                  value={newPassword}
                  onChangeText={setNewPassword}
                  placeholder='Nouveau mot de passe'
                  style={styles.input}
                  secureTextEntry
                />
                <TextInput
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder='Confirmer le nouveau mot de passe'
                  style={styles.input}
                  secureTextEntry
                />
              </>
            ) : (
              <TextInput
                value={inputValue}
                onChangeText={setInputValue}
                placeholder={`Entrer ${fieldToEdit}`}
                style={styles.input}
              />
            )}
            <View style={styles.modalButtons}>
              <TouchableOpacity onPress={closeModal} style={styles.modalButton}>
                <Text style={styles.textred}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleSave} style={styles.modalButton}>
                <Text style={styles.textgreen}>Enregistrer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <ProfileEditScreen
        initialProfile={profileData}
        onClose={handleProfileUpdate}
        visible={profileModalVisible}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    marginTop: 20
  },
  header: {
    alignItems: 'center',
    marginBottom: 20
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 10
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#ccc'
  },
  editIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 2
  },
  fullName: {
    fontWeight: 'bold',
    fontSize: 18
  },
  phone: {
    fontSize: 14,
    color: '#333'
  },
  email: {
    fontStyle: 'italic',
    fontSize: 14
  },
  textgreen: {
    color: '#0a0'
  },
  textred: {
    color: '#bd0e0eff'
  },
  section: {
    marginVertical: 15,
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#f5f5f5',
    elevation: 3
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10,
    fontStyle: 'italic'
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12
  },
  itemIcon: {
    marginRight: 10
  },
  itemText: {
    flex: 1
  },
  itemLabel: {
    fontSize: 14,
    fontWeight: '600'
  },
  itemValue: {
    fontSize: 13,
    color: '#555'
  },
  editSmall: {
    marginLeft: 10
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)'
  },
  modalContent: {
    margin: 20,
    padding: 20,
    borderRadius: 10,
    backgroundColor: '#fff'
  },
  modalTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10
  },
  logout: {
    flexDirection: 'row',
    paddingRight: 20,
    marginLeft: 1,
    padding: 0
  },
  textstyle: {
    fontWeight: 'bold',
    paddingLeft: 12
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  modalButton: {
    padding: 10
  }
})

export default SettingScreen
