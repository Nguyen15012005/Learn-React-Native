import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { RootStackParamList } from "../../App";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { DRINKS } from "../data/drinks";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, CartState, removeFromCart } from "../stores/cartSlice";
import { SafeAreaView } from "react-native-safe-area-context";
import { formatPrice } from "../components/DrinkCard";

type Props = NativeStackScreenProps<RootStackParamList, "Detail">;
const DetailScreens = ({ route }: Props) => {
  const { id } = route.params;
  const drink = DRINKS.find((d) => d.id === id);
  const dispatch = useDispatch();
  const addCart = useSelector((state: { cart: CartState }) =>
    state.cart.items.some((i) => i.id === id),
  );

  if (!drink) return <Text>Không có sản phẩm</Text>;
  return (
    <SafeAreaView>
      <View>
        <Image style={styles.image} source={{ uri: drink.image }} />
      </View>

      <View style={[styles.info]}>
        <Text style={{ fontSize: 20, color: "blue", fontWeight: "bold" }}>
          {drink.name}
        </Text>

        <Text style={{ fontSize: 15, color: "blue" }}>
          Danh mục: {drink.category}
        </Text>

        <Text style={{ fontSize: 15, color: "red" }}>
          Giá: {formatPrice(drink.price)}
        </Text>

        <Text style={{ fontSize: 15, color: "blue" }}>
          Đánh giá: {drink.rating}⭐
        </Text>
        <Text style={{ fontSize: 15, color: "blue" }}>
          Trạng thái: {drink.isAvailable ? "Còn ✅" : "Hết ❌"}
        </Text>
      </View>
      <TouchableOpacity
        onPress={() =>
          addCart
            ? dispatch(removeFromCart(drink.id))
            : dispatch(addToCart(drink))
        }
        style={[
          {
            backgroundColor: "lightblue",
            paddingHorizontal: 10,
            borderRadius: 10,
            width: 150,
            marginLeft: 90,
            padding: 10,
          },
          addCart && { backgroundColor: "red" },
        ]}
      >
        <Text>{addCart ? "Xoá khỏi giỏ hàng" : "Thêm vào giỏ hàng"}</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default DetailScreens;
const styles = StyleSheet.create({
  image: { width: "100%", height: 400 },
  imageTile: { width: "100%", aspectRatio: 1 },
  info: { flex: 1, marginLeft: 12 },
  infoTile: { marginLeft: 0, padding: 10, flex: 1, width: "100%" },
});
