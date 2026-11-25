import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import DrinkCard, { Drink } from "../components/DrinkCard";
import { RootStackParamList } from "../navigations/Types";
import { selectCartCount } from "../store/cartSlice";
import { loadDrinks } from "../data/Drinks";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isTile, setIsTile] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedName, setSelectedName] = useState("");
  const cartCount = useSelector(selectCartCount);

  // Câu 2: tải dữ liệu lần đầu
  useEffect(() => {
    loadDrinks().then((data) => {
      setDrinks(data);
      setLoading(false);
    });
  }, []);

  // Câu 6: dùng chung cho kéo-xuống và nút "Làm mới"
  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    loadDrinks()
      .then(setDrinks)
      .finally(() => setRefreshing(false));
  }, []);

  // Câu 3 + 8: hiện "Đã chọn" và điều hướng
  const handleSelect = useCallback(
    (id: string) => {
      const found = drinks.find((d) => d.id === id);
      if (found) setSelectedName(found.name);
      navigation.navigate("Detail", { id });
    },
    [drinks, navigation],
  );

  // Câu 7: lọc theo tên
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return drinks.filter((d) => d.name.toLowerCase().includes(q));
  }, [drinks, query]);

  const numColumns = isTile ? 2 : 1;

  const renderItem = useCallback(
    ({ item }: { item: Drink }) => (
      <DrinkCard
        drink={item}
        layout={isTile ? "tile" : "row"}
        onSelect={handleSelect}
      />
    ),
    [isTile, handleSelect],
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Cafe Menu</Text>

        <View style={styles.toolbar}>
          <View style={styles.switchRow}>
            <Text style={styles.label}>Dạng lưới</Text>
            <Switch value={isTile} onValueChange={setIsTile} />
          </View>
          <TouchableOpacity style={styles.btn} onPress={handleRefresh}>
            <Text style={styles.btnText}>Làm mới</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.navigate("Cart")}
          >
            <Text style={styles.btnText}>Giỏ hàng ({cartCount})</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            placeholder="Tìm đồ uống..."
            value={query}
            onChangeText={setQuery}
          />
          <TouchableOpacity style={styles.btn} onPress={() => setQuery("")}>
            <Text style={styles.btnText}>Xóa</Text>
          </TouchableOpacity>
        </View>

        {!!selectedName && (
          <Text style={styles.selected}>Đã chọn: {selectedName}</Text>
        )}

        {loading ? (
          <ActivityIndicator size="large" style={{ marginTop: 40 }} />
        ) : (
          <FlatList
            key={String(numColumns)}
            data={filtered}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            numColumns={numColumns}
            columnWrapperStyle={
              numColumns > 1 ? styles.columnWrapper : undefined
            }
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={handleRefresh}
              />
            }
            ListEmptyComponent={
              <Text style={styles.empty}>Không tìm thấy đồ uống.</Text>
            }
            contentContainerStyle={{ paddingBottom: 24 }}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fdf6ee" },
  container: { flex: 1, paddingHorizontal: 12 },
  title: {
    fontSize: 26,
    fontWeight: "800",
    textAlign: "center",
    color: "#4e342e",
    marginVertical: 10,
  },
  toolbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  switchRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  label: { fontSize: 15, color: "#333" },
  btn: {
    backgroundColor: "#6d4c41",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  btnText: { color: "#fff", fontWeight: "600" },
  searchRow: { flexDirection: "row", gap: 8, marginBottom: 8 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
  selected: { marginBottom: 8, color: "#2e7d32", fontWeight: "600" },
  columnWrapper: { justifyContent: "space-between" },
  empty: { textAlign: "center", marginTop: 30, color: "#777", fontSize: 16 },
});
