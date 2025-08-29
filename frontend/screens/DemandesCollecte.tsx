import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import axios from "axios";

type Collecte = {
  id_collecte: number;
  id_declaration: number;
  id_gestionnaire_entreprise: string;
  id_collecteur: string;
  date_collecte: string;
  statut: "pending" | "accepted" | "rejected";
};

export default function DemandesScreen() {
  const [collectes, setCollectes] = useState<Collecte[]>([]);

  useEffect(() => {
    fetchCollectes();
  }, []);

  const fetchCollectes = async () => {
    try {
      const res = await axios.get("http://localhost:3000/collectes");
      setCollectes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatut = async (id: number, statut: "accepted" | "rejected") => {
    try {
      await axios.put(`http://localhost:3000/collectes/${id}`, { statut });
      fetchCollectes();
    } catch (err) {
      console.error(err);
    }
  };

  const renderItem = ({ item }: { item: Collecte }) => (
    <View style={styles.card}>
      <Text style={styles.title}>Déclaration: {item.id_declaration}</Text>
      <Text>Collecteur: {item.id_collecteur}</Text>
      <Text>Date: {new Date(item.date_collecte).toLocaleString()}</Text>
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: "green" }]}
          onPress={() => updateStatut(item.id_collecte, "accepted")}
        >
          <Text style={styles.btnText}>✔</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: "red" }]}
          onPress={() => updateStatut(item.id_collecte, "rejected")}
        >
          <Text style={styles.btnText}>✖</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={styles.header}>Demandes de Collectes</Text>
      <FlatList
        data={collectes}
        keyExtractor={(item) => item.id_collecte.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  card: {
    backgroundColor: "#eafce7",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },
  title: { fontSize: 16, fontWeight: "600" },
  actions: { flexDirection: "row", marginTop: 10, gap: 10 },
  btn: {
    padding: 10,
    borderRadius: 8,
  },
  btnText: { color: "#fff", fontWeight: "bold" },
});
