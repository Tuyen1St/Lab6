import React, { useEffect, useState } from "react";
import { View, FlatList, Text, TouchableOpacity, StyleSheet } from "react-native";
import api from "../api/api";

export default function TransactionsScreen({ navigation }) {
  const [txs, setTxs] = useState([]);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const { data } = await api.get("/transactions");
        setTxs(data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchTransactions();
  }, []);

  const renderItem = ({ item }) => {
    const createdAt = item?.createdAt
      ? new Date(item.createdAt).toLocaleString()
      : "-";

    const price = item?.price
      ? item.price.toLocaleString("vi-VN") + " đ"
      : "0 đ";

    const customerName = item?.customer?.name ?? "-";

    const services = item?.services?.map(
      (s) => `- ${s.name} x${s.quantity ?? 1}`
    ) ?? [];

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("TransactionDetailScreen", { id: item._id })}
      >
        <View style={styles.content}>
          <Text style={styles.topText}>
            {item?.id ?? "-"} - {createdAt}{" "}
            {item?.status === "cancelled" && (
              <Text style={{ color: "#ff4d79" }}>- Cancelled</Text>
            )}
          </Text>

          {services.map((s, index) => (
            <Text key={index} style={styles.serviceText}>
              {s}
            </Text>
          ))}

          <View style={styles.bottomRow}>
            <Text style={styles.customerText}>Customer: {customerName}</Text>
          </View>
        </View>

        <View style={styles.priceBox}>
          <Text style={styles.priceText}>{price}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={txs}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
    padding: 10,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 15,
    overflow: "hidden",
    borderWidth: 0.5,
    borderColor: "#ddd",
  },
  content: {
    flex: 1,
    padding: 10,
  },
  topText: {
    fontWeight: "bold",
    fontSize: 14,
    marginBottom: 5,
  },
  serviceText: {
    fontSize: 13,
    color: "#333",
    marginBottom: 2,
  },
  bottomRow: {
    borderTopWidth: 0.5,
    borderTopColor: "#ccc",
    marginTop: 5,
    paddingTop: 5,
  },
  customerText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#999",
  },
  priceBox: {
    width: 120,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
  },
  priceText: {
    color: "#ff4d79",
    fontWeight: "bold",
    fontSize: 14,
    textAlign: "center",
  },
});
