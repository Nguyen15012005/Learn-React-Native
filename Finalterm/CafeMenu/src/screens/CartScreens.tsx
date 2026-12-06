import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  CartState,
  removeFromCart,
  selectCartTotal,
} from "../stores/cartSlice";
import { formatPrice } from "../components/DrinkCard";
import { DRINKS } from "../data/Drinks";

const CartScreens = () => {
  const items = useSelector((state: { cart: CartState }) => state.cart.items);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  return (
    <View>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              borderWidth: 1,
              borderRadius: 10,
              backgroundColor: "#fff",
              padding: 20,
              marginBottom: 5,
              borderColor: "lightblue",
              justifyContent: "space-between",
            }}
          >
            <Text
              style={{ marginBottom: 8, color: "blue", fontWeight: "bold" }}
            >
              {item.name}
            </Text>
            <Text style={{ color: "red" }}>{formatPrice(item.price)}</Text>
            <TouchableOpacity
              style={{
                backgroundColor: "blue",
                borderRadius: 5,
                width: 40,
              }}
              onPress={() => dispatch(removeFromCart(item.id))}
            >
              <Text style={{ textAlign: "center", color: "white" }}>Xóa</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text
            style={{
              marginBottom: 8,
              color: "orange",
              fontWeight: "bold",
              textAlign: "center",
              fontSize: 50,
            }}
          >
            Giỏ hàng trống
          </Text>
        }
      />

      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Text
          style={{
            marginTop: 20,
            color: "blue",
            fontWeight: "bold",
            paddingHorizontal: 20,
            fontSize: 20,
          }}
        >
          Tổng:
        </Text>
        <Text
          style={{
            marginTop: 20,
            color: "red",
            fontWeight: "bold",
            paddingHorizontal: 20,
            fontSize: 20,
          }}
        >
          {formatPrice(total)}
        </Text>
      </View>
    </View>
  );
};

export default CartScreens;

const styles = StyleSheet.create({});
