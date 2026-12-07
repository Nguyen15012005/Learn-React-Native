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
              justifyContent: "space-between",
              marginBottom: 10,
              paddingVertical: 10,
              margin: 10,
            }}
          >
            <Text style={{ fontSize: 15, marginLeft: 10 }}>{item.name}</Text>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontSize: 15, color: "red", marginRight: 10 }}>
                {formatPrice(item.price)}
              </Text>
              <TouchableOpacity
                style={[
                  {
                    backgroundColor: "red",
                    paddingHorizontal: 10,
                    borderRadius: 5,
                  },
                ]}
                onPress={() => dispatch(removeFromCart(item.id))}
              >
                <Text style={{ color: "white", textAlign: "center" }}>Xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
      <View style={{ marginTop: 50 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginHorizontal: 10,
          }}
        >
          {" "}
          <Text style={{ fontSize: 20, color: "blue" }}>Tổng số lượng</Text>
          <Text style={{ fontSize: 20, color: "orange" }}>{count}</Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginHorizontal: 10,
          }}
        >
          {" "}
          <Text style={{ fontSize: 20, color: "blue" }}>Tổng tiền</Text>
          <Text style={{ fontSize: 20, color: "red" }}>{total}</Text>
        </View>
      </View>
    </View>
  );
};

export default CartScreens;

const styles = StyleSheet.create({});
