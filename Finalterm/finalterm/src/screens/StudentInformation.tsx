import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { TextInput } from "react-native-paper";

const StudentInformation = () => {
  return (
    <View>
      <TextInput label={"Họ và tên"} value="Nguyễn Nam Trung Nguyên" />
      <TextInput label={"MSSV"} value="23640731" />
      <TextInput label={"Lớp"} value="DHKTPM19ATT" />
    </View>
  );
};

export default StudentInformation;

const styles = StyleSheet.create({});
