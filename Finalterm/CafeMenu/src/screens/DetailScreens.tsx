import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { DRINKS } from "../data/Drinks";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, CartState, removeFromCart } from "../stores/cartSlice";
import { formatPrice } from "../components/DrinkCard";
type Props = NativeStackScreenProps<RootStackParamList, "Detail">;

const DetailScreens = ({ route }: Props) => {
  const { id } = route.params;
  const drink = DRINKS.find((d) => d.id === id);
  const dispatch = useDispatch();
  const addCart = useSelector((state: { cart: CartState }) =>
    state.cart.items.some((i) => i.id === id),
  );

  if (!drink)
    return (
      <Text
        style={{
          marginBottom: 8,
          color: "orange",
          fontWeight: "bold",
          textAlign: "center",
          fontSize: 30,
        }}
      >
        Không tìm thấy đồ uống
      </Text>
    );
  return (
    <ScrollView style={{ paddingHorizontal: 10 }}>
      <View>
        <Image source={{ uri: drink.image }} style={styles.image} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>Tên món: {drink.name}</Text>
        <Text style={styles.text}>Danh mục: {drink.category}</Text>
        <Text style={styles.price}>Giá: {formatPrice(drink.price)}</Text>
        <Text style={styles.text}>Đánh giá: {drink.rating} ⭐</Text>
        <Text style={styles.text}>
          Trạng thái: {drink.isAvailable ? "Còn ✅" : "Đã hết ❌"}
        </Text>
      </View>
      <TouchableOpacity
        style={[
          {
            backgroundColor: "blue",
            width: 200,
            padding: 5,
            height: 30,
            borderRadius: 5,
            marginLeft: 90,
            marginTop: 10,
          },
          addCart && { backgroundColor: "red" },
        ]}
        onPress={() =>
          addCart
            ? dispatch(removeFromCart(drink.id))
            : dispatch(addToCart(drink))
        }
      >
        <Text style={{ textAlign: "center", color: "white" }}>
          {addCart ? "Xóa khỏi giỏ hàng" : "Thêm vào giỏ hàng"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default DetailScreens;

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: 400,
  },

  ratingBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#fff",
    padding: 4,
    borderRadius: 8,
  },
  ratingBadgeText: {
    color: "red",
    fontSize: 12,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },

  name: {
    fontSize: 25,
    fontWeight: "bold",
    color: "blue",
  },
  text: {
    fontSize: 15,
    color: "gray",
  },
  price: {
    fontSize: 15,
    color: "red",
  },
});
