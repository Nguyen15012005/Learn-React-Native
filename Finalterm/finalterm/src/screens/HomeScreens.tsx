import { StyleSheet, Text, View } from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import { Button } from "react-native-paper";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { Drink } from "../types/Drink";
import { useSelector } from "react-redux";
import { selectCartCount } from "../stores/cartSlice";
import { loadDrinks } from "../data/Drinks";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;
const HomeScreens = ({ navigation }: Props) => {
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isTile, setIsTile] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedName, setSelectedName] = useState("");
  const cartCount = useSelector(selectCartCount);

  // cau 2 : tai du lieu lan dau
  useEffect(() => {
    loadDrinks().then((data) => {
      setDrinks(data);
      setLoading(false);
    });
  }, []);

  //cau 6: dung chung cho keo xuong => lam moi du lieu
  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    loadDrinks()
      .then(setDrinks)
      .finally(() => setRefreshing(false));
  }, []);

  
  return (
    <View>
      <Text style={{ color: "brown" }}>HomeScreens</Text>
      <Button buttonColor="blue" onPress={() => navigation.navigate("Student")}>
        Thông Tin Sinh Viên
      </Button>
    </View>
  );
};

export default HomeScreens;

const styles = StyleSheet.create({});
