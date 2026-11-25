import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { formatPrice } from "../components/DrinkCard";
import { RootStackParamList } from "../navigations/Types";
import { DRINKS } from "../data/Drinks";
import { addToCart, CartState, removeFromCart } from "../store/cartSlice";

type Props = NativeStackScreenProps<RootStackParamList, "Detail">;

export default function DetailScreen({ route }: Props) {
  const { id } = route.params;
  const drink = DRINKS.find((d) => d.id === id);
  const dispatch = useDispatch();
  const inCart = useSelector((s: { cart: CartState }) =>
    s.cart.items.some((i) => i.id === id),
  );

  if (!drink)
    return <Text style={styles.notFound}>Không tìm thấy đồ uống.</Text>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: drink.image }} style={styles.image} />
      <Text style={styles.name}>{drink.name}</Text>
      <Text style={styles.line}>Danh mục: {drink.category}</Text>
      <Text style={styles.price}>{formatPrice(drink.price)}</Text>
      <Text style={styles.line}>⭐ {drink.rating.toFixed(1)}</Text>
      <Text style={styles.line}>
        Trạng thái: {drink.isAvailable ? "✅ Còn hàng" : "❌ Hết hàng"}
      </Text>

      <TouchableOpacity
        style={[styles.btn, inCart && styles.btnRemove]}
        onPress={() =>
          inCart
            ? dispatch(removeFromCart(drink.id))
            : dispatch(addToCart(drink))
        }
      >
        <Text style={styles.btnText}>
          {inCart ? "Xóa khỏi giỏ" : "Thêm vào giỏ"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: "center" },
  image: { width: "100%", maxWidth: 400, aspectRatio: 1, borderRadius: 12 },
  name: { fontSize: 24, fontWeight: "800", marginTop: 12, color: "#4e342e" },
  line: { fontSize: 16, marginTop: 6, color: "#333" },
  price: { fontSize: 20, marginTop: 6, color: "#d84315", fontWeight: "700" },
  btn: {
    marginTop: 20,
    backgroundColor: "#6d4c41",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  btnRemove: { backgroundColor: "#c62828" },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  notFound: { padding: 20, fontSize: 16 },
});
