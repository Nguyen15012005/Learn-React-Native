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
import { SafeAreaView } from "react-native-safe-area-context";
import { Drink } from "../types/Drink";
import { useSelector } from "react-redux";
import { selectCartCount } from "../stores/cartSlice";
import { loadDrinks } from "../data/Drinks";
import DrinkCard from "../components/DrinkCard";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;
const HomeScreens = ({ navigation }: Props) => {
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedName, setSelectedName] = useState("");
  const [isTile, setIsTile] = useState(false);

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
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, backgroundColor: "white", paddingHorizontal: 1 }}>
        <Text
          style={{
            fontSize: 30,
            color: "lightblue",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          Cafe Menu
        </Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <View style={{ flexDirection: "row", gap: 10 }}>
            <Text>Dạng lưới</Text>
            <Switch
              value={isTile}
              onValueChange={setIsTile}
              trackColor={{ false: "lightgray", true: "lightblue" }}
            />
          </View>

          <View style={{ flexDirection: "row", gap: 10 }}>
            <TouchableOpacity
              style={{
                backgroundColor: "blue",
                paddingHorizontal: 10,
                borderRadius: 5,
              }}
              onPress={handleRefreshing}
            >
              <Text style={{ color: "white" }}>Làm mới</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                backgroundColor: "red",
                paddingHorizontal: 10,
                borderRadius: 5,
              }}
              onPress={() => navigation.navigate("Cart")}
            >
              <Text style={{ color: "white" }}>Giỏ hàng ({cartCount})</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={{ flexDirection: "row", gap: 10, marginTop: 10 }}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Tìm đồ uống..."
            style={{
              borderWidth: 1,
              flex: 1,
              paddingHorizontal: 10,
              height: 30,
              borderRadius: 10,
            }}
          />
          <TouchableOpacity
            style={{
              backgroundColor: "red",
              paddingHorizontal: 10,
              borderRadius: 10,
            }}
            onPress={() => setQuery("")}
          >
            <Text style={{ color: "white", textAlign: "center", marginTop: 5 }}>
              Xóa
            </Text>
          </TouchableOpacity>
        </View>

        {!!selectedName ? (
          <Text style={{ color: "blue", marginTop: 5 }}>
            Đã chọn: {selectedName}
          </Text>
        ) : (
          <Text style={{ color: "blue", marginTop: 5 }}>Hãy chọn đồ uống.</Text>
        )}

        {loading ? (
          <ActivityIndicator
            size={"large"}
            color={"lightblue"}
            style={{ marginTop: 40 }}
          />
        ) : (
          <FlatList
            key={String(numColumns)}
            data={filtered}
            keyExtractor={(item) => item.id}
            renderItem={({ item }: { item: Drink }) => (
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
              <Text style={{ color: "blue", marginTop: 5 }}>
                Không tìm thấy đồ uống.
              </Text>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default HomeScreens;

const styles = StyleSheet.create({});
