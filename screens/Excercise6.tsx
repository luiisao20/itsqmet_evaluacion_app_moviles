import { View, StyleSheet, Text, useWindowDimensions } from "react-native";
import React from "react";

const Excercise6 = () => {
  const { height } = useWindowDimensions();
  return (
    <View style={styles.container}>
      <Text style={{ ...styles.box1, height: height * 0.9 }}>Container 1</Text>
      <Text style={{ ...styles.box2, height: height * 0.9 }}>Container 2</Text>
      <Text style={{ ...styles.box3, height: height * 0.9 }}>Container 3</Text>
    </View>
  );
};

export default Excercise6;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#4660BB",
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 10,
  },
  box1: {
    backgroundColor: "#FAF8F9",
    borderWidth: 3,
    borderColor: "white",
    fontSize: 20,
  },
  box2: {
    backgroundColor: "#8EB3DE",
    borderWidth: 3,
    borderColor: "white",
    fontSize: 20,
  },
  box3: {
    backgroundColor: "#79778C",
    borderWidth: 3,
    borderColor: "white",
    fontSize: 20,
  },
});
