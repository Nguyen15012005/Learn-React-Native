import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { Drink } from "../types/Drink";

export type DrinkCartProps = {
  drink: Drink;
  layout?: "row" | "tile";
  onSelect: (id: string) => void;
};

export const formatPrice = (price: number) =>
  price.toString().replace(/\B(?=(\d{3}) + (?!\d))/g, ".") + "đ";

const DrinkCard = ({ drink, layout = "row", onSelect }: DrinkCartProps) => {
  const isTile = layout === "tile";
  const rating = `${drink.rating.toFixed(1)}⭐`;
  const status = drink.isAvailable ? "Còn ✅" : "Đã hết ❌";
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[styles.card, isTile && styles.cardTile]}
      onPress={() => onSelect(drink.id)}
    >
      <View>
        <Image
          source={{ uri: drink.image }}
          style={[styles.image, isTile && styles.imageTile]}
        />
        {isTile && (
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingBadgeText}>{rating}</Text>
          </View>
        )}
      </View>
      <View style={[styles.info, isTile && styles.infoTile]}>
        <Text style={styles.name} numberOfLines={isTile ? 2 : 1}>
          {drink.name}
        </Text>
        {!isTile && <Text style={styles.meta}>Danh mục: {drink.category}</Text>}
        <Text style={styles.price}>Giá: {formatPrice(drink.price)}</Text>
        {!isTile && <Text style={styles.meta}>Đánh giá: {rating}</Text>}
        <Text style={styles.meta}>Trạng thái: {status}</Text>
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
    marginBottom: 12,
    borderColor: "lightblue",
  },
  cardTile: {
    flexDirection: "column",
    width: "48%",
    padding: 0,
    overflow: "hidden",
  },
  image: {
    width: 72,
    height: 72,
  },
  imageTile: {
    width: "100%",
    aspectRatio: 1,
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
  infoTile: {
    marginLeft: 0,
    padding: 10,
    flex: 1,
    width: "100%",
  },
  name: { fontSize: 15, fontWeight: "bold", color: "blue" },
  price: { fontSize: 15, fontWeight: "bold", color: "red" },
  meta: { fontSize: 15, fontWeight: "bold", color: "black" },
});
