import React, { useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

const DeclareWaste: React.FC = () => {
  const [responsable, setResponsable] = useState("");
  const [espace, setEspace] = useState("");
  const [pointsDepot, setPointsDepot] = useState("");

  const handleCancel = () => {
    setResponsable("");
    setEspace("");
    setPointsDepot("");
  };

  const handleSubmit = () => {
    const data = {
      responsable,
      espace,
      pointsDepot,
    };
    console.log("Dépôt déclaré:", data);
    // Ici tu peux faire un appel API
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Déclarer un dépôt de déchets</Text>

      <ScrollView style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nom du responsable"
          value={responsable}
          onChangeText={setResponsable}
          placeholderTextColor="#999"
        />

        <TextInput
          style={styles.input}
          placeholder="Espace"
          value={espace}
          onChangeText={setEspace}
          placeholderTextColor="#999"
        />

        <TextInput
          style={styles.input}
          placeholder="Points dépôt"
          value={pointsDepot}
          onChangeText={setPointsDepot}
          placeholderTextColor="#999"
        />

        <ScrollView style={styles.buttonRow}>
          <TouchableOpacity style={[styles.button, styles.cancel]} onPress={handleCancel}>
            <Text style={styles.buttonText}>Annuler</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.validate]} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Valider</Text>
          </TouchableOpacity>
        </ScrollView>
      </ScrollView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 20,
    color: "#000",
  },
  form: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    marginBottom: 20,
    paddingVertical: 8,
    fontSize: 16,
    color: "#333",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    marginHorizontal: 5,
    borderRadius: 20,
    alignItems: "center",
  },
  cancel: {
    backgroundColor: "red",
  },
  validate: {
    backgroundColor: "green",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default DeclareWaste;
