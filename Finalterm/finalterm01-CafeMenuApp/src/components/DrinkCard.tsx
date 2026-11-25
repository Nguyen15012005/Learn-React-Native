import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export type Drink = {
  id: string;
  name: string;
  category: string;
  price: number; // VNĐ
  rating: number; // 0–10
  image: string;
  isAvailable: boolean;
};

export type DrinkCardProps = {
  drink: Drink;
  layout?: "row" | "tile";
  onSelect: (id: string) => void;
};

// 25000 -> "25.000đ"
export const formatPrice = (price: number) =>
  price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";

function DrinkCard({ drink, layout = "row", onSelect }: DrinkCardProps) {
  const isTile = layout === "tile";
  const rating = `⭐ ${drink.rating.toFixed(1)}`;
  const status = drink.isAvailable ? "✅" : "❌";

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
        <Text style={styles.name} numberOfLines={isTile ? 1 : 2}>
          {drink.name}
        </Text>
        {!isTile && <Text style={styles.category}>{drink.category}</Text>}
        <Text style={styles.price}>{formatPrice(drink.price)}</Text>
        <View style={styles.metaRow}>
          {!isTile && <Text style={styles.meta}>{rating}</Text>}
          <Text style={styles.meta}>{status}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardTile: {
    flexDirection: "column",
    width: "48%",
    padding: 0,
    overflow: "hidden",
  },
  image: { width: 72, height: 72, borderRadius: 8, backgroundColor: "#eee" },
  imageTile: {
    width: "100%",
    height: undefined,
    aspectRatio: 1,
    borderRadius: 0,
  },
  ratingBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.65)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  ratingBadgeText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  info: { flex: 1, marginLeft: 12, justifyContent: "center" },
  infoTile: { marginLeft: 0, padding: 10, flex: 0 },
  name: { fontSize: 16, fontWeight: "700", color: "#3e2723" },
  category: { fontSize: 13, color: "#795548", marginTop: 2 },
  price: { fontSize: 14, color: "#d84315", marginTop: 4, fontWeight: "600" },
  metaRow: { flexDirection: "row", gap: 10, marginTop: 4 },
  meta: { fontSize: 13, color: "#444" },
});

export default React.memo(DrinkCard);
