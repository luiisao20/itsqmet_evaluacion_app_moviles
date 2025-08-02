import { View, StyleSheet } from "react-native";
import React from "react";

const Excercise9 = () => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.box1} />
      <View style={styles.box2} />
      <View style={styles.box3} />
    </View>
  );
};

export default Excercise9;

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: "#4660BB",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
  },
  box1: {
    backgroundColor: "#FAF8F9",
    borderWidth: 3,
    borderColor: "white",
    fontSize: 20,
    width: "20%",
    height: "10%",
  },
  box2: {
    backgroundColor: "#8EB3DE",
    borderWidth: 3,
    borderColor: "white",
    fontSize: 20,
    width: "20%",
    height: "10%",
    position: "relative",
    left: "20%",
  },
  box3: {
    backgroundColor: "#79778C",
    borderWidth: 3,
    borderColor: "white",
    fontSize: 20,
    width: "20%",
    height: "10%",
  },
});
