import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import {
  CartState,
  removeFromCart,
  selectCartCount,
  selectCartTotal,
} from "../stores/cartSlice";
import { formatPrice } from "../components/DrinkCard";

const CartScreens = () => {
  const items = useSelector((state: { cart: CartState }) => state.cart.items);
  const total = useSelector(selectCartTotal);
  const count = useSelector(selectCartCount);
  const dispatch = useDispatch();
  return (
    <SafeAreaView>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              margin: 10,
            }}
          >
            <Text style={{ color: "blue", fontSize: 20 }}>{item.name}</Text>
            <Text style={{ color: "red", fontSize: 20 }}>
              {formatPrice(item.price)}
            </Text>
            <View>
              <TouchableOpacity
                onPress={() => dispatch(removeFromCart(item.id))}
                style={{
                  backgroundColor: "red",
                  paddingHorizontal: 10,
                  borderRadius: 10,
                }}
              >
                <Text>xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          margin: 10,
          marginTop: 50,
        }}
      >
        <Text style={{ color: "blue", fontSize: 20 }}>Số lượng</Text>
        <Text style={{ color: "red", fontSize: 20 }}>{count} sp</Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          margin: 10,
        }}
      >
        <Text style={{ color: "blue", fontSize: 20 }}>Tổng</Text>
        <Text style={{ color: "red", fontSize: 20 }}>{formatPrice(total)}</Text>
      </View>
    </SafeAreaView>
  );
};

export default CartScreens;

const styles = StyleSheet.create({});
