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
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { useSelector } from "react-redux";
import { selectCartCount } from "../stores/cartSlice";
import { SafeAreaView } from "react-native-safe-area-context";
import { Drink } from "../types/Drink";
import { loadDrinks } from "../data/drinks";
import DrinkCard from "../components/DrinkCard";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;
const HomeScreens = ({ navigation }: Props) => {
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isTile, setIsTile] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedName, setSelectedName] = useState("");

  const cartCount = useSelector(selectCartCount);

  useEffect(() => {
    loadDrinks().then((data) => {
      setDrinks(data);
      setLoading(false);
    });
  }, []);

  const handleRefreshing = useCallback(() => {
    setRefreshing(true);
    setLoading(true);
    loadDrinks()
      .then(setDrinks)
      .finally(() => {
        setRefreshing(false);
        setLoading(false);
      });
  }, []);

  const handleSelect = useCallback(
    (id: string) => {
      const found = drinks.find((d) => d.id === id);
      if (found) setSelectedName(found.name);
      navigation.navigate("Detail", { id });
    },
    [drinks, navigation],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return drinks.filter((d) => d.name.toLowerCase().includes(q));
  }, [drinks, query]);

  const numColumns = isTile ? 2 : 1;
  return (
    <SafeAreaView>
      <View>
        <Text
          style={{
            fontSize: 30,
            color: "lightblue",
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          Cafe Menu
        </Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          margin: 10,
        }}
      >
        <View style={{ flexDirection: "row", gap: 10 }}>
          <Text>Dạng lưới</Text>
          <Switch
            value={isTile}
            onValueChange={setIsTile}
            trackColor={{ true: "lightblue", false: "lightgray" }}
          />
        </View>
        <View style={{ flexDirection: "row", gap: 20 }}>
          <TouchableOpacity
            onPress={handleRefreshing}
            style={{
              backgroundColor: "lightblue",
              paddingHorizontal: 10,
              borderRadius: 10,
            }}
          >
            <Text>làm mới</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate("Cart")}
            style={{
              backgroundColor: "orange",
              paddingHorizontal: 10,
              borderRadius: 10,
            }}
          >
            <Text>Giỏ hàng ({cartCount})</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={{ flexDirection: "row", gap: 10, margin: 10 }}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Tìm đồ uống..."
          style={{
            backgroundColor: "#fff",
            borderWidth: 1,
            padding: 10,
            flex: 1,
            borderRadius: 10,
          }}
        />
        <TouchableOpacity
          onPress={() => setQuery("")}
          style={{
            backgroundColor: "lightblue",
            padding: 10,
            paddingVertical: 10,
            borderRadius: 10,
          }}
        >
          <Text>Xóa</Text>
        </TouchableOpacity>
      </View>

      {!!selectedName && <Text>Đã chọn: {selectedName}</Text>}

      {loading ? (
        <ActivityIndicator
          size={"large"}
          color={"lightblue"}
          style={{ marginTop: 10 }}
        />
      ) : (
        <FlatList
          key={String(numColumns)}
          keyExtractor={(item) => item.id}
          data={filtered}
          renderItem={({ item }) => (
            <DrinkCard
              drink={item}
              layout={isTile ? "tile" : "row"}
              onSelect={handleSelect}
            />
          )}
          numColumns={numColumns}
          columnWrapperStyle={
            numColumns > 1 ? { justifyContent: "space-between" } : undefined
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefreshing}
            />
          }
          ListEmptyComponent={
            <Text style={{ textAlign: "center", fontSize: 30, color: "blue" }}>
              Không tìm thấy sản phẩm
            </Text>
          }
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      )}
    </SafeAreaView>
  );
};

export default HomeScreens;

const styles = StyleSheet.create({});
