import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

// ---- Types ----
interface Dechet {
  id_dechet: number;
  nom: string;
  type: string;
  recyclable: boolean;
  createdAt: string;
  updatedAt: string;
}

// ---- Icônes selon le type de déchet ----
const getIcon = (nom: string) => {
  switch (nom.toLowerCase()) {
    case "plastic":
      return <Icon name="bottle-soda" size={28} color="#4a90e2" />;
    case "glass":
      return <Icon name="glass-fragile" size={28} color="#50c878" />;
    case "paper":
      return <Icon name="file-document-outline" size={28} color="#9b59b6" />;
    case "organic":
      return <Icon name="leaf" size={28} color="#8b4513" />;
    default:
      return <Icon name="recycle" size={28} color="gray" />;
  }
};

// ---- Composant principal ----
const ManageInventoryScreen: React.FC = () => {
  const [dechets, setDechets] = useState<Dechet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDechets = async () => {
      try {
        const res = await axios.get<Dechet[]>(
          "http://localhost:3000/api/dechets" // change si ton backend est sur un autre host/port
        );
        setDechets(res.data);
      } catch (error) {
        console.error("Erreur de récupération :", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDechets();
  }, []);

  if (loading)
    return <ActivityIndicator size="large" style={{ marginTop: 20 }} />;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Inventaire</Text>
      </View>

      <FlatList
        data={dechets}
        keyExtractor={(item) => item.id_dechet.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.left}>
              {getIcon(item.nom)}
              <View style={{ marginLeft: 10 }}>
                <Text style={styles.title}>{item.nom}</Text>
                <Text style={styles.subtitle}>{item.type}</Text>
              </View>
            </View>
            <Text style={styles.time}>
              {new Date(item.createdAt).toLocaleTimeString()}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

export default ManageInventoryScreen;

// ---- Styles ----
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    backgroundColor: "limegreen",
    padding: 15,
    alignItems: "center",
  },
  headerText: { fontSize: 20, fontWeight: "bold", color: "white" },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  left: { flexDirection: "row", alignItems: "center" },
  title: { fontWeight: "bold", fontSize: 16 },
  subtitle: { color: "gray", fontSize: 13 },
  time: { fontSize: 12, color: "gray" },
});
