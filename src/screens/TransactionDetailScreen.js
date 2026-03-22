import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import api from "../api/api";

export default function TransactionDetailScreen({ route }) {
  const { id } = route.params;
  const [tx, setTx] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/transactions/${id}`);
        setTx(data);
      } catch (e) {
        console.warn(e.message);
      }
    })();
  }, [id]);

  if (!tx)
    return (
      <View style={styles.loading}>
        <Text>Loading...</Text>
      </View>
    );

  const formatPrice = (price) =>
    price?.toLocaleString("vi-VN") + " đ" ?? "0 đ";

  return (
    <ScrollView style={styles.container}>
      {/* General Information Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>General Information</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Transaction code:</Text>
          <Text style={styles.value}>{tx.code ?? tx.id}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Customer:</Text>
          <Text style={styles.value}>
            {tx.customer?.name} – {tx.customer?.phone}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Creation time:</Text>
          <Text style={styles.value}>
            {tx.createdAt
              ? new Date(tx.createdAt).toLocaleString()
              : "-"}
          </Text>
        </View>
      </View>

      {/* Services List Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Services List</Text>
        {tx.services?.map((s, i) => (
          <View key={i} style={styles.serviceRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.serviceName}>{s.name}</Text>
            </View>
            <View style={styles.serviceRight}>
              <Text style={styles.serviceQuantity}>
                Quantity: x{s.quantity ?? 1}
              </Text>
              <Text style={styles.servicePrice}>
                {formatPrice(s.price)}
              </Text>
            </View>
          </View>
        ))}

        {/* Total before discount */}
        <View style={styles.row}>
          <Text style={styles.label}>Total (before discount):</Text>
          <Text style={styles.value}>
            {formatPrice(tx.priceBeforePromotion)}
          </Text>
        </View>
      </View>

      {/* Cost Summary Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Cost</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Amount of money:</Text>
          <Text style={styles.value}>{formatPrice(tx.priceBeforePromotion)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Discount:</Text>
          <Text style={styles.value}>-{formatPrice(tx.priceBeforePromotion - tx.price)}</Text>
        </View>

        {/* Total Payment Row */}
        <View style={[styles.row, styles.totalPaymentRow]}>
          <Text style={[styles.label, { fontWeight: "700" }]}>Total payment:</Text>
          <Text style={[styles.totalPayment]}>
            {formatPrice(tx.price)}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: "#f7f7f7",
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 0.5,
    borderColor: "#ddd",
  },
  cardTitle: {
    fontWeight: "700",
    marginBottom: 8,
    fontSize: 16,
    color: "#ff4d79",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  label: {
    color: "#999",
    fontSize: 14,
  },
  value: {
    fontSize: 14,
    fontWeight: "600",
  },
  serviceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    borderBottomWidth: 0.3,
    borderBottomColor: "#eee",
    paddingBottom: 4,
  },
  serviceRight: {
    alignItems: "flex-end",
    marginLeft: 8,
  },
  serviceName: {
    fontSize: 14,
    flexShrink: 1,
  },
  serviceQuantity: {
    fontSize: 13,
    color: "#333",
  },
  servicePrice: {
    fontSize: 13,
    color: "#333",
    fontWeight: "600",
  },
  totalPaymentRow: {
    borderTopWidth: 0.5,
    borderTopColor: "#ccc",
    paddingTop: 8,
    marginTop: 8,
    color: "black",
  },
  totalPayment: {
    color: "#ff4d79",
    fontWeight: "bold",
    fontSize: 18,
  },
});
