import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../navigation/AuthNavigator";
import { setPassword } from "../api/axios";
import * as Linking from "expo-linking";

type Props = NativeStackScreenProps<AuthStackParamList, "SetPassword">;

const SetPassword: React.FC<Props> = ({ route, navigation }) => {
  const [token, setToken] = useState(route.params?.token || "");
  const [email, setEmail] = useState(route.params?.email || "");

  const [password, setPasswordInput] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // ✅ Récupérer les paramètres si l'écran est ouvert via un deep link
  useEffect(() => {
    const getInitialUrl = async () => {
      const url = await Linking.getInitialURL();
      if (url) {
        const parsed = Linking.parse(url);
        if (parsed.queryParams?.token && parsed.queryParams?.email) {
          setToken(parsed.queryParams.token as string);
          setEmail(parsed.queryParams.email as string);
        }
      }
    };
    getInitialUrl();
  }, []);

  const handleSetPassword = async () => {
    if (password !== confirmPassword) {
      Alert.alert("Erreur", "Les mots de passe ne correspondent pas.");
      return;
    }

    try {
      await setPassword(token, email, password);
      Alert.alert("Succès", "Mot de passe défini avec succès !");
      navigation.navigate("Login");
    } catch (error: any) {
      console.error(error.response?.data || error.message);
      Alert.alert("Erreur", error.response?.data?.message || "Impossible de définir le mot de passe.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Définir un nouveau mot de passe</Text>

      <Text style={{ textAlign: "center", marginBottom: 10 }}>
        {email ? `Compte : ${email}` : "Chargement du lien..."}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nouveau mot de passe"
        secureTextEntry
        value={password}
        onChangeText={setPasswordInput}
      />

      <TextInput
        style={styles.input}
        placeholder="Confirmer le mot de passe"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleSetPassword}>
        <Text style={styles.buttonText}>Valider</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SetPassword;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "white" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "white", fontWeight: "bold" },
});
