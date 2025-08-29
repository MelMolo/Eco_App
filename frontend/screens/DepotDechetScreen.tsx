// screens/DechetsScreen.tsx
import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import axios from "axios";

type Dechet = {
  id_dechet?: number;
  nom: string;
  type: string;
  recyclable: boolean;
  quantite?: number; // champ côté front seulement
};

export default function DechetsScreen() {
  const [dechets, setDechets] = useState<Dechet[]>([]);

  useEffect(() => {
    // Charger les déchets depuis le backend
    axios.get("http://localhost:3000/dechets") // adapte ton URL
      .then(res => setDechets(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleDeposer = (item: Dechet) => {
    if (!item.quantite || item.quantite <= 0) {
      alert("Veuillez saisir une quantité valide");
      return;
    }

    axios.post("http://localhost:3000/dechets", {
      nom: item.nom,
      type: item.type,
      recyclable: item.recyclable,
      quantite: item.quantite
    })
    .then(() => alert("Déchet déposé avec succès !"))
    .catch(err => console.error(err));
  };

  const renderItem = ({ item, index }: { item: Dechet; index: number }) => (
    <View style={styles.row}>
      <Text style={styles.label}>Type :</Text>
      <TextInput
        style={styles.input}
        value={item.type}
        onChangeText={(text) => {
          const updated = [...dechets];
          updated[index].type = text;
          setDechets(updated);
        }}
      />
      <TouchableOpacity onPress={() => handleDeposer(item)}>
        <Text style={styles.deposer}>Déposer</Text>
      </TouchableOpacity>

      <Text style={styles.label}>Quantité :</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={item.quantite ? String(item.quantite) : ""}
        onChangeText={(text) => {
          const updated = [...dechets];
          updated[index].quantite = Number(text);
          setDechets(updated);
        }}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Déchets</Text>
      <FlatList
        data={dechets}
        renderItem={renderItem}
        keyExtractor={(item, idx) => item.id_dechet?.toString() || idx.toString()}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    padding: 16,
    backgroundColor: "#1ED760",
    color: "#fff",
  },
  row: { padding: 12 },
  label: { fontSize: 14, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    paddingHorizontal: 8,
    marginVertical: 6,
    height: 40,
  },
  deposer: {
    color: "blue",
    fontWeight: "bold",
    marginVertical: 4,
  },
  separator: {
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
});
