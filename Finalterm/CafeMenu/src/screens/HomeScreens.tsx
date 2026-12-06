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
import { Drink } from "../types/Drink";
import { useSelector } from "react-redux";
import { selectCartCount } from "../stores/cartSlice";
import { loadDrinks } from "../data/Drinks";
import DrinkCard from "../components/DrinkCard";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;
const HomeScreens = ({ navigation }: Props) => {
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedName, setSelectedName] = useState("");
  const cartCount = useSelector(selectCartCount);
  const [isTile, setIsTile] = useState(false);

  //cau 2
  useEffect(() => {
    loadDrinks().then((data) => {
      setDrinks(data);
      setLoading(false);
    });
  }, []);

  //cau 6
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

  //   cau 3 + 8
  const handleSelect = useCallback(
    (id: string) => {
      const found = drinks.find((d) => d.id === id);
      if (found) setSelectedName(found.name);
      navigation.navigate("Detail", { id });
    },
    [drinks, navigation],
  );

  //cau 7
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return drinks.filter((d) => d.name.toLowerCase().includes(q));
  }, [drinks, query]);

  const numColumns = isTile ? 2 : 1;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{ flex: 1, backgroundColor: "white", paddingHorizontal: 12 }}
      >
        <Text
          style={{
            fontSize: 26,
            fontWeight: "bold",
            color: "lightblue",
            textAlign: "center",
            marginVertical: 10,
          }}
        >
          Cafe Menu
        </Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <view style={{ flexDirection: "row" }}>
            <Text>Dạng lưới</Text>
            <Switch
              value={isTile}
              onValueChange={setIsTile}
              trackColor={{ false: "lightgray", true: "lightblue" }}
            />
          </view>
          <View style={{ flexDirection: "row", gap: 10 }}>
            <TouchableOpacity
              style={{
                backgroundColor: "lightblue",
                width: 90,
                padding: 5,
                height: 30,
                borderRadius: 5,
              }}
              onPress={handleRefreshing}
            >
              <Text style={{ textAlign: "center", color: "white" }}>
                Làm mới 🔃
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                backgroundColor: "lightblue",
                width: 90,
                padding: 5,
                borderRadius: 5,
                height: 30,
              }}
              onPress={() => navigation.navigate("Cart")}
            >
              <Text style={{ textAlign: "center", color: "white" }}>
                Giỏ hàng 🛒
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ flexDirection: "row", gap: 2 }}>
          <TextInput
            style={{
              flex: 1,
              borderRadius: 8,
              borderWidth: 1,
              paddingHorizontal: 10,
              marginRight: 8,
              borderColor: "lightblue",
              backgroundColor: "white",
            }}
            placeholder="Nhập tên đồ uống ..."
            value={query}
            onChangeText={setQuery}
          />
          <TouchableOpacity
            style={{
              backgroundColor: "red",
              width: 65,
              padding: 5,
              height: 30,
              borderRadius: 5,
            }}
            onPress={() => setQuery("")}
          >
            <Text style={{ textAlign: "center", color: "white" }}>Xóa</Text>
          </TouchableOpacity>
        </View>
        {!!selectedName ? (
          <Text style={{ marginBottom: 8, color: "blue", fontWeight: "bold" }}>
            Đã chọn: {selectedName}
          </Text>
        ) : (
          <Text style={{ marginBottom: 8, color: "blue", fontWeight: "bold" }}>
            Hãy chọn 1 đồ uống
          </Text>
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
              <Text
                style={{
                  marginBottom: 8,
                  color: "orange",
                  fontWeight: "bold",
                  textAlign: "center",
                  fontSize: 50,
                }}
              >
                Không tìm thấy đồ uống
              </Text>
            }
            contentContainerStyle={{ paddingBottom: 24 }}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default HomeScreens;

const styles = StyleSheet.create({});
