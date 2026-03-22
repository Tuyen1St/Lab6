import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import api from "../api/api";

export default function CustomersScreen({ navigation }) {
  const [customers, setCustomers] = useState([]);
  const fetchCustomers = async () => {
    try {
      const { data } = await api.get("/customers");
      setCustomers(data);
    } catch (e) {
      console.warn("fetch customers:", e.message);
    }
  };

  useEffect(() => {
    const unsub = navigation.addListener("focus", fetchCustomers);
    fetchCustomers();
    return unsub;
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => { }}>
      <Text style={styles.title}>Customer: {item.name}</Text>
      <Text>Phone: {item.phone}</Text>
      <Text>Total money: <Text style={{ color: "#ff4d79" }}>{item.totalMoney ?? 0} đ</Text></Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <FlatList
        data={customers}
        keyExtractor={(i) => i._id ?? String(i.id)}
        renderItem={renderItem}
      />
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("AddCustomerScreen")}
      >
        <Text style={{ color: "#fff", fontSize: 24 }}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 8, padding: 12, borderWidth: 1, marginBottom: 10 },
  title: { fontWeight: "700" },
  fab: { position: "absolute", right: 20, bottom: 20, backgroundColor: "#e91e63", width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center" }
});
