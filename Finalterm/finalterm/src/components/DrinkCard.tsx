import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { Drink } from "../types/Drink";

export type DrinkCardProps = {
  drink: Drink;
  layout?: "row" | "tile";
  onSelect: (id: string) => void;
};

export const formatPrice = (price: number) =>
  price.toString().replace(/\B(?=(\d{3}) + (?!\d))/g, ".") + "đ";

const DrinkCard = ({ drink, layout = "row", onSelect }: DrinkCardProps) => {
  const isTile = layout === "tile";
  const rating = `⭐ ${drink.rating.toFixed(1)}`;
  const status = drink.isAvailable ? "✅" : "❌";
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[styles.card, isTile && styles.cardTile]}
      onPress={() => drink.id}
    >
      <View></View>
    </TouchableOpacity>
  );
};

export default DrinkCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    marginBottom: 12
  },
  cardTile: {}
});
