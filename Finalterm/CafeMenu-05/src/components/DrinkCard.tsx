import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { Drink } from "../types/Drink";
export type DrinkCardProps = {
  drink: Drink;
  layout?: "row" | "tile";
  onSelect: (id: string) => void;
};

export const formatPrice = (price: number) =>
  price.toString().replace(/\B(?=(\d{3}) + (?!\d))/g, "'") + "đ";

const DrinkCard = ({ drink, layout = "row", onSelect }: DrinkCardProps) => {
  const isTile = layout === "tile";
  const rating = `${drink.rating.toFixed(1)}⭐`;
  const status = drink.isAvailable ? "Còn ✅" : "Hết ❌";
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onSelect(drink.id)}
      style={[styles.card, isTile && styles.cardTile]}
    >
      <View>
        <Image
          style={[styles.image, isTile && styles.imageTile]}
          source={{ uri: drink.image }}
        />
        {isTile && (
          <View
            style={{
              backgroundColor: "#f55757",
              position: "absolute",
              right: 8,
              top: 8,
              paddingHorizontal: 5,
              borderRadius: 10,
            }}
          >
            <Text style={{ fontSize: 15, color: "white" }}>{rating}</Text>
          </View>
        )}
      </View>

      <View style={[styles.info, isTile && styles.infoTile]}>
        <Text style={{ fontSize: 20, color: "blue", fontWeight: "bold" }}>
          {drink.name}
        </Text>
        {!isTile && (
          <Text style={{ fontSize: 15, color: "blue" }}>
            Danh mục: {drink.category}
          </Text>
        )}
        <Text style={{ fontSize: 15, color: "red" }}>
          Giá: {formatPrice(drink.price)}
        </Text>

        {!isTile && (
          <Text style={{ fontSize: 15, color: "blue" }}>
            Đánh giá: {rating}
          </Text>
        )}
        <Text style={{ fontSize: 15, color: "blue" }}>
          Trạng thái: {status}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(DrinkCard);

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 10,
    borderColor: "lightblue",
  },
  cardTile: {
    flexDirection: "column",
    width: "48%",
    padding: 0,
    overflow: "hidden",
  },
  image: { width: 72, height: 72 },
  imageTile: { width: "100%", aspectRatio: 1 },
  info: { flex: 1, marginLeft: 12 },
  infoTile: { marginLeft: 0, padding: 10, flex: 1, width: "100%" },
});
