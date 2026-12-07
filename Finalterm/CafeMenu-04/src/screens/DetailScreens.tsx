import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { RootStackParamList } from "../../App";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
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
      <Text style={{ color: "blue", marginTop: 5 }}>
        Không tìm thấy đồ uống.
      </Text>
    );
  return (
    <View>
      <Image source={{ uri: drink.image }} style={styles.image} />
      <View style={[styles.info]}>
        <Text style={styles.name}>{drink.name}</Text>
        <Text style={styles.meta}>Danh mục: {drink.category}</Text>
        <Text style={styles.price}>Giá: {formatPrice(drink.price)}</Text>
        <Text style={styles.meta}>Đánh giá: {drink.rating} ⭐</Text>
        <Text style={styles.meta}>
          Trạng thái: {drink.isAvailable ? "Còn ✅" : "Hết ❌"}
        </Text>
      </View>
      <TouchableOpacity
        style={[
          {
            backgroundColor: "blue",
            paddingHorizontal: 10,
            borderRadius: 10,
            paddingVertical: 5,
          },
          addCart && { backgroundColor: "red" },
        ]}
        onPress={() =>
          addCart
            ? dispatch(removeFromCart(drink.id))
            : dispatch(addToCart(drink))
        }
      >
        <Text style={{ color: "white", textAlign: "center", marginTop: 5 }}>
          {addCart ? "Xóa khỏi giỏ hàng" : "Thêm vào giỏ hàng"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default DetailScreens;

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: 400,
  },

  info: {
    flex: 1,
    marginLeft: 12,
  },

  name: { fontSize: 15, fontWeight: "bold", color: "blue" },
  price: { fontSize: 15, fontWeight: "bold", color: "red" },
  meta: { fontSize: 15, fontWeight: "bold", color: "black" },
});
