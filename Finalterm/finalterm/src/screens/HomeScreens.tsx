import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Button } from "react-native-paper";

const createNa
const HomeScreens = () => {
  return (
    <View>
      <Button buttonColor="blue" onPress={() => navigation.navigate("Profile")}>
        Profile
      </Button>
      <Text style={{ color: "brown" }}>HomeScreens</Text>
    </View>
  );
};

export default HomeScreens;

const styles = StyleSheet.create({});
