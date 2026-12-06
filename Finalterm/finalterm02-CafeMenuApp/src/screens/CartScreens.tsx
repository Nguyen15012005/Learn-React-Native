import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";
import { formatPrice } from "../components/DrinkCard";
import { CartState, selectCartTotal } from "../stores/cartSlice";

export default function CartScreen() {
  const items = useSelector((s: { cart: CartState }) => s.cart.items);
  const total = useSelector(selectCartTotal);

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{formatPrice(item.price)}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Giỏ hàng trống.</Text>}
      />
      <Text style={styles.total}>Tổng: {formatPrice(total)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fdf6ee" },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e0d6cc",
  },
  name: { fontSize: 16, color: "#3e2723" },
  price: { fontSize: 16, color: "#d84315", fontWeight: "600" },
  empty: { textAlign: "center", marginTop: 30, fontSize: 16, color: "#777" },
  total: {
    fontSize: 20,
    fontWeight: "800",
    textAlign: "right",
    paddingTop: 12,
  },
});
