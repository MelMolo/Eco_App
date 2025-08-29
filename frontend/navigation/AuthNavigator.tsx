import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import LoginScreen from '../screens/Auth/LoginScreen'
import Login2Screen from '../screens/Auth/Login2Screen'
import RegisterScreen from '../screens/Auth/RegisterScreen'
import ForgotPasswordScreen from '../screens/Auth/ForgotPasswordScreen'
import PinCode from '../screens/Auth/PinCode'
import OnboardingScreen from '../screens/OnboardingScreen'
import HomeScreen from '../screens/Auth/HomeScreen'
import SettingScreen from '../screens/Auth/SettingScreen'
import NotificationScreen from '../screens/Auth/NotificationScreen'
import ApprenezRecyclez from '../screens/ApprenezRecyclez'
import HomeCollScreen from '../screens/Auth/HomeCollScreen'
import HomeEtsScreen from '../screens/Auth/HomeEtsScreen'
import HomeGest from '../screens/Auth/HomeGest'
import HomeRecyc from '../screens/Auth/HomeRecyc'
import HomeRec from '../components/HomeRec'
import DeclarationListScreen from '../screens/NewWasteDeclaration'
import WasteDeclarationListScreen from '../screens/DeclarationsList'
import DeclareWasteScreen from '../screens/DeclareWasteScreen'
import DemandesScreen from '../screens/DemandesCollecte'
import ManageInventoryScreen from '../screens/ManageInventory'
import DechetsScreen from '../screens/DepotDechetScreen'
import CreateUserScreen from '../screens/Auth/CreateUserScreen'
import AdminDashboard from '../screens/Auth/DashboardScreen'
import UpdateUser from '../screens/UpdateUser'
import SetPassword from '../screens/SetPassword'
import { User } from '../api/axios'


// Déclaration des noms d'écrans
export type AuthStackParamList = {
  Onboarding: undefined
  Login: undefined
  Login2: undefined
  Register: undefined
  ForgotPassword: undefined
  PinCode: { email: string }
  Home: undefined
  Setting: undefined
  Notification: undefined
  ApprenezRecyclez: undefined
  HomeColl: undefined
  HomeEts: undefined
  HomeGest: undefined
  HomeRecyc: undefined
  HomeRec: undefined
  DeclarationList: undefined
  WasteDeclarationList: undefined
  DeclareWaste: undefined
  ManageInventory: undefined
  Demandes: undefined
  Dechets: undefined
  CreateUser: undefined
  Dashboard: undefined
  UpdateUser: { user: User }
  SetPassword: { token: string; email: string }

}

const Stack = createNativeStackNavigator<AuthStackParamList>()

export default function AuthNavigator () {
  return (
    <Stack.Navigator
      initialRouteName='Onboarding'
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name='Onboarding' component={OnboardingScreen} />
      <Stack.Screen name='CreateUser' component={CreateUserScreen} />
      <Stack.Screen name='Login' component={LoginScreen} />
      <Stack.Screen name='Login2' component={Login2Screen} />
      <Stack.Screen name='Register' component={RegisterScreen} />
      <Stack.Screen name='ForgotPassword' component={ForgotPasswordScreen} />
      <Stack.Screen name='PinCode' component={PinCode} />
      <Stack.Screen name='Home' component={HomeScreen} />
      <Stack.Screen name='Dashboard' component={AdminDashboard} />
      <Stack.Screen name='Setting' component={SettingScreen} />
      <Stack.Screen name='Notification' component={NotificationScreen} />
      <Stack.Screen name='ApprenezRecyclez' component={ApprenezRecyclez} />
      <Stack.Screen name='HomeColl' component={HomeCollScreen} />
      <Stack.Screen name='HomeEts' component={HomeEtsScreen} />
      <Stack.Screen name='HomeGest' component={HomeGest} />
      <Stack.Screen name='HomeRecyc' component={HomeRecyc} />
      <Stack.Screen name='HomeRec' component={HomeRec} />
      <Stack.Screen name='DeclarationList' component={DeclarationListScreen} />
      <Stack.Screen name='WasteDeclarationList' component={WasteDeclarationListScreen} />
      <Stack.Screen name='DeclareWaste' component={DeclareWasteScreen} />
      <Stack.Screen name='ManageInventory' component={ManageInventoryScreen} />
      <Stack.Screen name='Demandes' component={DemandesScreen} />
      <Stack.Screen name='Dechets' component={DechetsScreen} />
      <Stack.Screen name='UpdateUser' component={UpdateUser} />
      <Stack.Screen name='SetPassword' component={SetPassword} />


    </Stack.Navigator>
  )
}
