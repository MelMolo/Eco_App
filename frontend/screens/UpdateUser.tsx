// src/screens/UpdateUser.tsx
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../navigation/AuthNavigator';
import { updateUser, UpdateUserData, User } from "../api/axios";

type Props = NativeStackScreenProps<AuthStackParamList, 'UpdateUser'>;

const UpdateUser: React.FC<Props> = ({ route, navigation }) => {
  const user: User = route.params.user;

  const [fullName, setFullName] = useState<string>(user.fullName);
  const [email, setEmail] = useState<string>(user.email);
  const [phone, setPhone] = useState<string>(user.phone);
  const [loading, setLoading] = useState<boolean>(false);

  const handleUpdate = async () => {
    const data: UpdateUserData = { fullName, email, phone };
    setLoading(true);
    try {
      const updatedUser = await updateUser(user.id_utilisateur.toString(), data);
      Alert.alert("Succès", "Utilisateur mis à jour !");

      // On revient au Dashboard
      navigation.goBack();
    } catch (error) {
      console.error("Erreur mise à jour:", error);
      Alert.alert("Erreur", "Impossible de mettre à jour l'utilisateur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nom complet</Text>
      <TextInput
        style={styles.input}
        value={fullName}
        onChangeText={setFullName}
        placeholder="Nom complet"
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        placeholder="Email"
      />

      <Text style={styles.label}>Téléphone</Text>
      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        placeholder="Téléphone"
      />

      <TouchableOpacity
        style={[styles.button, loading && { opacity: 0.6 }]}
        onPress={handleUpdate}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Mise à jour..." : "Mettre à jour"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default UpdateUser;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "white",
    marginTop: 50,
  },
  label: {
    fontWeight: "bold",
    marginTop: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
